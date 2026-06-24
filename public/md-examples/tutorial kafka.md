# Tutorial de Apache Kafka

---

## 1. ¿Por qué y cuándo usar colas de mensajería?

En una arquitectura monolítica, los componentes hablan directamente. En sistemas distribuidos, eso es una receta para el desastre.

- **Desacoplamiento:** El productor no necesita saber quién consume los datos ni si ese sistema está online en ese momento.
- **Buffer de picos de carga:** Si tu base de datos aguanta 1.000 escrituras por segundo pero te llegan 50.000 de golpe (un "Black Friday"), la cola retiene los mensajes para que el sistema los procese a su ritmo sin colapsar.
- **Asincronía:** El usuario no tiene que esperar a que se envíe un email de confirmación para ver su pantalla de "Compra exitosa".
- **Resiliencia:** Si un servicio falla, los mensajes se quedan en la cola esperando a que reviva, evitando la pérdida de información.

---

## 2. ¿Por qué elegir Kafka sobre RabbitMQ o SQS?

Kafka no es técnicamente una "cola de mensajes" tradicional, sino una **plataforma de streaming de eventos**. Aquí está la diferencia clave:

| Característica   | RabbitMQ (Tradicional)          | AWS SQS (Gestionado)            | Apache Kafka (Streaming)          |
|------------------|---------------------------------|---------------------------------|-----------------------------------|
| **Arquitectura** | Smart broker / Dumb consumer    | Cola simple en la nube          | Log de eventos distribuido        |
| **Persistencia** | Los mensajes se borran al leerse | Borrado tras procesamiento      | Los mensajes persisten (Replay)   |
| **Throughput**   | ~10k - 50k msg/seg              | Alto (escalado por AWS)         | +1M msg/seg (masivo)              |
| **Casos de uso** | Tareas complejas de routing     | Microservicios simples en AWS   | Big Data, análisis en tiempo real |

> **¿Cuándo elegir Kafka?** Cuando necesites reproducir eventos pasados (Event Sourcing), manejar volúmenes de datos brutales con latencia mínima, o cuando varios sistemas necesiten consumir la misma información de forma independiente.

---

## 3. Diccionario Kafka: Conceptos y Nomenclatura

Para hablar "Kafka", necesitas dominar estos términos. Imagina a Kafka como un gran archivador de registros (*logs*) infinito.

| Término            | Descripción |
|--------------------|-------------|
| **Broker**         | Es un servidor de Kafka. Un clúster está formado por varios brokers para garantizar que, si uno muere, el sistema siga vivo. |
| **Topic**          | El "canal" o categoría donde se publican los mensajes (ej: `pedidos-web`). |
| **Partition**      | Un Topic se divide en trozos llamados particiones distribuidas entre los brokers. Es la clave de la escalabilidad horizontal. |
| **Offset**         | Un número incremental que indica la posición de un mensaje dentro de una partición. Es como el "número de página" de un libro. |
| **Producer**       | La aplicación que envía datos a los topics. |
| **Consumer**       | La aplicación que lee datos de los topics. |
| **Consumer Group** | Un equipo de consumidores que se reparten el trabajo de leer un topic. Cada partición es leída por un solo miembro del grupo a la vez. |
| **KRaft**          | El protocolo de consenso moderno (estándar desde 2024/2025) que permite a Kafka funcionar sin depender de ZooKeeper. |

---

## 4. El Mundo Real: Problemas comunes y soluciones

Incluso con la mejor arquitectura, Kafka puede darte dolores de cabeza. Aquí los más frecuentes, con indicaciones de **dónde buscarlos**, **qué sistemas de monitorización usar** y **cómo solucionarlos**.

---

### Sistemas de monitorización habituales para Kafka

Antes de entrar en los problemas concretos, conviene conocer las herramientas con las que vas a trabajar en entornos reales:

| Herramienta | Tipo | Qué ofrece |
|-------------|------|------------|
| **Confluent Control Center** | Comercial (Confluent Platform) | Consola web all-in-one: topics, consumer groups, lag en tiempo real, alertas, Schema Registry, Connect. Es la opción más completa si usas Confluent. |
| **Grafana + Prometheus + JMX Exporter** | Open source | Stack estándar en entornos Kubernetes/cloud. El **JMX Exporter** expone las métricas JMX de los brokers como métricas Prometheus. Grafana las visualiza en dashboards. Hay dashboards públicos en grafana.com (ID: 7589, 9964). |
| **Datadog** | SaaS (comercial) | Integración nativa con Kafka mediante el agente Datadog. Ofrece el dashboard "Kafka Overview" y métricas como `kafka.consumer_group.lag`, `kafka.net.bytes_in.rate`, etc. |
| **Dynatrace** | SaaS (comercial) | Monitorización automática mediante su OneAgent. Detecta automáticamente los brokers y consumidores Kafka en JVM, Jenkins, Kubernetes. |
| **New Relic** | SaaS (comercial) | Métricas Kafka vía el agente New Relic y la integración Apache Kafka On-Host. Ofrece alertas preconfiguradas para lag y throughput. |
| **AKHQ (anteriormente KafkaHQ)** | Open source | Interfaz web ligera para administrar topics, consumer groups, offsets y mensajes. Ideal para desarrollo y entornos pequeños. |
| **Conduktor** | Comercial (free tier) | GUI de escritorio/web para administrar clústeres, inspeccionar mensajes, ver consumer groups y lag. Muy usado en teams de desarrollo. |
| **Burrow (LinkedIn)** | Open source | Herramienta especializada en el monitoreo de consumer lag. Evalúa si el lag crece (problema real) o es constante (sano), algo que muchos sistemas no distinguen. |
| **Cruise Control (LinkedIn)** | Open source | Monitoriza la distribución de carga entre brokers y puede hacer rebalanceo automático de particiones (rack-awareness, replicación, etc.). |
| **kafka-consumer-groups.sh** | CLI nativa de Kafka | Herramienta de línea de comandos incluida con Kafka. Indispensable para diagnóstico rápido sin herramientas externas. |

---

### Problema A: El temido "Consumer Lag"

**Síntoma:** Los mensajes se acumulan en el topic y el consumidor no da abasto. El tiempo de respuesta del sistema se dispara y los datos llegan con minutos u horas de retraso.

**¿Dónde buscar el problema?**

1. **CLI de Kafka (`kafka-consumer-groups.sh`):** Es el primer sitio al que acudir. Ejecuta:

```bash
kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 \
  --group mi-consumer-group \
  --describe
```

La salida muestra, por partición, el `CURRENT-OFFSET` (lo que ha leído el consumidor), el `LOG-END-OFFSET` (el último mensaje escrito) y el **`LAG`** (la diferencia). Un LAG elevado y **creciente** confirma el problema.

```
TOPIC         PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG   CONSUMER-ID
orders        0          1200            5800            4600  consumer-1
orders        1          980             5700            4720  consumer-2
orders        2          1050            5650            4600  (none)  ← sin consumidor asignado
```

> ⚠️ Fíjate en la última fila: si una partición no tiene consumidor asignado (`(none)`), hay un desequilibrio entre el número de particiones y el número de instancias del consumer group.

2. **Grafana + Prometheus:** Busca el dashboard de Kafka Consumer y la métrica `kafka_consumer_group_lag` o `kafka_consumergroup_lag`. Si el gráfico sube de forma constante (pendiente positiva), tienes un problema de rendimiento. Si solo tiene picos puntuales que luego bajan, es carga temporal.

3. **Confluent Control Center:** En la sección **"Consumers"**, selecciona tu consumer group y verás el lag en tiempo real por partición, con gráficos históricos. Una barra roja o naranja en el gráfico de lag indica que el consumidor va retrasado.

4. **Datadog:** Busca la métrica `kafka.consumer_group.lag` en el Metrics Explorer. Puedes crear monitores (alertas) que te notifiquen si el lag supera un umbral (p. ej., más de 10.000 mensajes sin procesar durante 5 minutos).

5. **Burrow:** A diferencia de otros sistemas, Burrow evalúa si el lag **crece** (señal de alarma real) o simplemente es alto pero estable (puede ser normal en horario de baja actividad). Expone una API REST en `http://burrow-host:8000/v3/kafka/{cluster}/consumer/{group}`.

**¿Qué más hay que mirar?**
- **Throughput del consumidor** (`records-consumed-rate` en JMX): Si es bajo, el cuello de botella está en el consumidor, no en el broker.
- **Tiempo de procesamiento por mensaje**: Mídelo con APM (Dynatrace, New Relic, Datadog APM). Si hay llamadas a APIs externas lentas, es el culpable principal.
- **CPU y memoria del pod/máquina del consumidor**: Un consumidor que se queda sin RAM o con alta CPU también acumula lag.

**Solución:**

> **Contexto:** Todas las soluciones de lag actúan en el **servicio consumidor**, no en la configuración del broker.

1. **Escalado horizontal (servicio):** Añade más instancias del servicio consumidor al mismo Consumer Group. Kafka redistribuirá automáticamente las particiones entre las instancias. **Límite importante:** no puedes tener más consumidores activos que particiones. Si tienes 3 particiones y añades 4 instancias, la cuarta estará ociosa.

2. **Aumentar el número de particiones del topic (broker/topic):** Si ya tienes máximo de instancias y necessary escalar más, aumenta el número de particiones del topic. Esto requiere una decisión cuidadosa porque **no se puede reducir** después y puede romper el orden de mensajes por clave.

```bash
# Aumentar a 6 particiones (operación en el broker)
kafka-topics.sh --bootstrap-server localhost:9092 \
  --alter --topic orders --partitions 6
```

3. **Batching y `max.poll.records` (servicio - configuración del cliente):** Aumenta el número de mensajes que el consumidor procesa por cada ciclo de `poll()`:

```yaml
# En application.yaml del servicio consumidor
spring:
  kafka:
    consumer:
      max-poll-records: 500        # Default: 500
      fetch-min-size: 1048576      # Esperar 1MB antes de devolver (reduce round-trips)
      fetch-max-wait: 500          # Máximo 500ms esperando a tener fetch-min-size
```

