import Link from 'next/link';

interface IdeaDetailProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function IdeaDetailPage({ params }: IdeaDetailProps) {
  const { id, locale } = await params;

  // Aquí puedes traer datos de una API o BD según el id
  const ideasData: Record<string, { title: string; content: string }> = {
    idea1: { title: 'Idea 1', content: 'Contenido detallado de la idea 1' },
    idea2: { title: 'Idea 2', content: 'Contenido detallado de la idea 2' },
    idea3: { title: 'Idea 3', content: 'Contenido detallado de la idea 3' },
  };

  const idea = ideasData[id];

  if (!idea) {
    return (
      <div>
        <h1>Idea no encontrada</h1>
        <Link href="/ideas">Volver a Ideas</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{idea.title}</h1>
      <p>{idea.content}</p>
      <Link href="/ideas">← Volver a Ideas</Link>
    </div>
  );
}
