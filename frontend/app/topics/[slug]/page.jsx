import { notFound } from 'next/navigation';
import Link from 'next/link';
import TopicView from '@/components/TopicView';
import { getTopic } from '@/services/api';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try { const t = await getTopic(slug); return { title: `${t.title} — FizikaLab`, description: t.shortDescription }; } catch { return {}; }
}

export default async function TopicPage({ params }) {
  const { slug } = await params;
  let topic;
  try { topic = await getTopic(slug); }
  catch (e) {
    if (e.status === 404) notFound();
    return <p className="panel mt-8">Server bilan bog'lanib bo'lmadi. Backend ishga tushganini tekshiring. <Link className="underline" href="/">Bosh sahifa</Link></p>;
  }
  return <TopicView topic={topic} />;
}