4. **Procesamiento asíncrono (servicio):** Si el consumidor hace llamadas bloqueantes (HTTP a una API externa, escrituras en BD lentas), hazlas asíncronas con un pool de threads:

```java
@KafkaListener(topics = "orders", groupId = "orders-group",
               concurrency = "3")  // 3 threads por instancia
public void processOrder(String orderJson) {
    // Para llamadas externas lentas, usa CompletableFuture
    CompletableFuture.runAsync(() -> externalApiService.call(orderJson), taskExecutor);
}
```

---

### Problema B: Tormentas de Rebalanceo (Rebalance Storms)

**Síntoma:** El clúster interrumpe continuamente el procesamiento para reasignar particiones entre consumidores. Durante un rebalanceo, **ningún consumidor del grupo puede leer mensajes**. Si ocurre cada pocos segundos, se convierte en una tormenta que paraliza el sistema.

**¿Dónde buscar el problema?**

1. **Logs del broker (Kafka server logs):** Busca líneas con las palabras clave `Rebalance`, `LeaveGroup`, `JoinGroup` y `SyncGroup`. Si aparecen muy frecuentemente, tienes rebalanceos continuos:

```
INFO [GroupCoordinator]: Preparing to rebalance group orders-group with old generation 42
INFO [GroupCoordinator]: Stabilized group orders-group with 4 members
INFO [GroupCoordinator]: Preparing to rebalance group orders-group with old generation 43
```

En sistemas cloud, estos logs suelen estar en **CloudWatch** (AWS), **Stackdriver/Cloud Logging** (GCP) o **Azure Monitor** (Azure).

2. **Logs del consumidor (tu servicio):** Spring Kafka loga los rebalanceos en `DEBUG` o `INFO`. Busca:

```
INFO  o.a.k.c.c.internals.AbstractCoordinator - [Consumer ...] Attempt to heartbeat failed since group is rebalancing
WARN  o.a.k.c.c.internals.ConsumerCoordinator - [Consumer ...] Revoke previously assigned partitions
```

3. **Grafana + Prometheus:** Métrica `kafka_consumer_coordinator_rebalance_total`. Si el contador sube constantemente es señal inequívoca de tormentas de rebalanceo.

4. **Datadog:** Métrica `kafka.consumer.rebalance_count`. Crea un monitor que alerte si el número de rebalanceos por minuto supera un umbral razonable (p. ej., más de 2 por minuto).

5. **Confluent Control Center:** En la sección **"Consumers"** → selecciona el grupo → verás el historial de asignaciones de particiones. Un gráfico con muchas transiciones en poco tiempo confirma la tormenta.

**¿Qué más hay que mirar?**

- **`session.timeout.ms`** vs `heartbeat.interval.ms` en la configuración del consumidor: Si el consumidor tarda más en procesar un lote de mensajes que `session.timeout.ms`, Kafka lo da por muerto y dispara un rebalanceo. Típicamente ocurre cuando `max.poll.records` es muy alto y el procesamiento es lento.
- **Tiempo entre `poll()` calls:** La métrica `poll-interval-avg` en JMX/Prometheus mide el tiempo entre llamadas a `poll()`. Si es mayor que `max.poll.interval.ms`, Kafka expulsa al consumidor del grupo.
- **Despliegues o reinicios frecuentes:** Cada vez que un pod de Kubernetes se reinicia por un deployment, se dispara un rebalanceo. Si los despliegues son continuos (CD muy agresivo), el grupo nunca estabiliza.

**Solución:**

> **Contexto:** La mayoría de ajustes son en la **configuración del servicio consumidor** (cliente Kafka). No afectan al broker.

1. **Ajusta los timeouts (servicio - configuración del cliente):**

```yaml
spring:
  kafka:
    consumer:
      # Tiempo máximo que Kafka espera un heartbeat antes de considerar al consumidor muerto
      # Aumentar si el consumidor procesa lotes grandes (>30s de procesamiento)
      properties:
        session.timeout.ms: 60000          # Default: 45000 (45s). Aumentar con precaución.
        heartbeat.interval.ms: 20000       # Debe ser < session.timeout.ms / 3
        max.poll.interval.ms: 300000       # Tiempo máximo entre polls. Default: 5 minutos.
```

2. **Reduce `max.poll.records` (servicio - configuración del cliente):** Si el consumidor tardaba demasiado en procesar el lote, reduce el número de mensajes por ciclo:

```yaml
spring:
  kafka:
    consumer:
      max-poll-records: 50    # Lotes más pequeños, procesamiento más rápido por ciclo
```

3. **Static Group Membership (servicio):** Con `group.instance.id`, Kafka reconoce al consumidor por un ID fijo. Si se reinicia, Kafka sabe que es "el mismo" y no dispara rebalanceo durante el tiempo de gracia (`session.timeout.ms`):

```yaml
spring:
  kafka:
    consumer:
      properties:
        group.instance.id: ${HOSTNAME}-consumer-0   # ID único y estable por instancia
```

En Kubernetes, `${HOSTNAME}` es el nombre del Pod (p. ej., `orders-service-0`). Funciona idealmente con **StatefulSets**, donde el nombre del pod es predecible y persistente entre reinicios.

4. **Cooperative Rebalancing (servicio - configuración del cliente):** El rebalanceo clásico ("Stop the World") para a todos los consumidores. El **cooperativo** (disponible desde Kafka 2.4) solo revoca las particiones que se van a mover, permitiendo que el resto sigan funcionando:

```yaml
spring:
  kafka:
    consumer:
      properties:
        partition.assignment.strategy: org.apache.kafka.clients.consumer.CooperativeStickyAssignor
```

---

### Problema C: Presión de Disco y Retención

**Síntoma:** Los discos de los brokers se llenan y Kafka empieza a rechazar escrituras. En el peor caso, el broker se cae porque no puede escribir en el log de transacciones.

**¿Dónde buscar el problema?**

1. **Métricas de disco del sistema operativo / infraestructura:** El monitoreo de disco no lo hace Kafka directamente. Lo monitoriza la infraestructura donde corren los brokers:
   - **Kubernetes + Grafana:** Métricas `kubelet_volume_stats_used_bytes` y `kubelet_volume_stats_capacity_bytes` del PersistentVolumeClaim del broker.
   - **AWS CloudWatch + MSK:** Métrica `KafkaDataLogsDiskUsed` por broker. Configura una alarma al 80% de uso.
   - **Prometheus + Node Exporter:** Métrica `node_filesystem_avail_bytes` en el filesystem de los logs de Kafka (típicamente `/var/kafka-logs`).

2. **Confluent Control Center:** En **"Brokers"** → **cada broker** → pestaña **"Disk"**. Muestra el uso de disco por broker y una proyección de cuándo se llenará.

3. **Datadog:** Métrica estándar de disco del host: `system.disk.in_use`. Crea un monitor para alertar al 80% de uso en los hosts de los brokers de Kafka.

4. **CLI de Kafka (`kafka-log-dirs.sh`):** Muestra cuánto espacio ocupa cada topic y partición en los brokers:

```bash
kafka-log-dirs.sh --bootstrap-server localhost:9092 \
  --describe --topic-list orders,events | grep -oP '"size":\d+' | awk -F: '{sum+=$2} END {print sum/1024/1024 " MB"}'
```

5. **Logs del broker:** Busca mensajes como:
```
ERROR [ReplicaManager] Error while appending to log: No space left on device
WARN  [LogManager] Log rolling due to max log size exceeded
```

**¿Qué más hay que mirar?**
- **Topics con alta retención y alto throughput:** Un topic con `retention.hours=168` (7 días) y 1 GB/hora de escritura necesita ~168 GB de disco solo para ese topic.
- **Replicación:** Por defecto, `replication.factor=3`. Cada GB de datos reales ocupa 3 GB en el clúster (uno por réplica).
- **Log de compactación mal configurado:** Si `cleanup.policy=compact` no funciona bien (puede ocurrir si los mensajes no tienen clave), los logs compactados crecen indefinidamente.

**Solución:**

> **Contexto:** La mayoría de estas configuraciones se aplican en el **broker** (en `server.properties` o en la configuración del topic). No afectan al código del servicio cliente.

1. **Política de retención por tiempo (configuración del broker o del topic):**

```bash
# A nivel de topic (no requiere reiniciar el broker)
kafka-configs.sh --bootstrap-server localhost:9092 \
  --entity-type topics --entity-name orders \
  --alter --add-config retention.ms=86400000   # 24 horas en ms
```

O en `server.properties` del broker para aplicar a todos los topics por defecto:
```properties
# Configuración del broker (server.properties)
log.retention.hours=24        # Borrar logs más antiguos de 24h
log.retention.bytes=10737418240  # O si supera 10 GB por partición
log.segment.bytes=536870912   # Segmentos de 500MB (para gestión más granular)
```

2. **Política de retención por tamaño (configuración del broker o del topic):**

```bash
kafka-configs.sh --bootstrap-server localhost:9092 \
  --entity-type topics --entity-name orders \
  --alter --add-config "retention.ms=604800000,retention.bytes=5368709120"
  # 7 días O 5 GB por partición, lo que ocurra antes
```

3. **Compactación de logs (configuración del topic):** Solo para topics de estado (último valor por clave). No sirve para topics de eventos inmutables:

```bash
kafka-configs.sh --bootstrap-server localhost:9092 \
  --entity-type topics --entity-name user-profiles \
  --alter --add-config "cleanup.policy=compact,min.cleanable.dirty.ratio=0.1"
```

En `server.properties` del broker, asegúrate de que el compactador tiene suficientes threads:
```properties
# Configuración del broker
log.cleaner.threads=2           # Más threads para compactación más rápida
log.cleaner.io.max.bytes.per.second=52428800  # Limitar I/O del compactador
```

4. **Tiered storage (Kafka 3.6+, broker):** Para entornos de producción con grandes volúmenes, activa el almacenamiento por capas: los datos calientes (recientes) en disco local del broker y los fríos en S3/GCS/Azure Blob:

