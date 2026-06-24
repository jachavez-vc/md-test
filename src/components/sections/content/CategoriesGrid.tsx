interface CategoryItem {
  name: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
  description: string;
}

interface CategoriesGridProps {
  title: string;
  description: string;
  items: CategoryItem[];
}

export default function CategoriesGrid({ title, description, items }: CategoriesGridProps) {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
      <p className="mt-4 text-base text-gray-500">{description}</p>

      <div className="mt-10 space-y-12 lg:grid lg:grid-cols-3 lg:space-y-0 lg:gap-x-8">
        {items.map((item) => (
          <a key={item.name} href={item.href} className="group block">
            <img
              alt={item.imageAlt}
              src={item.imageSrc}
              className="aspect-3/2 w-full rounded-lg object-cover group-hover:opacity-75 lg:aspect-5/6"
            />
            <h3 className="mt-4 text-base font-semibold text-gray-900">{item.name}</h3>
            <p className="mt-2 text-sm text-gray-500">{item.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
