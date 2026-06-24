import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function IdeasPage() {
  const t = useTranslations();

  const ideas = [
    { id: 'idea1', title: 'Idea 1', description: 'Descripción de la idea 1' },
    { id: 'idea2', title: 'Idea 2', description: 'Descripción de la idea 2' },
    { id: 'idea3', title: 'Idea 3', description: 'Descripción de la idea 3' },
  ];

  return (
    <div>
      <h1>Ideas</h1>
      <ul>
        {ideas.map((idea) => (
          <li key={idea.id}>
            <Link href={`/ideas/${idea.id}`}>
              <strong>{idea.title}</strong>
              <p>{idea.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