```properties
# server.properties del broker
remote.log.storage.system.enable=true
remote.log.metadata.manager.class.name=org.apache.kafka.server.log.remote.metadata.storage.TopicBasedRemoteLogMetadataManager
```

---

### Problema D: Envenenamiento por mensajes (Poison Pill)

**Síntoma:** Un mensaje mal formado (JSON inválido, campos inesperados, un null donde no debería, un payload demasiado grande...) hace que el consumidor lance una excepción, Spring Kafka lo reintenta, falla de nuevo, y así en un bucle infinito. **El sistema se bloquea** en ese mensaje y no puede avanzar al siguiente.

**¿Dónde buscar el problema?**

1. **Logs del servicio consumidor:** El síntoma más claro son las mismas líneas de error repitiéndose sin parar con el mismo payload o el mismo offset:

```
ERROR o.s.k.l.KafkaMessageListenerContainer - Error handler threw an exception
org.springframework.kafka.listener.ListenerExecutionFailedException: ...
Caused by: com.fasterxml.jackson.core.JsonParseException: Unexpected character ...
```

Si ves el mismo `offset` en el log cientos de veces, tienes un Poison Pill.

2. **Grafana + Prometheus:** Métrica `kafka_consumer_fetch_manager_records_consumed_rate` debería ser positiva. Si cae a cero y a la vez `spring_kafka_listener_seconds_count` (o métricas de error del listener) dispara, el consumidor está bloqueado.

3. **Confluent Control Center / AKHQ / Conduktor:** Navega al topic del consumidor fallido e inspecciona el mensaje en el offset concreto. Confluent Control Center tiene una función **"Consumer Lag"** que muestra el offset actual del consumer group: si lleva horas sin avanzar, está bloqueado.

4. **Datadog / New Relic APM:** Si tienes trazas distribuidas, verás que el span del listener Kafka lleva activo durante horas (sin terminar). También puedes buscar trazas con errores repetidos del mismo tipo de excepción desde el mismo offset.

5. **Alertas de health de la aplicación:** Configura un endpoint `/actuator/health` con un indicador de salud que revise si el consumer lag lleva más de X minutos creciendo sin que el consumer procese mensajes. Si el lag crece indefinidamente sin movimiento en el `CURRENT-OFFSET`, es una señal inequívoca.

**¿Qué más hay que mirar?**
- **El offset del consumer group:** Compara `CURRENT-OFFSET` en `kafka-consumer-groups.sh --describe` en dos momentos separados por 5 minutos. Si no cambia, el consumidor está bloqueado.
- **El mensaje exacto:** Usa AKHQ, Conduktor o Confluent Control Center para inspeccionar el mensaje en el offset exact del bloqueo. Podrás ver si está mal formado, si es demasiado grande, etc.
- **`max.delivery.count` / `max.poll.records`:** Si el consumidor procesa mensajes en lotes, un solo Poison Pill puede bloquear el lote entero.

**Solución:**

> **Contexto:** La solución al Poison Pill se implementa **en el servicio consumidor** (código Java y configuración del cliente), no en el broker. El broker no puede saber si un mensaje es "veneno" para un consumidor concreto.

1. **Dead Letter Topic (DLT) con `@RetryableTopic` (servicio - código):** La solución estándar en Spring Kafka. Tras N reintentos fallidos, el mensaje se mueve automáticamente a un topic `{topicOriginal}-dlt` y el consumidor avanza al siguiente mensaje. Este proyecto tiene implementado un ejemplo completo en la sección 12:

```java
@RetryableTopic(
    maxAttempts = 4,                         // 1 intento + 3 reintentos
    backoff = @Backoff(delay = 2000),        // 2s entre reintentos
    dltStrategy = DltStrategy.FAIL_ON_ERROR  // Si agota reintentos → DLT
)
@KafkaListener(topics = "orders", groupId = "orders-group")
public void processOrder(String orderJson) {
    // Si lanza excepción → reintentos automáticos → DLT
}

@DltHandler
public void handleDlt(String payload, @Header(KafkaHeaders.RECEIVED_TOPIC) String topic) {
    log.error("Poison Pill moved to DLT. Topic: {}, Payload: {}", topic, payload);
    errorRepository.save(new ErrorMessage(payload, topic));
}
```

2. **Deserialización robusta con `ErrorHandlingDeserializer` (servicio - configuración del cliente):** Los errores de deserialización (JSON inválido, tipo incorrecto) ocurren **antes** de que llegue al listener, por lo que `@RetryableTopic` no los captura. Configura el deserializador especial de Spring Kafka:

```yaml
spring:
  kafka:
    consumer:
      value-deserializer: org.springframework.kafka.support.serializer.ErrorHandlingDeserializer
      properties:
        spring.deserializer.value.delegate.class: org.springframework.kafka.support.serializer.JsonDeserializer
```

Con esto, si el JSON es inválido, el mensaje llega al listener con `null` en lugar de lanzar una excepción que bloquea el Consumer Group.

3. **`DefaultErrorHandler` con `BackOffExecution` (servicio - configuración del cliente):** Para control más fino sobre qué excepciones se reintentan y cuáles se envían directamente al DLT sin reintentos:

```java
@Bean
public DefaultErrorHandler errorHandler(KafkaTemplate<?, ?> template) {
    // Enviar al DLT después de reintentos
    DeadLetterPublishingRecoverer recoverer = new DeadLetterPublishingRecoverer(template);
    
    // Backoff exponencial: 1s, 2s, 4s, 8s (máximo 4 intentos)
    ExponentialBackOffWithMaxRetries backOff = new ExponentialBackOffWithMaxRetries(3);
    backOff.setInitialInterval(1000L);
    backOff.setMultiplier(2.0);
    
    DefaultErrorHandler handler = new DefaultErrorHandler(recoverer, backOff);
    
    // Excepciones que NO deben reintentarse (ir directo al DLT)
    handler.addNotRetryableExceptions(JsonParseException.class, NullPointerException.class);
    
    return handler;
}
```

4. **Monitorización del DLT (servicio + alerta):** El DLT solo es útil si alguien lo monitoriza. Configura una alerta cuando el LAG del consumer group del DLT crezca (significa que hay mensajes envenenados sin revisar). En Datadog o Grafana, alerta si `kafka.consumer_group.lag{group:orders-group-dlt}` > 0 durante más de 5 minutos.

---

## 5. Kafka con Spring Boot

### ¿Qué es?

Spring Boot integra Apache Kafka a través del módulo **`spring-kafka`**, que proporciona abstracciones de alto nivel sobre el cliente Java nativo de Kafka. Permite producir y consumir mensajes con muy poco código de configuración, aprovechando la filosofía "Convention over Configuration" de Spring.

La dependencia en el `pom.xml` es:

```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-kafka</artifactId>
</dependency>
```

### ¿Cómo funciona?

La integración se basa en dos componentes principales:

- **`KafkaTemplate`:** Es el objeto que usas para **enviar mensajes** a un topic. Es thread-safe y se configura con un `ProducerFactory`.
- **`@KafkaListener`:** Es la anotación que convierte un método de Spring en un **consumidor** de mensajes. Internamente gestiona el ciclo de vida del consumidor, el commit de offsets y la gestión de errores.

**Ejemplo de productor:**

```java
@Service
public class OrderProducer {

    private final KafkaTemplate<String, String> kafkaTemplate;

    public OrderProducer(KafkaTemplate<String, String> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendOrder(String orderJson) {
        kafkaTemplate.send("orders-web", orderJson);
    }
}
```

**Ejemplo de consumidor:**

```java
@Service
public class OrderConsumer {

    @KafkaListener(topics = "orders-web", groupId = "orders-group")
    public void processOrder(String orderJson) {
        System.out.println("Order received: " + orderJson);
        // business logic...
    }
}
```

**Configuración mínima en `application.yml`:**

```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    consumer:
      group-id: orders-group
      auto-offset-reset: earliest
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.apache.kafka.common.serialization.StringDeserializer
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.apache.kafka.common.serialization.StringSerializer
```

### Ventajas

| Ventaja | Descripción |
|---------|-------------|
| **Integración nativa con Spring** | Se configura con propiedades en `application.yml` y beans de Spring, sin XML ni boilerplate. |
| **Gestión automática de errores** | Soporte nativo para reintentos, backoff exponencial y Dead Letter Topics con `@RetryableTopic`. |
| **Serialización flexible** | Soporte para JSON, Avro, Protobuf mediante serializers/deserializers configurables. |
| **Transacciones** | Soporte para productores transaccionales con `@Transactional`. |
| **Testing** | `EmbeddedKafka` permite escribir tests de integración sin necesidad de un broker real. |

### Casos de uso ideales

- **Microservicios que producen y consumen eventos de negocio:** notificaciones, pedidos, pagos.
- **Pipelines de datos simples:** leer de un topic, transformar y escribir en otro.
- **Event-driven architecture básica** donde cada servicio reacciona a eventos de otros servicios.
- Cualquier situación donde necesites la **potencia de Kafka** con la **simplicidad de Spring**.

> 💡 **Cuándo es suficiente con Spring Boot + Kafka:** Si tu lógica es del tipo "leer mensaje → procesar → guardar en BD o llamar a una API", Spring Boot con `@KafkaListener` y `KafkaTemplate` es todo lo que necesitas.

---

## 6. Kafka Streams

### ¿Qué es?

**Kafka Streams** es una librería cliente Java (parte del propio Apache Kafka) para procesar y transformar flujos de datos **en tiempo real, directamente dentro de tu aplicación**. No es un framework externo como Spark o Flink; es código que corre *dentro de* tu aplicación Spring Boot.

La clave es que opera sobre el paradigma de **tiempo continuo**: en lugar de procesar mensajes uno a uno, razona sobre ventanas de tiempo, agregaciones y joins entre streams.

La dependencia en el `pom.xml` es:

```xml
<dependency>
    <groupId>org.apache.kafka</groupId>
    <artifactId>kafka-streams</artifactId>
</dependency>
```

### Conceptos clave

