import CustomSwiper from "@/components/sections/carousel/CustomSwiper";

const products = [
  {
    id: 1,
    title: "Producto 1",
    image: "/images/product1.jpg",
  },
  {
    id: 2,
    title: "Producto 2",
    image: "/images/product2.jpg",
  },
  {
    id: 3,
    title: "Producto 3",
    image: "/images/product3.jpg",
  },
];

export default function SwiperPage() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <CustomSwiper
        items={products}
        slidesPerView={3}
        renderItem={(product) => (
          <div className="rounded-lg border p-4 shadow">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-48 object-cover rounded"
            />
            <h3 className="mt-3 text-lg font-semibold">
              {product.title}
            </h3>
          </div>
        )}
      />
    </div>
  );
}