'use client';

import { useTranslations } from 'next-intl';
import { useParams } from 'next/navigation';
import Link from 'next/dist/client/link';

export function BlogPageClient() {
  const params = useParams();
  const locale = params.locale as string;
  const t = useTranslations('blog');
  
  const products = [
  {
    id: 1,
    name: t(`entry.scalability.name`),
    href: 'md',
    price: '$13',
    description: t(`entry.scalability.detail`),
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Person using a pen to cross a task off a productivity paper card.',
  },
  {
    id: 2,
    name: t(`entry.downtime.name`),
    href: 'md-url',
    price: '$64',
    description: t(`entry.downtime.detail`),
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Paper card sitting upright in walnut card holder on desk.',
  },
  {
    id: 3,
    name: t(`entry.performance.name`),
    href: 'md',
    price: '$32',
    description: t(`entry.performance.detail`),
    imageSrc: '/blog/entry1.png',
    imageAlt: 'Textured gray felt pouch for paper cards with snap button flap and elastic pen holder loop.',
  },
  {
    id: 4,
    name: t(`entry.legacy.name`),
    href: 'md-url',
    price: '$39',
    description: t(`entry.legacy.detail`),
    imageSrc: '/blog/entry5.png',
    imageAlt: 'Stack of 3 small drab green cardboard paper card refill boxes with white text.',
  },
  {
    id: 5,
    name: t(`entry.scalability.name`),
    href: 'md',
    price: '$35',
    description: t(`entry.scalability.detail`),
    imageSrc: '/blog/entry5.png',
    imageAlt: 'Hand holding black machined steel mechanical pencil with brass tip and top.',
  },
  {
    id: 6,
    name: t(`entry.scalability.name`),
    href: 'md-url',
    price: '$50',
    description: t(`entry.scalability.detail`),
    imageSrc: '/blog/entry6.png',
    imageAlt: 'Brass scissors with geometric design, black steel finger holes, and included upright brass stand.',
  },
]

  const posts = [
  {
    id: 1,
    title: t(`entry.scalability.name`),
    href: 'md',
    description:
      t(`entry.scalability.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 16, 2026',
    datetime: '2026-03-16',
    category: { title: 'Java', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 2,
    title: t(`entry.downtime.name`),
    href: 'md-url',
    description: t(`entry.downtime.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 10, 2026',
    datetime: '2026-03-10',
    category: { title: 'Architecture', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 3,
    title: t(`entry.performance.name`),
    href: 'md',
    description:
      t(`entry.performance.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Feb 12, 2026', 
    datetime: '2026-02-12',
    category: { title: 'Github Actions', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 4,
    title: t(`entry.legacy.name`),
    href: '#',
    description:
      t(`entry.legacy.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Feb 12, 2026',
    datetime: '2026-02-12',
    category: { title: 'Devops', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 5,
    title: t(`entry.scalability.name`),
    href: 'md',
    description:
      t(`entry.scalability.detail`),
    imageUrl:
      '/blog/entry1.png',
    date: 'Mar 16, 2026',
    datetime: '2026-03-16',
    category: { title: 'Java', href: 'md' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md',
      imageUrl:
        '/blog/user.png',
    },
  },
  {
    id: 6,
    title: t(`entry.downtime.name`),
    href: 'md-url',
    description: t(`entry.downtime.detail`),
    imageUrl:
      '/blog/entry6.png',
    date: 'Mar 10, 2026',
    datetime: '2026-03-10',
    category: { title: 'Architecture', href: 'md-url' },
    author: {
      name: 'Raul Villalba',
      role: 'Tech Lead',
      href: 'md-url',
      imageUrl:
        '/blog/user.png',
    },
  },
]
  
  return (

    <div className="bg-white">
      
       <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center lg:max-w-none mb-8 pt-16">
          <h2 className="text-4xl font-semibold tracking-tight text-balance text-gray-900 sm:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-2 text-lg/8 text-gray-600">{t('description')}</p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="flex flex-col items-start justify-between">
              <div className="relative w-full">
                <a key={post.id} href={post.href} className="group">
                  <img
                    alt=""
                    src={post.imageUrl}
                    className="aspect-video w-full rounded-2xl bg-gray-100 object-cover sm:aspect-2/1 lg:aspect-3/2"
                  />
                </a>
                <div className="absolute inset-0 rounded-2xl inset-ring inset-ring-gray-900/10" />
              </div>
              <div className="flex max-w-xl grow flex-col justify-between">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time dateTime={post.datetime} className="text-gray-500">
                    {post.date}
                  </time>
                  <a
                    href={post.category.href}
                    className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                  >
                    {post.category.title}
                  </a>
                </div>
                <div className="group relative grow">
                  <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                    <a href={post.href}>
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm/6 text-gray-600">{post.description}</p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                  <img alt="" src={post.author.imageUrl} className="size-10 rounded-full bg-gray-100" />
                  <div className="text-sm/6">
                    <p className="font-semibold text-gray-900">
                      <a href={post.author.href}>
                        <span className="absolute inset-0" />
                        {post.author.name}
                      </a>
                    </p>
                    <p className="text-gray-600">{post.author.role}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">

        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
          {products.map((product) => (
            <a key={product.id} href={product.href} className="group">
              <img
                alt={product.imageAlt}
                src={product.imageSrc}
                className="aspect-square w-full overflow-hidden rounded-lg object-cover group-hover:opacity-75"
              />
              <div className="mt-4 flex items-center justify-between text-base font-medium text-gray-900">
                <h3>{product.name}</h3>
              </div>
              <p className="mt-1 text-sm text-gray-500 italic">{product.description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