| Concepto | Descripción |
|----------|-------------|
| **KStream** | Representa un flujo de eventos infinito. Cada registro es un evento independiente (ej: cada click de un usuario). |
| **KTable** | Representa el **estado actual** de algo. Es como una tabla de base de datos que se actualiza con cada evento (ej: saldo actual de una cuenta). |
| **GlobalKTable** | Como KTable pero replicada en todas las instancias de la aplicación. Útil para datos de referencia (ej: catálogo de productos). |
| **Topology** | El grafo de operaciones que defines: de dónde lees, qué transformaciones aplicas y dónde escribes. |
| **State Store** | Almacén local (RocksDB por defecto) que Kafka Streams usa para guardar estado intermedio durante agregaciones y joins. |
| **Windowing** | Agrupar eventos por ventanas de tiempo: tumbling (fijas), hopping (solapadas) o sliding (deslizantes). |

### ¿Cómo funciona con Spring Boot?

Spring Boot autoconfigura Kafka Streams cuando detecta la dependencia. Solo necesitas definir un bean de tipo `KStream`:

```java
@Configuration
@EnableKafkaStreams
public class OrdersStreamConfig {

    @Bean
    public KStream<String, String> processOrders(StreamsBuilder builder) {

        KStream<String, String> orders = builder.stream("orders-input");

        // Filter only orders over €100
        orders
            .filter((key, value) -> extractAmount(value) > 100.0)
            .mapValues(value -> enrich(value))
            .to("premium-orders");

        return orders;
    }
}
```

**Stream aggregation example with time window** (count orders per minute):

```java
orders
    .groupByKey()
    .windowedBy(TimeWindows.ofSizeWithNoGrace(Duration.ofMinutes(1)))
    .count(Materialized.as("orders-per-minute"))
    .toStream()
    .to("order-metrics");
```

**Configuration in `application.yml`:**

```yaml
spring:
  kafka:
    streams:
      application-id: order-processor   # Unique application name for streams
      bootstrap-servers: localhost:9092
      properties:
        default.key.serde: org.apache.kafka.common.serialization.Serdes$StringSerde
        default.value.serde: org.apache.kafka.common.serialization.Serdes$StringSerde
```

### Ventajas

| Ventaja | Descripción |
|---------|-------------|
| **Sin infraestructura extra** | Corre dentro de tu JVM. No necesitas clúster de Spark, Flink, ni ningún otro sistema externo. |
| **Tolerancia a fallos automática** | El estado se respalda en topics de Kafka compactados. Si la instancia cae, el estado se recupera automáticamente al reiniciar. |
| **Exactly-once semantics** | Garantiza que cada evento se procese exactamente una vez, sin duplicados ni pérdidas. |
| **Escalado sencillo** | Añadir instancias distribuye automáticamente las particiones entre ellas. |
| **Joins y agregaciones nativas** | Puedes hacer joins entre dos streams o entre un stream y una tabla sin salir de Kafka. |

### Casos de uso ideales

- **Detección de fraude en tiempo real:** analizar patrones de transacciones en una ventana de 5 minutos.
- **Enriquecimiento de eventos:** un stream de pedidos + una KTable de clientes = pedidos enriquecidos con datos del cliente.
- **Agregaciones en tiempo real:** métricas tipo "número de errores por servicio en el último minuto".
- **ETL en tiempo real:** transformar, filtrar y enrutar eventos entre topics.
- **CQRS / Event Sourcing:** mantener una KTable como proyección del estado actual derivada de un log de eventos.

> ⚠️ **Cuándo NO usar Kafka Streams:** Si tu procesamiento es simple (leer, guardar en BD, responder), usa `@KafkaListener`. Kafka Streams añade complejidad que solo se justifica cuando necesitas **estado**, **ventanas de tiempo** o **joins entre streams**.

---

## 7. Spring Cloud Stream

### ¿Qué es?

**Spring Cloud Stream** es un framework de Spring para construir aplicaciones de mensajería **completamente agnósticas al broker**. Abstrae completamente el broker subyacente (Kafka, RabbitMQ, AWS Kinesis...) detrás de una interfaz unificada.

La idea central es que tu código de negocio **nunca habla directamente con Kafka**. En cambio, trabaja con `Function`, `Consumer` y `Supplier` de Java estándar, y Spring Cloud Stream se encarga de conectarlos al broker configurado.

Las dependencias en el `pom.xml` son:

```xml
<!-- El framework -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-stream</artifactId>
</dependency>
<!-- El binder para Kafka (o usa el de RabbitMQ para cambiar de broker) -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-stream-binder-kafka</artifactId>
</dependency>
```

### Conceptos clave

| Concepto | Descripción |
|----------|-------------|
| **Binder** | El adaptador que conecta la abstracción de Spring Cloud Stream con el broker concreto. Existe un binder para Kafka, otro para RabbitMQ, etc. |
| **Binding** | El canal lógico (entrada o salida) que conecta tu función con un topic del broker. |
| **`Supplier<T>`** | Función Java que **produce** mensajes al broker periódicamente (el framework la invoca automáticamente). |
| **`Function<T, R>`** | Función Java que **consume y produce**: lee un mensaje, lo transforma y escribe el resultado. |
| **`Consumer<T>`** | Función Java que **consume** mensajes del broker sin devolver nada. |

### ¿Cómo funciona?

Tu lógica no sabe nada de Kafka. Solo defines funciones Java puras:

```java
@Configuration
public class OrderFunctions {

    // Producer: Spring invokes it every second by default
    @Bean
    public Supplier<String> generateOrder() {
        return () -> "{\"id\": 1, \"product\": \"laptop\"}";
    }

    // Processor: reads from input topic, transforms and writes to output
    @Bean
    public Function<String, String> enrichOrder() {
        return orderJson -> orderJson + ", \"enriched\": true";
    }

    // Final consumer: reads from topic and produces nothing
    @Bean
    public Consumer<String> auditOrder() {
        return orderJson -> System.out.println("Auditing: " + orderJson);
    }
}
```

**Binding configuration in `application.yml`:**

```yaml
spring:
  cloud:
    stream:
      bindings:
        generateOrder-out-0:        # Supplier → output topic
          destination: orders-raw
        enrichOrder-in-0:           # Function → input topic
          destination: orders-raw
        enrichOrder-out-0:          # Function → output topic
          destination: enriched-orders
        auditOrder-in-0:            # Consumer → input topic
          destination: enriched-orders
          group: audit-group
```

> The naming convention is `{functionName}-{in|out}-{index}`.

### Ventajas

| Ventaja | Descripción |
|---------|-------------|
| **Independencia del broker** | Cambiar de Kafka a RabbitMQ es solo cambiar la dependencia del binder y la configuración. El código de negocio no se toca. |
| **Código más limpio** | Las funciones son POJOs Java puros y testeables sin necesidad de mocks de Kafka. |
| **Composición de funciones** | Se pueden encadenar funciones (`enriquecer|validar|persistir`) declarativamente en la configuración. |
| **Integración con Spring Cloud Data Flow** | Permite orquestar pipelines de datos visualmente. |
| **Soporte nativo para Kafka Streams** | Con `spring-cloud-stream-binder-kafka-streams`, puedes usar KStream/KTable dentro del mismo paradigma funcional. |

### Casos de uso ideales

- **Aplicaciones portables entre entornos:** desarrollo local con RabbitMQ, producción con Kafka.
- **Pipelines de transformación de datos** donde el código no debe acoplarse a la tecnología de mensajería.
- **Equipos que trabajan con múltiples brokers** en distintos proyectos y quieren una API unificada.
- **Integración con Spring Cloud Data Flow** para orquestación visual de flujos de datos.

> ⚠️ **Cuándo NO usar Spring Cloud Stream:** Si solo usas Kafka y no necesitas portabilidad, la abstracción puede añadir complejidad innecesaria. Para casos simples, `spring-kafka` directamente es más transparente y fácil de depurar.

---

## 8. Spring Cloud Bus

### ¿Qué es?

**Spring Cloud Bus** es un mecanismo que usa un broker de mensajes (Kafka o RabbitMQ) como **bus de comunicación entre instancias de microservicios**. Su uso principal es **propagar eventos de sistema** —especialmente cambios de configuración— a todas las instancias de todos los servicios sin necesidad de reiniciarlos.

Se integra con **Spring Cloud Config Server**: cuando la configuración cambia en el repositorio Git, una llamada a `/actuator/busrefresh` en *cualquier* instancia propaga el cambio a *todas* las instancias a través del bus.

La dependencia en el `pom.xml` es:

```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-bus</artifactId>
</dependency>
<!-- El binder de Kafka actúa como transporte del bus -->
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-stream-binder-kafka</artifactId>
</dependency>
```

### ¿Cómo funciona?

```
┌─────────────┐    POST /actuator/busrefresh    ┌─────────────────────────┐
│  Operador   │ ──────────────────────────────► │  Microservicio A (inst.1)│
└─────────────┘                                 └──────────┬──────────────┘
                                                           │  Publica evento
                                                           │  en topic Kafka
                                                           ▼
                                                ┌─────────────────────────┐
                                                │   Topic: springCloudBus  │
                                                └──────┬──────────┬────────┘
                                                       │          │
                                              ┌────────▼──┐  ┌───▼────────┐
                                              │ Servicio B │  │ Servicio C │
                                              │ (3 inst.)  │  │ (2 inst.)  │
                                              └────────────┘  └────────────┘
                      Todas las instancias reciben el evento y recargan su configuración
```

**Configuración en `application.yml`:**

```yaml
spring:
  cloud:
    bus:
      enabled: true
    stream:
      kafka:
        binder:
          brokers: localhost:9092

management:
  endpoints:
    web:
      exposure:
        include: busrefresh, busenv
```

**Publicar un evento personalizado a través del bus:**

```java
@RestController
public class ConfigController {

    private final ApplicationEventPublisher publisher;

    @PostMapping("/reload-config")
    public void reloadConfig() {
        // Publishes a RefreshRemoteApplicationEvent that reaches all services
        publisher.publishEvent(new RefreshRemoteApplicationEvent(
            this, "service-a", null
        ));
    }
}
```

### Ventajas

