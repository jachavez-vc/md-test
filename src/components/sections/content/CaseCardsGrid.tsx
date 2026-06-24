interface CaseCard {
  image: string;
  label: string;
  title: string;
  buttonText: string;
  buttonHref: string;
  titleColor?: string;
}

interface CaseCardsGridProps {
  cards: CaseCard[];
}

export function CaseCardsGrid({ cards }: CaseCardsGridProps) {
  return (
    <div className="grid min-h-full grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
      {cards.map((card, index) => (
        <div key={index} className="relative flex">
          <img
            alt={card.title}
            src={card.image}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="relative flex w-full flex-col items-start justify-end bg-black/40 p-8 sm:p-12">
            <h2 className="text-lg font-medium text-white/75">{card.label}</h2>
            <p className={`mt-1 text-2xl font-medium ${card.titleColor || 'text-white'}`}>
              {card.title}
            </p>
            <a
              href={card.buttonHref}
              className="mt-4 rounded-md bg-vc-magenta-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-vc-magenta-deep"
            >
              {card.buttonText}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
