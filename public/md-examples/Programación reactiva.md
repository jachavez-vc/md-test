# Guía de Formación en Spring WebFlux y Project Reactor
**Transición de programación Imperativa a Reactiva para Desarrolladores Backend**

---

## Índice

- [Fundamentos teóricos: cómo funciona WebFlux](#fundamentos-teóricos-cómo-funciona-webflux)
- [Imperativo vs Reactivo: visión visual rápida](#imperativo-vs-reactivo-visión-visual-rápida)
- [1. Diferencias críticas entre `map`, `flatMap` y `concatMap`](#1-diferencias-críticas-entre-map-flatmap-y-concatmap)
- [2. Tres formas de romper la cadena reactiva](#2-tres-formas-de-romper-la-cadena-reactiva-y-cómo-solucionarlas)
- [3. Optimización de latencia: secuencial vs paralelo (`Mono.zip`)](#3-optimización-de-latencia-secuencial-vs-paralelo-monozip)
- [4. Ejercicio Bug Hunt](#4-ejercicio-bug-hunt-ejemplo-erróneo-y-refactorización)
- [Manejo de errores, timeouts y reintentos](#manejo-de-errores-timeouts-y-reintentos)
- [Backpressure y control de flujo](#backpressure-y-control-de-flujo)
- [Testing reactivo con StepVerifier](#testing-reactivo-con-stepverifier)
- [Ejemplos de uso avanzados](#ejemplos-de-uso-avanzados)
- [Configuración práctica en Spring Boot 4 (`application.yaml` y beans)](#configuración-práctica-en-spring-boot-4-applicationyaml-y-beans)
- [Buenas prácticas y patrones recomendados](#buenas-prácticas-y-patrones-recomendados-resumen)
- [Resumen final de operadores reactivos](#resumen-final-de-operadores-reactivos)

---

## Fundamentos teóricos: cómo funciona WebFlux

### Qué es WebFlux (explicado simple)

- Spring WebFlux es el stack reactivo de Spring para construir APIs no bloqueantes.
- En lugar de trabajar con valores directos, trabajas con `Mono` (0..1) y `Flux` (0..N).
- El servidor no se queda esperando I/O (red, base de datos, APIs externas): libera el hilo y continúa con otras peticiones.
- Cuando llega la respuesta de I/O, el flujo se reanuda mediante señales reactivas (`onNext`, `onError`, `onComplete`).

### Cómo se ve el flujo internamente

1. Entra una request HTTP.
2. Se construye un pipeline reactivo (transformaciones y composición).
3. Si hay I/O, la operación se ejecuta de forma asíncrona y no bloqueante.
4. El pipeline continúa cuando llegan los datos.
5. Se serializa la respuesta y se completa la request.

Idea clave: en WebFlux, escalas mejor cuando el cuello de botella es la espera de I/O, no la CPU.

### Comparación rápida con programación imperativa

| Aspecto | Imperativo (bloqueante) | WebFlux (reactivo/no bloqueante) |
|---|---|---|
| Unidad de trabajo | Método que devuelve valor directo | Pipeline que devuelve `Mono`/`Flux` |
| Hilos durante I/O | Quedan bloqueados esperando | Se liberan para atender más trabajo |
| Escalado con latencia | Requiere más hilos | Mejor uso de pocos hilos |
| Manejo de composición | Llamadas secuenciales | Operadores (`map`, `flatMap`, `zip`) |
| Riesgo común | Saturar pool de hilos | Romper cadena con `block()` o `subscribe()` manual |

### Cuándo usar cada enfoque

- Usa **imperativo** cuando el flujo es simple, sin alta concurrencia ni dependencia fuerte de I/O remota.
- Usa **WebFlux** cuando tienes muchas llamadas externas concurrentes y quieres eficiencia de recursos bajo carga.
- Si eliges WebFlux, mantén la cadena reactiva de extremo a extremo (controller, service, repository/client).

---

## Imperativo vs Reactivo: visión visual rápida

### Slide rápida: Imperativo vs Reactivo

| Aspecto | Imperativo (bloqueante) | Reactivo (no bloqueante) |
|---|---|---|
| Modelo de ejecución | 1 request suele retener 1 hilo | Pocos hilos atienden muchas requests |
| Espera de I/O | El hilo queda esperando | El hilo se libera y sigue procesando |
| Escalado con latencia | Menor throughput bajo alta espera externa | Mejor throughput en escenarios I/O-bound |
| Riesgo típico | Saturación de pool de hilos | Complejidad de composición y trazabilidad |
| Regla práctica | Válido para cargas simples/baja concurrencia | Ideal para APIs con I/O concurrente |

Mensaje clave para el equipo:
- Reactivo no busca "hacer magia"; busca usar mejor los hilos cuando hay espera de red/BD.
- Si introduces `block()` en WebFlux, conviertes un flujo no bloqueante en bloqueante.

### Qué ocurre al pasar de reactivo a bloqueante

Cuando conviertes un flujo reactivo en bloqueante (`block()`, `toFuture().get()`, o esperas sincrónicas dentro de la cadena), el modelo de WebFlux pierde su ventaja principal.

- **Pierdes concurrencia efectiva**: un hilo que debería estar libre esperando señales queda retenido hasta recibir el dato.
- **Baja el throughput**: con los mismos recursos, el servidor procesa menos requests por segundo.
- **Sube la latencia bajo carga**: al haber menos hilos disponibles, las nuevas peticiones esperan más tiempo.
- **Aumenta el riesgo de saturación**: el event-loop y los pools se llenan antes.
- **Puede aparecer deadlock**: especialmente si se bloquea en hilos del propio runtime reactivo.

Comparación mental rápida:

- Reactivo: "lanzo I/O, libero hilo, sigo con otras requests".
- Bloqueante: "lanzo I/O y me quedo esperando".

Regla práctica: en WebFlux, **compón y devuelve** (`map`, `flatMap`, `zip`, `onErrorResume`), **no bloquees ni suscribas manualmente** en capas de negocio/API.

### ¿Si no usamos `block()` ni `subscribe()`, quién lanza el flujo?

En WebFlux, la suscripción la hace Spring en el borde HTTP, no tu código de negocio.

- Tú construyes y devuelves un `Mono`/`Flux` en controller/handler.
- Cuando llega una request, Spring resuelve el endpoint y obtiene ese publisher.
- En ese momento, el runtime web reactivo se suscribe para poder escribir la respuesta HTTP.
- Al completar (`onComplete`) o fallar (`onError`), Spring cierra la respuesta.

Flujo simplificado:

1. Llega la request a Reactor Netty.
2. Spring enruta al handler (`@RestController` o `RouterFunction`).
3. El handler devuelve `Mono`/`Flux`.
4. Spring se suscribe y empieza a consumir señales.
5. Se serializa la respuesta y se envía al cliente.

Por eso, en capas de negocio/API, la regla es: **componer y devolver**; no `block()` ni `subscribe()` manual.

Cuando sí se dispara fuera del servidor:
- En tests: `StepVerifier` o `WebTestClient`.
- En cliente: quien consume el `WebClient` (idealmente también de forma reactiva).

---

## 1. Diferencias críticas entre `map`, `flatMap` y `concatMap`

### Objetivo
Comprender cuándo usar cada operador para evitar bloqueos, maximizar concurrencia y mantener el orden cuando sea necesario.

### Comparativa rápida

| Operador     | Concurrencia | Mantiene orden | Uso típico |
|--------------|--------------:|----------------|------------|
| `map`        | No aplica     | Sí             | Transformaciones síncronas y no bloqueantes |
| `flatMap`    | Sí            | No garantizado | Llamadas externas, I/O, composición reactiva |
| `concatMap`  | No (secuencial)| Sí            | Procesamiento ordenado, dependencias estrictas |

### Explicación breve

- `map`: transforma el valor sin cambiar el tipo de publisher. Ideal para lógica pura y síncrona.
```java
Mono<User> userMono = repository.findById(id)
    .map(user -> user.withName(user.getName().toUpperCase()));
```

- `flatMap`: aplana publishers anidados y permite concurrencia (paraleliza las operaciones internas). Ideal para llamadas reactivas externas que devuelven `Mono`/`Flux`.
```java
Mono<Order> orderMono = userMono
    .flatMap(user -> orderService.findOrdersByUser(user.getId()));
```

- `concatMap`: igual que `flatMap`, pero procesa uno a uno (secuencial), preservando el orden.
```java
Flux<Result> results = Flux.fromIterable(ids)
    .concatMap(id -> service.processInOrder(id));
```

FlatMap con límite de concurrencia:
```java
Flux<Result> results = Flux.fromIterable(ids)
    .flatMap(id -> service.process(id), 5); // máximo 5 concurrencias simultáneas
```

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/OperatorsMapFlatMapConcatMapTest.java`

---

## 2. Tres formas de “romper la cadena reactiva” y cómo solucionarlas

### Caso 1: Uso de `.block()`
Problema: bloquea hilos del event loop; causa pérdida de escalabilidad y posibles deadlocks.

Incorrecto:
```java
// ❌ No usar en controladores/servicios WebFlux
User user = userService.getUser(id).block();
```

Correcto: devolver y componer publishers.
```java
// ✔ Devolver Mono y componer
public Mono<ResponseEntity<UserDto>> getUser(String id) {
    return userService.getUser(id)
        .map(user -> ResponseEntity.ok(toDto(user)));
}
```

### Caso 2: Suscripciones huérfanas (`.subscribe()`)
Problema: pierdes control del flujo, errores no gestionados y backpressure ignorado.

Incorrecto:
```java
// ❌ Efecto lateral no controlado
service.callReactiveApi().subscribe();
return Mono.empty();
```

Correcto: devolver el publisher y usar operadores para efectos secundarios.
```java
// ✔ Devolver el publisher y usar doOnNext para side effects
public Mono<Void> trigger() {
    return service.callReactiveApi()
        .doOnNext(result -> log.info("Resultado: {}", result))
        .then();
}
```

### Caso 3: Pérdida de flujo (no devolver el publisher)
Problema: el pipeline nunca se ejecuta porque nadie se suscribe al publisher devuelto.

Incorrecto:
```java
// ❌ Nadie se suscribe a repository.save(...)
public Mono<Void> save(User user) {
    repository.save(user); // Falta return
    return Mono.empty();
}
```

Correcto:
```java
// ✔ Devolver el Mono resultante
public Mono<Void> save(User user) {
    return repository.save(user).then();
}
```

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/ChainBreakersRefactorTest.java`

---

## 3. Optimización de latencia: secuencial vs paralelo (`Mono.zip`)

Secuencial (latencia acumulada):
```java
Mono<User> user = userService.getUser(id);
Mono<Orders> orders = user.flatMap(u -> orderService.getOrders(u.getId()));
Mono<Payments> payments = orders.flatMap(o -> paymentService.getPayments(o.getId()));

return payments.map(this::aggregate);
```

Paralelo con `Mono.zip` (cuando las llamadas son independientes):
```java
return Mono.zip(
        userService.getUser(id),
        orderService.getOrders(id),
        paymentService.getPayments(id)
    )
    .map(tuple -> aggregate(tuple.getT1(), tuple.getT2(), tuple.getT3()));
```

Usar `zip` para llamadas independientes; usar `flatMap` encadenado cuando hay dependencia de datos.

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/ZipCompositionTest.java`

---

## 4. Ejercicio “Bug Hunt”: ejemplo erróneo y refactorización

Código erróneo (anti‑patrones: `.block()`, `.subscribe()`, pérdida de flujo):
```java
public Mono<Response> process(String id) {
    User user = userService.getUser(id).block(); // ❌ Bloqueo

    orderService.getOrders(id).subscribe(); // ❌ Suscripción huérfana

    paymentService.getPayments(id); // ❌ Flujo perdido

    return Mono.just(new Response("OK")); // ❌ No usa resultados reales
}
```

Refactorización reactiva correcta:
```java
public Mono<Response> process(String id) {
    return Mono.zip(
            userService.getUser(id),
            orderService.getOrders(id),
            paymentService.getPayments(id)
        )
        .map(tuple -> {
            User user = tuple.getT1();
            Orders orders = tuple.getT2();
            Payments payments = tuple.getT3();
            return new Response(user, orders, payments);
        });
}
```

Notas: no hay `.block()` ni `.subscribe()`; todas las llamadas se componen y se devuelve el `Mono`.

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/ChainBreakersRefactorTest.java`

---

## Manejo de errores, timeouts y reintentos

Timeout con fallback:
```java
return externalService.call()
    .timeout(Duration.ofSeconds(2))
    .onErrorResume(TimeoutException.class, ex -> Mono.just(defaultValue()))
    .onErrorResume(e -> {
        log.error("Error externo", e);
        return Mono.just(defaultValue());
    });
```

Retry con backoff:
```java
return externalService.call()
    .retryWhen(Retry.backoff(3, Duration.ofMillis(200))
        .filter(throwable -> throwable instanceof IOException));
```

Efectos secundarios controlados:
```java
return repository.findById(id)
    .doOnNext(user -> metrics.increment("user.found"))
    .switchIfEmpty(Mono.error(new UserNotFoundException("El usuario " + id + " no existe")))
    .doOnError(e -> log.error("Error buscando usuario", e))
    .doFinally(signal -> log.debug("Finalizado con señal: {}", signal));
```

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/ErrorTimeoutRetryTest.java`

---

## Backpressure y control de flujo

Ejemplo con limitRate y concurrencia limitada:
```java
Flux.range(1, 1000)
    .map(this::toTask)
    .flatMap(taskService::process, 10) // concurrency 10
    .limitRate(50) // solicitar en lotes de 50
    .subscribe();
```
### Explicación paso a paso del flujo

1. `Flux.range(1, 1000)`
    - Origen: Crea un flujo que emite números del 1 al 1000 de forma secuencial.
    - Nota: Es un flujo "frío" (Cold Publisher), lo que significa que no empezará a emitir nada hasta que alguien se suscriba al final.

2. `.map(this::toTask)`
    - Transformación síncrona: Convierte cada número en un objeto de negocio (p. ej. `Task`).
    - Eficiencia: Al ser una operación en memoria y síncrona, es extremadamente rápida y no bloquea el hilo.

3. `.flatMap(taskService::process, 10)`
    - El corazón de la concurrencia: aquí ocurre la magia.
    - `maxConcurrency` = 10: por defecto `flatMap` puede procesar muchos elementos; con `10` mantienes como máximo 10 tareas activas simultáneamente.
    - Uso real: ideal si `taskService::process` llama a una API externa con límite de conexiones o si la base de datos solo soporta 10 hilos concurrentes —evita saturación.

4. `.limitRate(50)`
    - Gestión de backpressure: operador avanzado que controla cómo se solicitan los datos al origen.
    - Función: en lugar de pedir los 1000 de golpe, pide en lotes de 50; cuando se procesa ~75% del lote, pide el siguiente.
    - Beneficio: evita llenar la memoria con 1000 objetos `Task` si el procesamiento es lento; mantiene un buffer pequeño y saludable.

5. `.subscribe()`
    - El gatillo: sin esta línea, nada de lo anterior ocurre.
    - Efecto: activa la demanda (`request`) de datos; los números empiezan a fluir, se convierten en tareas, se limitan a 10 paralelas y se piden en lotes de 50.

## La analogía del camarero y el cliente

Imagina que estás en un restaurante:

- **El Publicador (Backend)**: es un camarero que trae platos de comida a una velocidad increíble.
- **El Suscriptor (Frontend/Cliente)**: es una persona intentando comer.

Si el camarero trae 50 platos por minuto pero el cliente solo puede comer 1 plato por minuto, la mesa se llena, la comida se enfría, se cae y el cliente colapsa por el estrés.

**Backpressure (Contrapresión)**: el cliente levanta la mano y le dice al camarero: "¡Para! Solo tráeme platos de 5 en 5, y no me traigas los siguientes hasta que yo te avise de que he terminado estos".

---

### Definición técnica “para humanos”

El backpressure es la capacidad de un suscriptor de notificar al publicador cuántos datos es capaz de procesar en un momento dado.  
En lugar de que el servidor _empuje_ (push) datos sin control, el suscriptor _solicita_ (request) una cantidad específica. Es pasar de un modelo donde el emisor manda a uno donde el receptor marca el ritmo.

---

### ¿Cómo funciona en Project Reactor?

Cuando el flujo es más rápido que el receptor, Reactor ofrece varias estrategias para manejar el exceso de datos:

- **Buffer**: guarda los platos en una mesa auxiliar (memoria) hasta que el cliente pueda comerlos. Riesgo: si el buffer crece demasiado, puede provocar OutOfMemoryError.
- **Drop**: si la mesa está llena y llega un plato nuevo, tíralo. Útil para datos en tiempo real donde solo importa lo último (ej. precios).
- **Latest**: si la mesa está llena, tira el plato viejo y pon el nuevo llegado.
- **Error**: si me envías más de lo pedido, lanzo una excepción y detengo todo.

---

### Ejemplo real en código

El siguiente snippet muestra cómo aplicar control de petición manual con un `BaseSubscriber` junto a `limitRate`:

```java
flux.limitRate(50) // aplicas backpressure al indicar la política de petición
    .subscribe(new BaseSubscriber<T>() {
    @Override
    protected void hookOnSubscribe(Subscription subscription) {
        request(10); // "Solo envíame los primeros 10"
    }

    @Override
    protected void hookOnNext(T value) {
        // Procesar el dato...
        request(1); // "Ya terminé uno, envíame otro"
    }
});
```
### ¿Por qué es vital para tu equipo?

Sin backpressure, un sistema reactivo es una bomba de relojería. Si tu base de datos devuelve 1 millón de registros y tu servicio intenta procesarlos todos a la vez sin que el suscriptor haya pedido esa cantidad, la aplicación morirá por falta de memoria RAM.

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/BackpressureTest.java`

---

## Testing reactivo con StepVerifier

Prueba exitosa:
```java
StepVerifier.create(service.getUser("123"))
    .expectNextMatches(user -> user.getId().equals("123") && user.getName() != null)
    .expectComplete()
    .verify();
```

Prueba de error:
```java
StepVerifier.create(service.callThatFails())
    .expectErrorMatches(throwable -> throwable instanceof IllegalStateException)
    .verify();
```

Test con Mockito
```java

@ExtendWith(MockitoExtension.class)
class UserServiceTest {
@Mock UserRepository repo;
@InjectMocks UserService service;

    @Test
    void findByIdTransformsUser() {
        User user = new User("1", "Raul");
        when(repo.findById("1")).thenReturn(Mono.just(user));

        StepVerifier.create(service.findById("1"))
            .assertNext(u -> {
                assertEquals("Raul", u.getName());
                assertNotNull(u.getLastAccess());
            })
            .expectComplete()
            .verify();

        verify(repo).findById("1");
    }
}
```
Test con @WebFluxTest
```java
@WebFluxTest(UserController.class)
class UserControllerTest {
    @Autowired WebTestClient client;
    @MockitoBean UserService service;

    @Test
    void getUserReturnsOk() {
        when(service.findById("1")).thenReturn(Mono.just(new User("1","Raul")));

        client.get().uri("/users/1")
            .exchange()
            .expectStatus().isOk()
            .expectBody()
            .jsonPath("$.name").isEqualTo("Raul");
    }
}
```
Test con @SpringBootTest
```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebTestClient
class UserControllerIntegrationTest {
    @Autowired WebTestClient client;

    @Test
    void fullFlow() {
        client.get().uri("/users/1")
            .exchange()
            .expectStatus().isOk();
    }
}

```

Nota para Spring Boot 4: `@WebFluxTest` y `@AutoConfigureWebTestClient` cambian de paquete, y para mocks en tests se usa `@MockitoBean`.

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/StepVerifierExamplesTest.java`
- `src/test/java/com/example/webfluxtraining/testing/UserServiceMockitoTest.java`
- `src/test/java/com/example/webfluxtraining/testing/UserControllerWebFluxTest.java`
- `src/test/java/com/example/webfluxtraining/testing/UserControllerIntegrationTest.java`
- `src/test/java/com/example/webfluxtraining/testing/FunctionalRouterWebFluxTest.java`
- `src/test/java/com/example/webfluxtraining/testing/FunctionalRouterIntegrationTest.java`

Notas

- Usa when(...).thenReturn(Mono.just(...)) o thenReturn(Flux.just(...)).
- Para métodos que devuelven Mono<Void> usa thenReturn(Mono.empty()) o Mono.empty() en el stub.
- Para simular excepciones: when(repo.findById("x")).thenReturn(Mono.error(new RuntimeException("fail")));
---

## Ejemplos de uso avanzados

### Caso mixto utilizando flatmap y zip: una llamada depende de `user`, otras son independientes:
```java
Mono<User> userMono = userService.getUser(id);

Mono<Profile> profileMono = userMono.flatMap(u -> profileService.getProfile(u.getProfileId()));
Mono<Stats> statsMono = statsService.getStats(id); // independiente
Mono<Settings> settingsMono = settingsService.getSettings(id); // independiente

return Mono.zip(userMono, profileMono, statsMono, settingsMono)
    .map(tuple -> buildDto(tuple.getT1(), tuple.getT2(), tuple.getT3(), tuple.getT4()));
```

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/reactor/ZipCompositionTest.java`

### Variante de caso mixto utilizando flatmap y zip, aplicando timeouts y fallbacks:

```java
Mono<User> userMono = userService.getUser(id);
Mono<Profile> profileMono = userMono.flatMap(u -> profileService.getProfile(u.getProfileId()));
Mono<Stats> statsMono = statsService.getStats(id).timeout(Duration.ofSeconds(2)).onErrorResume(e -> Mono.just(defaultStats()));
Mono<Settings> settingsMono = settingsService.getSettings(id).timeout(Duration.ofSeconds(2)).onErrorResume(e -> Mono.just(defaultSettings()));

return Mono.zip(userMono, profileMono, statsMono, settingsMono)
    .map(tuple -> buildDto(tuple.getT1(), tuple.getT2(), tuple.getT3(), tuple.getT4()));
```

### Patrón para efectos secundarios que no deben romper el flujo (`then()` / `thenReturn()`):
```java
return repository.save(entity)
    .doOnSuccess(e -> audit.log(e))
    .then(Mono.just(ResponseEntity.ok().build()));
```
#### Cheatsheet rápido
```java
    monoA.then(monoB) //espera monoA, descarta su valor, ejecuta monoB, devuelve lo que monoB emite.

    monoA.thenReturn(value) //espera monoA, descarta su valor, devuelve Mono.just(value).

    monoA.then() //espera monoA, devuelve Mono<Void>.
```
### Desacoplar auditoría mediante mensajería y devolver inmediatamente

Descripción:
- Publicar el evento de auditoría a un broker y devolver la respuesta cuando la publicación haya sido aceptada reduce la latencia y desacopla responsabilidades.
- La publicación debe ser una operación reactiva que complete rápido cuando el broker confirma la aceptación.

```java
    public Mono<ResponseEntity<?>> create(Entity entity) {
        return repository.save(entity)
            .timeout(Duration.ofSeconds(3))
            .flatMap(persisted ->
                eventPublisher.publishAudit(persisted)
                    .onErrorResume(e -> {
                        log.warn("No se pudo publicar evento de auditoría", e);
                        return Mono.empty();
                    })
                    .thenReturn(ResponseEntity
                        .created(URI.create("/entities/" + persisted.getId()))
                        .body(persisted))
            )
            .onErrorResume(TimeoutException.class, ex ->
                Mono.just(ResponseEntity.status(HttpStatus.GATEWAY_TIMEOUT).build())
            );
    }
```

- `eventPublisher.publishAudit(...)` debe ser reactivo y completar cuando el evento haya sido aceptado por el broker (no cuando el procesamiento posterior termine).
- Si la publicación es asíncrona pero rápida en confirmar aceptación, la respuesta HTTP no se verá afectada por el procesamiento posterior del evento.
- Manejar errores de publicación con `onErrorResume` para no impedir la respuesta principal.

Estado de cobertura en tests:
- Pendiente de test dedicado para este escenario de publicación reactiva de auditoría.
- Contrato de referencia: `src/test/java/com/example/webfluxtraining/support/AuditPublisher.java`.

---

## Configuración práctica en Spring Boot 4 (`application.yaml` y beans)

### Configuración vía `application.yaml`

```yaml
spring:
  application:
    name: webflux-training
  main:
    web-application-type: reactive
  webflux:
    base-path: /api
  codec:
    max-in-memory-size: 2MB
  lifecycle:
    timeout-per-shutdown-phase: 20s

server:
  port: 8080
  shutdown: graceful
  compression:
    enabled: true
```

Qué cubre este bloque:
- `spring.main.web-application-type=reactive`: fuerza stack reactivo.
- `spring.webflux.base-path`: prefijo común para endpoints.
- `spring.codec.max-in-memory-size`: protege memoria al decodificar payloads grandes.
- `server.shutdown=graceful`: cierre ordenado en despliegues.

### Configuración equivalente vía beans Spring

```java
@Configuration
public class WebFluxConfig {

    @Bean
    WebClient webClient(WebClient.Builder builder) {
        HttpClient httpClient = HttpClient.create()
            .responseTimeout(Duration.ofSeconds(2))
            .option(ChannelOption.CONNECT_TIMEOUT_MILLIS, 2000);

        return builder
            .clientConnector(new ReactorClientHttpConnector(httpClient))
            .build();
    }

    @Bean
    RouterFunction<ServerResponse> routes(FunctionalUserHandler handler) {
        return RouterFunctions.route(GET("/fn/users/{id}"), handler::getUser);
    }

    @Bean
    CodecCustomizer codecCustomizer() {
        return configurer -> configurer.defaultCodecs().maxInMemorySize(2 * 1024 * 1024);
    }
}
```

Tests relacionados:
- `src/test/java/com/example/webfluxtraining/testing/FunctionalRouterWebFluxTest.java`
- `src/test/java/com/example/webfluxtraining/testing/FunctionalRouterIntegrationTest.java`

---

## Buenas prácticas y patrones recomendados (resumen)

- Nunca mezclar paradigmas: evita convertir `Flux`/`Mono` a colecciones y volver a reactivar el flujo salvo en capas de integración o tests.
- Usar `doOnNext`, `doOnError`, `doFinally` para logging y métricas; no para lógica de negocio.
- Control de concurrencia: `flatMap(fn, concurrency)` o `parallel()` + `runOn()` para cargas CPU.
- Timeouts y fallos: aplicar `timeout`, `onErrorResume`, `retryWhen` y circuit breakers (Resilience4j).
- Diseñar APIs que respeten el flujo y backpressure.
- Probar con `StepVerifier` para flujos deterministas.

---

Resumen rápido de snippets listos para copiar:
- Transformación síncrona: `map`
- Composición asíncrona: `flatMap`
- Orden secuencial: `concatMap`
- Paralelizar independientes: `Mono.zip(...)`
- Limitar concurrencia: `flatMap(fn, concurrency)`
- Efectos secundarios seguros: `doOnNext`, `doOnError`, `doFinally`
- Timeout y fallback: `timeout(...).onErrorResume(...)`
- Retry con backoff: `retryWhen(Retry.backoff(...))`
- Testing: `StepVerifier.create(...)`

---

## Resumen final de operadores reactivos

### Leyenda visual

- `🔥 USO DIARIO`: operadores que verás en la mayoria de servicios WebFlux.
- `○ CONTEXTO`: operadores utiles segun escenario, pero menos frecuentes.

### Operadores 80/20 (los mas usados)

- `🔥 map`
- `🔥 flatMap`
- `🔥 filter`
- `🔥 Mono.zip(...)`
- `🔥 onErrorResume`
- `🔥 timeout`
- `🔥 retryWhen(...)`
- `🔥 doOnNext` / `doOnError`
- `🔥 switchIfEmpty`
- `🔥 then` / `thenReturn`

### Transformación y mapeo

- `🔥 map`: transforma cada elemento de forma síncrona, sin cambiar de `Publisher`.
- `🔥 flatMap`: transforma y aplana a `Mono`/`Flux`; ideal para I/O reactivo y composición asíncrona.
- `○ concatMap`: como `flatMap`, pero secuencial y preservando orden.
- `○ flatMapSequential`: ejecuta en paralelo, pero emite respetando el orden de entrada.
- `○ handle`: combina `map` + `filter` en un solo paso cuando necesitas lógica condicional compleja.

### Filtrado y selección

- `🔥 filter`: deja pasar solo elementos que cumplen una condición.
- `○ distinct`: elimina duplicados en el flujo.
- `○ take(n)`: toma los primeros `n` elementos y cancela el resto.
- `○ skip(n)`: omite los primeros `n` elementos.
- `○ next`: convierte `Flux<T>` en `Mono<T>` con el primer elemento.

### Combinación y coordinación

- `🔥 zip`: combina fuentes y espera un elemento de cada una (util para llamadas independientes).
- `○ zipWith`: variante de `zip` para combinar con otra fuente directa.
- `○ merge`: combina emisiones de varias fuentes segun van llegando (sin preservar orden global).
- `○ concat`: concatena fuentes una detras de otra, respetando orden y secuencia.
- `○ combineLatest`: emite combinaciones usando el ultimo valor conocido de cada fuente.

### Control de flujo y finalización

- `🔥 then`: espera una secuencia, descarta su valor y continua con otra.
- `🔥 thenReturn`: espera una secuencia y devuelve un valor fijo.
- `🔥 switchIfEmpty`: define alternativa cuando el flujo viene vacio.
- `○ defaultIfEmpty`: aporta un valor por defecto si no hay emisiones.
- `○ delayElements`: introduce retraso entre elementos (simulacion, pacing o demos).

### Errores y resiliencia

- `🔥 onErrorResume`: recupera con flujo alternativo ante error.
- `○ onErrorReturn`: recupera con valor fijo.
- `○ retry`: reintenta inmediatamente un numero de veces.
- `🔥 retryWhen(Retry.backoff(...))`: reintenta con estrategia controlada (backoff/filtros).
- `🔥 timeout`: falla si no hay respuesta en el tiempo esperado.

### Observabilidad y depuración

- `🔥 doOnNext`: efecto secundario al recibir datos (metricas/log).
- `🔥 doOnError`: efecto secundario al producirse error.
- `○ doFinally`: callback de cierre (complete/error/cancel).
- `○ log`: traza señales del flujo para diagnostico rapido.
- `○ checkpoint`: mejora trazas de error en pipelines complejos.

### Backpressure y rendimiento

- `○ limitRate`: controla el ritmo de demanda hacia upstream.
- `○ onBackpressureBuffer`: acumula temporalmente cuando el consumidor va mas lento.
- `○ onBackpressureDrop`: descarta elementos cuando hay saturacion.
- `○ onBackpressureLatest`: conserva solo el elemento mas reciente.
- `○ parallel` + `runOn`: paraleliza tareas CPU-bound con control explicito de scheduler.

Regla práctica: empieza con operadores simples (`map`, `flatMap`, `filter`, `zip`, `onErrorResume`) y añade sofisticación (`retryWhen`, `limitRate`, estrategias de backpressure) solo cuando el caso real lo requiera.