| Ventaja | Descripción |
|---------|-------------|
| **Propagación masiva instantánea** | Un solo endpoint actualiza la configuración de cientos de instancias simultáneamente. |
| **Sin reinicio de servicios** | Los beans anotados con `@RefreshScope` se recargan en caliente con la nueva configuración. |
| **Desacoplado** | Los servicios no se conocen entre sí. El bus es el intermediario. |
| **Extensible** | Puedes publicar tus propios eventos de negocio o sistema que se propagan a toda la malla de servicios. |
| **Trazabilidad** | Al usar Kafka como transporte, los eventos del bus quedan registrados y son reproducibles. |

### Casos de uso ideales

- **Actualización de configuración dinámica** en tiempo real sin reiniciar servicios (el caso de uso principal).
- **Invalidación de caché distribuida:** propagar a todas las instancias que deben limpiar su caché local.
- **Feature flags:** activar o desactivar funcionalidades en todos los servicios en tiempo real.
- **Notificaciones de sistema:** alertar a todos los microservicios de un evento de mantenimiento o cambio de estado global.

> ⚠️ **Cuándo NO usar Spring Cloud Bus:** Si no tienes Spring Cloud Config Server o no necesitas sincronizar estado entre instancias, Spring Cloud Bus no aporta valor. Para mensajería de negocio (pedidos, pagos...), usa directamente Kafka con `spring-kafka` o Spring Cloud Stream.

---

## 9. ¿Cuándo usar cada tecnología? Resumen comparativo

Esta es la pregunta del millón. Aquí la guía de decisión:

| Situación | Tecnología recomendada |
|-----------|------------------------|
| Quiero enviar/recibir mensajes de Kafka con el mínimo código | **Spring Boot + `spring-kafka`** |
| Necesito transformar streams, hacer joins o agregaciones con ventanas de tiempo | **Kafka Streams** |
| Quiero que mi código sea agnóstico al broker (Kafka hoy, RabbitMQ mañana) | **Spring Cloud Stream** |
| Necesito propagar cambios de configuración o eventos de sistema a todos mis microservicios | **Spring Cloud Bus** |
| Tengo un pipeline complejo de datos con Kafka Streams pero quiero la abstracción funcional | **Spring Cloud Stream + binder Kafka Streams** |

### Diagrama de decisión

```
¿Qué necesito hacer?
│
├── Producir/consumir mensajes de Kafka de forma simple
│   └── ✅ spring-kafka (@KafkaListener + KafkaTemplate)
│
├── Procesar datos en tiempo real con estado, ventanas o joins
│   └── ✅ Kafka Streams (+ spring-kafka como integración)
│
├── Construir aplicación portátil entre brokers o pipelines funcionales
│   └── ✅ Spring Cloud Stream (elige el binder según el broker)
│       └── ¿Con procesamiento stateful/streams?
│           └── ✅ Spring Cloud Stream + binder-kafka-streams
│
└── Sincronizar configuración o estado entre instancias de microservicios
    └── ✅ Spring Cloud Bus (+ Spring Cloud Config Server)
```

---

## 10. Tests de Integración del Proyecto

Este proyecto incluye tres clases de tests de integración (`*IT.java`) que demuestran cómo probar cada uno de los enfoques de Kafka directamente en Spring Boot usando **`@EmbeddedKafka`** sin necesidad de Docker ni infraestructura externa.

### Infraestructura compartida de los tests

Todos los tests comparten características comunes:

```java
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureTestRestTemplate
@EmbeddedKafka(
    partitions = 1, 
    topics = {"orders", "orders-stream-input", "premium-orders", "input-messages", "output-messages"}
)
@DirtiesContext
```

| Anotación | Propósito |
|-----------|-----------|
| **`@SpringBootTest`** | Inicia el contexto completo de Spring Boot con un puerto aleatorio para cada test. |
| **`@AutoConfigureTestRestTemplate`** | Inyecta `TestRestTemplate` (cliente HTTP para probar REST controllers). |
| **`@EmbeddedKafka`** | Arranca un broker Kafka en memoria solo para el test. Crea automáticamente los topics indicados y configura `spring.kafka.bootstrap-servers` para que apunte al broker embebido. |
| **`@DirtiesContext`** | Fuerza que Spring reinicie el contexto después de cada test para garantizar aislamiento (aunque `@EmbeddedKafka` ya lo hace). |

**Pattern de sincronización:** Todos los tests usan `CountDownLatch` para esperar mensajes asincrónicos sin polling:

```java
@BeforeEach
void setUp() {
    consumer.reset(1);  // Reinicia el latch para esperar 1 mensaje
}

@Test
void test() throws InterruptedException {
    // ... envía o dispara lógica ...
    boolean received = consumer.getLatch().await(10, TimeUnit.SECONDS);
    // El test espera bloqueante a que el consumidor reciba el mensaje
    assertThat(received).isTrue();  // Falla si tiempo se agota
}
```

---

### Test 1: `SpringKafkaIT` — Productor y Consumidor directo con Spring Kafka

**Propósito:** Verificar que `KafkaTemplate` envía correctamente y que `@KafkaListener` recibe los mensajes.

**Flujo de cada test:**

```
HTTP POST → REST Controller → KafkaTemplate → Broker Kafka embebido → @KafkaListener → CountDownLatch
```

#### Test 1.1: `whenSendingOrderViaRest_thenConsumerReceivesIt()`

```java
void whenSendingOrderViaRest_thenConsumerReceivesIt() throws InterruptedException {
    var response = restTemplate.postForEntity(
        "/orders", 
        new Order("1", "laptop", 999.99), 
        String.class
    );
    
    boolean received = consumer.getLatch().await(10, TimeUnit.SECONDS);
    
    assertThat(response.getStatusCode().is2xxSuccessful()).isTrue();
    assertThat(received).isTrue();
    assertThat(consumer.getReceivedMessages().get(0))
        .contains("laptop")
        .contains("999.99");
}
```

**Lo que valida:**
- El REST controller recibe el JSON y retorna HTTP 200.
- `OrderProducer` serializa el `Order` a JSON usando `ObjectMapper`.
- `KafkaTemplate.send()` publica en el topic `orders` con clave `order.id()`.
- El mensaje viaja por el broker embebido.
- `OrderConsumer` con `@KafkaListener` recibe y almacena el JSON en su lista interna.
- El `CountDownLatch` se cuenta hacia atrás cuando el mensaje llega.

**Tempo esperado:** ~1-2 segundos.

---

#### Test 1.2: `whenSendingOrderDirectly_thenConsumerReceivesIt()`

```java
void whenSendingOrderDirectly_thenConsumerReceivesIt() throws InterruptedException {
    producer.send(new Order("2", "monitor", 399.99));
    
    boolean received = consumer.getLatch().await(10, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(consumer.getReceivedMessages().get(0)).contains("monitor");
}
```

**Lo que valida:**
- Inyectamos `OrderProducer` directamente en el test.
- Invocamos `producer.send()` sin pasar por REST.
- El flujo es idéntico (serializar → `KafkaTemplate` → broker → `@KafkaListener`).
- Demuestra que la lógica de productor/consumidor funciona independientemente de cómo se dispare.

**Uso:** Validar la lógica sin la sobrecarga del servidor HTTP embebido.

---

#### Test 1.3: `whenSendingMultipleOrders_thenConsumerReceivesAllOfThem()`

```java
void whenSendingMultipleOrders_thenConsumerReceivesAllOfThem() throws InterruptedException {
    consumer.reset(3);  // ← Wait for 3 messages
    
    restTemplate.postForEntity("/orders", new Order("3", "tablet", 299.99), String.class);
    restTemplate.postForEntity("/orders", new Order("4", "keyboard", 49.99), String.class);
    restTemplate.postForEntity("/orders", new Order("5", "mouse", 29.99), String.class);
    
    boolean received = consumer.getLatch().await(15, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(consumer.getReceivedMessages()).hasSize(3);
}
```

**Lo que valida:**
- Múltiples mensajes en secuencia son recibidos y almacenados por orden.
- El `CountDownLatch` puede ser reiniciado con `reset(N)` para esperar N mensajes.
- `@KafkaListener` es thread-safe: puede procesar mensajes en paralelo sin corrupción de datos (la lista usa `CopyOnWriteArrayList`).
- Orden de entrega: los 3 mensajes se entregan en el mismo orden de envío (garantizado porque la partición es 1 y la clave define el ordenamiento dentro de la partición).

**Observación:** Si tuviéramos múltiples particiones o claves distintas, el ordenamiento global NO estaría garantizado.

---

### Test 2: `KafkaStreamsIT` — Topology de Filtrado con Kafka Streams

**Propósito:** Verificar que la topología de Kafka Streams (filtrar mensajes con "PREMIUM") funciona correctamente.

**Flujo:**

```
HTTP POST → REST Controller → KafkaTemplate → topic "orders-stream-input" 
    → Kafka Streams Topology (filter) 
    → topic "premium-orders" 
    → @KafkaListener en resultConsumer 
    → CountDownLatch
```

#### Test 2.1: `whenSendingPremiumMessage_thenItAppearsInOutputTopic()`

```java
void whenSendingPremiumMessage_thenItAppearsInOutputTopic() throws InterruptedException {
    restTemplate.exchange(
        RequestEntity.post("/streams/messages")
            .contentType(MediaType.TEXT_PLAIN)
            .body("Order PREMIUM laptop"), 
        String.class
    );
    
    boolean received = resultConsumer.getLatch().await(15, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(resultConsumer.getPremiumMessages().get(0)).contains("PREMIUM");
}
```

**Lo que valida:**
- El mensaje contiene "PREMIUM" en mayúsculas.
- La topología lo **deja pasar** porque el filter es: `value.toUpperCase().contains("PREMIUM")`.
- Llega al topic `premium-orders` donde `StreamsResultConsumer` lo captura.

**Detalles:**
- El endpoint es `/streams/messages` (distinto de `/orders`).
- Se usa `RestTemplate.exchange()` para más control sobre headers y body en plaintext.
- Tempo: ~2-3 segundos (Kafka Streams necesita tiempo para procesar la topología).

---

#### Test 2.2: `whenSendingNormalMessage_itIsFilteredAndDoesNotReachOutputTopic()`

```java
void whenSendingNormalMessage_itIsFilteredAndDoesNotReachOutputTopic() throws InterruptedException {
    restTemplate.exchange(
        RequestEntity.post("/streams/messages")
            .contentType(MediaType.TEXT_PLAIN)
            .body("Order normal keyboard"),
        String.class
    );
    
    boolean arrived = resultConsumer.getLatch().await(5, TimeUnit.SECONDS);
    
    assertThat(arrived).isFalse();  // ← We expect the wait to FAIL
    assertThat(resultConsumer.getPremiumMessages()).isEmpty();
}
```

**Lo que valida:**
- El mensaje NO contiene "PREMIUM".
- La topología lo **descarta** (pasa el filtro a `false`).
- El `resultConsumer` nunca recibe nada → el `CountDownLatch` nunca se cuenta hacia atrás.
- Aserto inverso: `.isFalse()` confirma que el timeout ocurrió (comportamiento esperado).

---

#### Test 2.3: `whenSendingMixedMessages_onlyPremiumPass()`

```java
void whenSendingMixedMessages_onlyPremiumPass() throws InterruptedException {
    resultConsumer.reset(2);  // ← Expect 2 PREMIUM messages
    
    restTemplate.exchange(RequestEntity.post("/streams/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("Order PREMIUM gold"), String.class);
    restTemplate.exchange(RequestEntity.post("/streams/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("Order normal cheap"), String.class);
    restTemplate.exchange(RequestEntity.post("/streams/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("Order PREMIUM platinum"), String.class);
    restTemplate.exchange(RequestEntity.post("/streams/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("Other order unclassified"), String.class);
    
    boolean received = resultConsumer.getLatch().await(15, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(resultConsumer.getPremiumMessages())
        .hasSize(2)
        .allMatch(m -> m.contains("PREMIUM"));
}
```

**Lo que valida:**
- Envía 4 mensajes: 2 PREMIUM + 2 normales.
- La topología filtra y deja pasar solo los 2 PREMIUM.
- Solo 2 llegan a `resultConsumer` → el latch espera 2 y se cuenta dos veces.
- Verificamos que la lista tiene exactamente 2 y que TODOS contienen "PREMIUM".
- Demuestra que el filtro es **selectivo y predecible**.

**Observación:** Si enviásemos los 4 mensajes esperando 4 resultados, el test expiraría porque solo 2 pasan.

---

### Test 3: `CloudStreamIT` — Spring Cloud Stream con Función Pura

**Propósito:** Verificar que las funciones Spring Cloud Stream (agnósticas a Kafka) transforman correctamente sin conocer detalles del broker.

**Flujo:**

```
HTTP POST → REST Controller → StreamBridge → topic "input-messages"
    → Spring Cloud Stream Function (processMessage)
    → topic "output-messages"
    → @KafkaListener en resultConsumer
    → CountDownLatch
```

**Transformación de la función:**
```java
Function<String, String> processMessage() {
    return message -> "[PROCESSED] " + message.toUpperCase();
}
```

#### Test 3.1: `whenSendingMessage_thenTheFunctionTransformsIt()`

```java
void whenSendingMessage_thenTheFunctionTransformsIt() throws InterruptedException {
    restTemplate.exchange(
        RequestEntity.post("/cloudstream/messages")
            .contentType(MediaType.TEXT_PLAIN)
            .body("hello world"),
        String.class
    );
    
    boolean received = resultConsumer.getLatch().await(10, TimeUnit.SECONDS);
    
    assertThat(received)
        .as("The SCS function should have processed the message")
        .isTrue();
    assertThat(resultConsumer.getProcessedMessages()).hasSize(1);
    assertThat(resultConsumer.getProcessedMessages().get(0))
        .isEqualTo("[PROCESSED] HELLO WORLD");
}
```

**Lo que valida:**
- Input: `"hello world"`
- Función: añade prefijo `[PROCESSED]` y convierte a mayúsculas.
- Output: `"[PROCESSED] HELLO WORLD"`
- El contenido es **exacto**, no solo aproximado.
- Demuestra que `StreamBridge.send()` correctamente envía al topic de entrada y que la función procesa.

---

#### Test 3.2: `whenSendingMultipleMessages_eachOneIsTransformedCorrectly()`

```java
void whenSendingMultipleMessages_eachOneIsTransformedCorrectly() throws InterruptedException {
    resultConsumer.reset(3);
    
    restTemplate.exchange(RequestEntity.post("/cloudstream/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("order one"), String.class);
    restTemplate.exchange(RequestEntity.post("/cloudstream/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("order two"), String.class);
    restTemplate.exchange(RequestEntity.post("/cloudstream/messages")
        .contentType(MediaType.TEXT_PLAIN)
        .body("order three"), String.class);
    
    boolean received = resultConsumer.getLatch().await(15, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(resultConsumer.getProcessedMessages())
        .hasSize(3)
        .allMatch(m -> m.startsWith("[PROCESSED]"));
}
```

**Lo que valida:**
- Múltiples mensajes se procesan correctamente de forma independiente.
- Orden se preserva (aunque no está garantizado en Kafka, Spring Cloud Stream lo mantiene en este caso).
- Todos tienen el prefijo esperado (verificado con `.allMatch()`).

---

#### Test 3.3: `whenSendingMessageInUppercase_prefixIsAddedAnyway()`

```java
void whenSendingMessageInUppercase_prefixIsAddedAnyway() throws InterruptedException {
    restTemplate.exchange(
        RequestEntity.post("/cloudstream/messages")
            .contentType(MediaType.TEXT_PLAIN)
            .body("ALREADY IN UPPERCASE"),
        String.class
    );
    
    boolean received = resultConsumer.getLatch().await(10, TimeUnit.SECONDS);
    
    assertThat(received).isTrue();
    assertThat(resultConsumer.getProcessedMessages().get(0))
        .isEqualTo("[PROCESSED] ALREADY IN UPPERCASE");
}
```

**Lo que valida:**
- Input ya en mayúsculas: `"YA EN MAYUSCULAS"`
- Función invoca `.toUpperCase()` sobre algo que ya está en mayúsculas → no cambia.
- Output esperado: `"[PROCESADO] YA EN MAYUSCULAS"` (prefijo se añade de todas formas).
- Demuestra que la función es **idempotente en la conversión a mayúsculas pero siempre añade el prefijo**.

**Caso de esquina:** Verifica que la lógica funciona incluso cuando la entrada está en un estado "extremo".

---

## 11. Test avanzado: Particiones, Consumer Groups y Offsets

Este test demuestra conceptos fundamentales de Kafka que son críticos en arquitecturas de alta carga.

### Contexto: ¿Por qué importan las particiones?

En Kafka, un **topic es dividido en particiones** para lograr escalabilidad horizontal:

```
Topic: "pedidos-particionados" (3 particiones)
│
├─ Partición 0: [msg@offset0, msg@offset1, msg@offset2, ...]
├─ Partición 1: [msg@offset0, msg@offset1, msg@offset2, ...]
└─ Partición 2: [msg@offset0, msg@offset1, msg@offset2, ...]
```

Cada partición es:
- **Independiente:** se replica entre brokers de forma aislada.
- **Ordenada:** los mensajes en UNA partición mantienen orden, pero NO hay orden global.
- **Procesable en paralelo:** si tienes 3 particiones, 3 consumidores pueden procesar simultáneamente.

**Distribución de mensajes:** Kafka usa la **clave del mensaje** (message key) para decidir a qué partición va:

```
hash(clave) % num_particiones = partición_destino
```

**Garantía crucial:** Mensajes con la **MISMA clave SIEMPRE van a la MISMA partición** → orden garantizado por usuario/cliente.

---

### ¿Qué es un Consumer Group?

Un **consumer group** es un equipo de consumidores que se reparten el trabajo de leer un topic:

```
Topic: "pedidos-particionados" (3 particiones)
│
│ Consumer Group: "grupo-particionado"
├─ Consumer 1 → lee Partición 0
├─ Consumer 2 → lee Partición 1
└─ Consumer 3 → lee Partición 2
```

**Características:**
- Kafka **asigna automáticamente** particiones a consumidores (rebalancing).
- Si muere Consumer 1, Kafka reasigna Partición 0 a Consumer 2.
- Si añades Consumer 4, Kafka redistribuye particiones entre los 4.
- Las instancias pueden estar en máquinas diferentes (distribuidas).

---

### ¿Qué es el Offset?

El **offset** es un número incremental que marca la **posición de lectura** dentro de una partición:

```
Partición 0:
│
┌─ Message @ offset 0
├─ Message @ offset 1
├─ Message @ offset 2  ← Consumer aquí
├─ Message @ offset 3  ← Próximo a leer
└─ Message @ offset 4
```

**Importante:**
- El offset es **relativo a cada partición** (Partición 0 tiene su propio offset 0, 1, 2...).
- Kafka **persiste el offset committed** en un topic especial (`__consumer_offsets`).
- Si el consumidor falla, al reiniciar lee desde el último offset committed.
- `auto-offset-reset: earliest` significa: si no hay offset guardado, re-procesar desde el principio.

---

### Test 4: `PartitionsIT` — Particiones, Offsets y Consumer Groups

**Configuración:**

```java
@EmbeddedKafka(
    partitions = 3,  // ← 3 particiones para "pedidos-particionados"
    topics = {"pedidos-particionados"}
)
```

El @EmbeddedKafka crea el topic con 3 particiones (0, 1, 2).

**Código del productor:**

```java
public void enviarPorUsuario(String usuarioId, String mensaje) {
    kafkaTemplate.send(TOPIC, usuarioId, payload);  // usuarioId es la CLAVE
}
```

La clave es crítica: `hash(usuarioId) % 3` determina la partición.

**Código del consumidor (con captura de metadatos):**

```java
@KafkaListener(
    topics = "pedidos-particionados",
    groupId = "grupo-particionado"
)
public void procesar(
    @Payload String payload,
    @Header(name = KafkaHeaders.RECEIVED_PARTITION) int partition,
    @Header(name = KafkaHeaders.OFFSET) long offset
) {
    mensajesRecibidos.add(new MensajeConMetadata(payload, partition, offset));
    latch.countDown();
}
```

Los headers `@Header` nos permiten acceder a **metadatos de Kafka** que el consumidor recibe automáticamente.

---

#### Test 4.1: `cuandoEnvioMensajesConClavesDiferentes_seDistribuyenEnParticiones()`

```java
producer.enviarPorUsuario("usuario-1", "pedido A");
producer.enviarPorUsuario("usuario-2", "pedido B");
producer.enviarPorUsuario("usuario-3", "pedido C");

consumer.reset(3);
boolean recibidos = consumer.getLatch().await(10, TimeUnit.SECONDS);

assertThat(recibidos).isTrue();

long particionesDistintas = consumer.getMensajesRecibidos().stream()
    .map(m -> m.partition)
    .distinct()
    .count();

assertThat(particionesDistintas).isGreaterThanOrEqualTo(1);
```

**Lo que valida:**
- Tres **claves diferentes** (usuario-1, usuario-2, usuario-3).
- Las funciones hash pueden distribuirlas en 1, 2 ó 3 particiones diferentes.
- Demuestra que **diferentes claves tienden a distribuirse entre particiones**.
- Los 3 mensajes se reciben correctamente.

**Observación:** No garantizamos exactamente 3 particiones distintas porque el hash podría mapear varias claves a la misma partición. Pero con 3 claves y 3 particiones, lo probable es que se distribuyan.

---

#### Test 4.2: `cuandoEnvioMensajesConMismaClave_vanAMismaParticion()`

```java
producer.enviarPorUsuario("usuario-persistente", "mensaje 1");
producer.enviarPorUsuario("usuario-persistente", "mensaje 2");
producer.enviarPorUsuario("usuario-persistente", "mensaje 3");

consumer.reset(3);
boolean recibidos = consumer.getLatch().await(10, TimeUnit.SECONDS);

long particionesUsadas = consumer.getMensajesRecibidos().stream()
    .map(m -> m.partition)
    .distinct()
    .count();

assertThat(particionesUsadas).isEqualTo(1)
    .as("Mensajes con misma clave SIEMPRE van a misma partición");
```

**Lo que valida:**
- **Garantía cardinal de Kafka:** Mensajes con la misma clave van SIEMPRE a la misma partición.
- Los 3 mensajes van a. ejemplo, partición 1 (no puede ser 0, 1 y 2).
- Esto garantiza que **un usuario siempre es procesado en orden secuencial** (importante para dinero, transacciones, etc.).

**Caso de uso real:** En un banco, pedidos de transferencia de dinero del "usuario-123" deben procesarse en orden: si envío 3 transferencias de -$100, -$200, -$300, el sistema debe verlas en ese orden, no en otro.

---

#### Test 4.3: `cuandoEnvioMensajesSecuenciales_elOffsetAvanza()`

```java
producer.enviarPorUsuario("usuario-monitor", "msg-1");
producer.enviarPorUsuario("usuario-monitor", "msg-2");
producer.enviarPorUsuario("usuario-monitor", "msg-3");

consumer.reset(3);
boolean recibidos = consumer.getLatch().await(10, TimeUnit.SECONDS);

var offsets = consumer.getMensajesRecibidos().stream()
    .map(m -> m.offset)
    .toList();

// Verificar que son ascendentes
for (int i = 1; i < offsets.size(); i++) {
    assertThat(offsets.get(i)).isGreaterThan(offsets.get(i - 1))
        .as("El offset debe avanzar con cada mensaje");
}
```

**Lo que valida:**
- Los offsets son ascendentes: por ejemplo [0, 1, 2] ó [5, 6, 7].
- Cada nuevo mensaje recibe un offset mayor.
- El offset es el **marcador de posición** para recuperación ante fallos.

**Importancia:** Si el consumidor se cae en offset 2, al reiniciar lee desde offset 3 (no refresca offsets 0-2).

---

#### Test 4.4: `cuandoEnvioViaRest_seCapturanParticionYOffset()`

```java
restTemplate.postForEntity(
    "/partitions/enviar?usuarioId=usuario-rest&mensaje=test",
    null,
    String.class
);

consumer.reset(1);
boolean recibido = consumer.getLatch().await(10, TimeUnit.SECONDS);

var mensaje = consumer.getMensajesRecibidos().get(0);
assertThat(mensaje.partition).isBetween(0, 2)
    .as("La partición debe estar entre 0 y 2");
assertThat(mensaje.offset).isGreaterThanOrEqualTo(0)
    .as("El offset es relativo a la partición");
```

**Lo que valida:**
- El flujo completo: REST → producer → Kafka → consumer.
- La partición está en rango válido [0, 2] para un topic con 3 particiones.
- El offset es válido (mayor o igual a 0).

---

## Resumen: Conceptos Clave de Particiones

| Concepto | Función |
|----------|---------|
| **Partición** | División del topic. Cada partición es un log ordenado inmutable. Clave para paralelismo. |
| **Clave (Key)** | Determina a qué partición va el mensaje. `hash(key) % num_partitions = partition_id`. |
| **Offset** | Posición secuencial dentro de UNA partición. Relativo a cada partición. |
| **Consumer Group** | Equipo de consumidores que se reparten las particiones. Kafka rebalancean automáticamente. |
| **Garantía de orden** | Orden GARANTIZADO solo dentro de una partición (misma clave). No hay orden global. |
| **Escalabilidad** | N particiones = hasta N consumidores paralelos. Mayor throughput. |

---

## Patrones de diseño con Particiones

### Patrón 1: Particionado por Usuario (ejemplo del test)

```
Clave: usuario-id
Beneficio: Todos los pedidos de un usuario van a la misma partición → orden
Riesgo: Si un usuario domina el tráfico, esa partición puede saturarse (hot partition)
```

### Patrón 2: Particionado por Geografía

```
Clave: país (ES, MX, AR)
Beneficio: Datos de una región localizados en la misma partición
Caso de uso: Análisis regional, compliance de datos
```

### Patrón 3: Round-robin (Sin clave)

```
Clave: null
Comportamiento: Kafka distribuye round-robin entre particiones
Beneficio: Balance de carga perfecto
Riesgo: CERO garantía de orden global
```

### Patrón 4: Hash de múltiples campos

```
Clave: `usuarioId + "_" + deviceId`
Beneficio: Particiona por usuario-dispositivo
Caso de uso: Análisis de sessiones por device
```

---

## Monitoreo de offsets en producción

Con el ejemplo anterior, vimos cómo capturar offsets en el consumidor. En producción, usarías herramientas:

```bash
# Ver offsets de un consumer group
kafka-consumer-groups.sh \
  --bootstrap-server localhost:9092 \
  --group grupo-particionado \
  --describe

# Output ejemplo:
# TOPIC         PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG
# pedidos-part  0          100             105             5
# pedidos-part  1          50              50              0
# pedidos-part  2          75              80              5
```

**Lectura:**
- Partición 0: offset actual 100, hay 5 mensajes sin procesar (lag).
- Partición 1: offset actual 50, sin lag (al día).
- Partición 2: offset actual 75, 5 mensajes sin procesar.

Si el LAG es muy alto en todas las particiones → **problema de rendimiento**, necesitas escalar consumidores.

---

## 12. Dead Letter Queue (DLQ), Reintentos y Persistencia en Base de Datos

Este ejemplo demuestra cómo manejar **gracefully** los mensajes que fallan permanentemente mediante:
1. **Reintentos automáticos** con backoff exponencial
2. **Dead Letter Topic (DLT)** para mensajes irrecuperables
3. **Persistencia en BD H2** para auditoría, alertas y procesamiento manual
4. **Procesos de consulta** que loguean detalles de errores

### Problema que resuelve

En producción, ocurren fallos:
- Servicios externos caídos temporalmente
- Datos malformados o inconsistentes
- Límites de rate-limiting

Sin DLQ:
- ❌ Los mensajes se pierden o se queda el sistema bloqueado
- ❌ No hay auditoría de qué salió mal
- ❌ Imposible procesamiento manual o recovery

Con DLQ + Reintentos + BD:
- ✅ Reintentos automáticos para fallos transitorios
- ✅ Envío a DLT cuando es irrecuperable
- ✅ Persistencia para análisis y procesamiento manual
- ✅ Capacidad de replay o corrección

---

### Arquitectura del flujo

```
                    ┌─────────────────────
                    │ Orden VÁLIDA
                    ▼
Topic: "ordenes-dlq" → @KafkaListener (DLQConsumer)
                    │
                    ├─ Intento 1: OK → ✓ Procesa y termina
                    │
                    └─ Intento 1: FALLA (tipo=ERROR)
                       ├─ Reintento 1 (espera 2s) → FALLA
                       ├─ Reintento 2 (espera 2s) → FALLA
                       ├─ Reintento 3 (espera 2s) → FALLA
                       │
                       ▼
                    DLT (generado automáticamente)
                       │
                       ▼
                    @DltHandler
                       │
                       ├─ Loguea error detalladamente
                       ├─ Guarda en BD H2
                       │
                       ▼
                    ErrorMessage (tabla: error_messages)
                       │
                       ▼
                    ErrorProcessingService
                       │
                       ├─ Consulta BD
                       ├─ Loguea detalles
                       └─ Puede filtrar por topic, reintentos, etc.
```

---

### Configuración de `@RetryableTopic`

```java
@RetryableTopic(
    maxAttempts = 4,                           // 1 intento inicial + 3 reintentos
    backoff = @Backoff(delay = 2000),          // 2 segundos entre reintentos
    dltStrategy = DltStrategy.FAIL_ON_ERROR,   // Enviar a DLT en fallo persistente
    include = Exception.class                  // Reintentar en cualquier Exception
)
@KafkaListener(topics = "ordenes-dlq", groupId = "grupo-ordenes-dlq")
public void procesarOrden(@Payload String payload) throws Exception {
    // Lógica de procesamiento
    // Si lanza excepción → reintentos automáticos
}
```

**Parámetros:**
- `maxAttempts=4`: 1 inicial + 3 reintentos = 4 intentos totales
- `backoff`: espera 2 segundos entre intentos (configurable con initialDelay, multiplier, etc.)
- `dltStrategy`: qué hacer cuando falla todo (FAIL_ON_ERROR crea DLT automáticamente)
- `include`: qué excepciones disparan reintentos (aquí, todas)

---

### Manejo en `@DltHandler`

```java
@DltHandler
public void handleDltFailure(
    @Payload String payload,
    @Header(name = KafkaHeaders.RECEIVED_TOPIC) String topic,
    @Header(name = KafkaHeaders.OFFSET) long offset,
    @Header(name = "kafka_exception-message") String exceptionMessage
) {
    // Se invoca automáticamente cuando un mensaje llega al DLT
    // Acceso a headers: topic, partition, offset, exception message, etc.
    
    // Guardar en BD
    ErrorMessage error = ErrorMessage.builder()
        .messageContent(payload)
        .topic(topic)
        .offset(offset)
        .lastErrorMessage(exceptionMessage)
        .retryCount(4)
        .build();
    errorRepository.save(error);
}
```

**Headers disponibles:**
- `KafkaHeaders.RECEIVED_TOPIC`: topic original
- `KafkaHeaders.RECEIVED_PARTITION`: partición
- `KafkaHeaders.OFFSET`: offset
- `KafkaHeaders.RECEIVED_KEY`: clave del mensaje
- `kafka_exception-message`: exception message del último error

---

### Test 5: `DLQErrorHandlingIT` — Reintentos y DLQ

**Configuración:**

```java
@EmbeddedKafka(
    partitions = 1,
    topics = {"ordenes-dlq"}  // Kafka crea el DLT automáticamente
)
```

Spring Kafka crea automáticamente el topic DLT con nombre: `ordenes-dlq-dlt`.

---

#### Test 5.1: `cuandoEnvioOrdenValida_seProces aCorrectamenteSinErrores()`

```java
producer.enviarOrdenValida("ORD-001", "Laptop HP");

boolean procesada = consumer.getSuccessLatch().await(10, TimeUnit.SECONDS);

assertThat(procesada).isTrue();
assertThat(errorRepository.count()).isZero();
```

**Lo que valida:**
- Orden sin errores se procesa en el intento 1.
- No llega a reintentos ni a DLT.
- BD está vacía (sin errores).

---

#### Test 5.2: `cuandoEnvioOrdenConError_seReintenteYLuegoVayaAlDLQ()`

```java
consumer.resetLatches(0, 1);  // Esperamos 1 en DLT
producer.enviarOrdenConError("ORD-ERROR-001", "iPad");

boolean enDLT = consumer.getDltLatch().await(30, TimeUnit.SECONDS);

assertThat(enDLT).isTrue();
assertThat(errorRepository.count()).isEqualTo(1);

ErrorMessage error = errorRepository.findAll().get(0);
assertThat(error.getRetryCount()).isEqualTo(4);  // 1 + 3 reintentos
```

**Lo que valida:**
- Orden con `tipo=ERROR` falla en intento 1.
- Spring Kafka reintenta automáticamente 3 veces (2 segundos de espera entre intentos).
- Después de 4 intentos totales, va al DLT.
- El handler DLT captura el mensaje y lo guarda en BD.
- El repositorio tiene exactamente 1 error.
- El campo `retryCount` es 4 (1 inicial + 3).

**Timing:** 1 segundo inicio + (3 × 2 segundos reintentos) + 1 segundo procesamiento ≈ 8 segundos.

---

#### Test 5.3: `cuandoEnvioMultiplesOrdenesConError_todasVanAlDLQYsePersisten()`

```java
consumer.resetLatches(0, 3);

producer.enviarOrdenConError("ORD-ERR-1", "iPhone");
producer.enviarOrdenConError("ORD-ERR-2", "Galaxy");
producer.enviarOrdenConError("ORD-ERR-3", "Pixel");

boolean todasEnDLT = consumer.getDltLatch().await(40, TimeUnit.SECONDS);

assertThat(todasEnDLT).isTrue();
assertThat(errorRepository.count()).isEqualTo(3);
```

**Lo que valida:**
- Múltiples mensajes fallidos se manejan de forma independiente.
- Cada uno hace reintentos y va a DLT.
- La BD almacena 3 filas (una por error).

---

#### Test 5.4: `cuandoConsultoErroresPorTopic_devuelveLogulosDeLosErrores()`

```java
producer.enviarOrdenConError("ORD-ERR-X", "Contenido X");
producer.enviarOrdenConError("ORD-ERR-Y", "Contenido Y");

// Consultamos por topic (loguea detalles)
errorService.processAndLogErrorsByTopic("ordenes-dlq");

// Verificamos que se guardaron
long errorCount = errorRepository.count();
assertThat(errorCount).isEqualTo(2);
```

**Lo que valida:**
- El servicio `ErrorProcessingService` puede consultar la BD.
- Loguea detalles de cada error en formato legible.
- El repositorio puede filtrar por topic.

---

#### Test 5.5: `cuandeMezcloOrdenesValidasYConError_seProceseCorrectamente()`

```java
consumer.resetLatches(2, 1);  // 2 éxitos, 1 error en DLT

producer.enviarOrdenValida("ORD-VALIDA-1", "Contenido1");
producer.enviarOrdenConError("ORD-ERROR-X", "ContenidoX");
producer.enviarOrdenValida("ORD-VALIDA-2", "Contenido2");

boolean exitosOk = consumer.getSuccessLatch().await(20, TimeUnit.SECONDS);
boolean dltOk = consumer.getDltLatch().await(40, TimeUnit.SECONDS);

assertThat(exitosOk).isTrue();
assertThat(dltOk).isTrue();
assertThat(errorRepository.count()).isEqualTo(1);  // Solo la con error
```

**Lo que valida:**
- El sistema procesa órdenes válidas y fallidas simultáneamente.
- Orden válida 1 → OK inmediatamente
- Orden error → reintentos + DLT (toma más tiempo)
- Orden válida 2 → OK inmediatamente
- BD solo tiene 1 error (las órdenes válidas no generan registros en BD).

---

### Flujo de logs esperados

```
INFO: Enviando orden VÁLIDA: ORD-001 → ...
DEBUG: Procesando orden - Partición: 0, Offset: 0, Payload: ...
INFO: ✓ Orden ORD-001 procesada correctamente

INFO: Enviando orden CON ERROR: ORD-ERROR-001 → ...
DEBUG: Procesando orden - Partición: 0, Offset: 1, Payload: ...
WARN: Orden ORD-ERROR-001 tiene tipo ERROR - simulando fallo
ERROR: ✗ Error procesando orden en intento: ...

DEBUG: [Intento 2] Procesando orden - Partición: 0, Offset: X, Payload: ...
ERROR: ✗ Error procesando orden en intento: ...

DEBUG: [Intento 3] Procesando orden - Partición: 0, Offset: Y, Payload: ...
ERROR: ✗ Error procesando orden en intento: ...

DEBUG: [Intento 4] Procesando orden - Partición: 0, Offset: Z, Payload: ...
ERROR: ✗ Error procesando orden en intento: ...

ERROR: ═════════════════════════════════════════════════════════════
ERROR: 📛 MENSAJE ENVIADO A DLT (Dead Letter Topic)
ERROR: ═════════════════════════════════════════════════════════════
ERROR: Topic Original: ordenes-dlq | Partición: 0 | Offset: X | Clave: ORD-ERROR-001
ERROR: Payload: {"orderId": "ORD-ERROR-001", "tipo": "ERROR", ...}
ERROR: Error Final: Orden inválida: tipo ERROR
ERROR: ═════════════════════════════════════════════════════════════
INFO: ✓ Error guardado en BD con ID: 1
```

---

### Consulta y reporte de errores

El servicio `ErrorProcessingService` proporciona métodos para consultar la BD:

```java
// Consultar todos
errorService.processAndLogAllErrors();

// Filtrar por topic
errorService.processAndLogErrorsByTopic("ordenes-dlq");

// Filtrar por # de reintentos
errorService.processAndLogErrorsByRetryCount(3);

// Borrar errores procesados
errorService.clearAllErrors();
```

---

### Configuración en `application.yaml`

```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: create-drop  # Recrear tablas en cada inicio

  datasource:
    url: jdbc:h2:mem:kafka-tutorial-db
    driver-class-name: org.h2.Driver

  h2:
    console:
      enabled: true  # Accesible en http://localhost:8080/h2-console
```

- **H2 en memoria:** La BD se crea al iniciar y se destruye al parar (perfecta para tests).
- **ddl-auto=create-drop:** Hibernate crea automáticamente las tablas basándose en las entidades JPA.
- **H2 Console:** Interfaz web para inspeccionar la BD (para debugging).

---

### Resumen: Estrategia de DLQ

| Aspecto | Implementación |
|--------|-----------------|
| **Reintentos** | `@RetryableTopic(maxAttempts=4, backoff=@Backoff(delay=2000))` |
| **DLT** | Creado automáticamente por Spring Kafka, nombrado `{topic}-dlt` |
| **Manejo DLT** | `@DltHandler` guarda en BD H2 |
| **Auditoría** | Entidad `ErrorMessage` con todos los metadata del mensaje |
| **Consultas** | `ErrorProcessingService` con filtros por topic, reintentos, etc. |
| **BD** | H2 en memoria, autocreada con `ddl-auto=create-drop` |
| **Recuperación** | Errores disponibles para procesamiento manual o corrección |

---

### Ventajas de este enfoque

✅ **Resiliencia:** Reintentos automáticos para fallos transitorios  
✅ **Auditoría completa:** Todos los detalles del error guardados  
✅ **No hay datos perdidos:** Mensajes persistidos para recovery  
✅ **Observable:** Logs detallados y consultas en BD  
✅ **Escalable:** Puede procesar miles de errores sin impacto  
✅ **Simple de mantener:** Código declarativo (@RetryableTopic + @DltHandler)
