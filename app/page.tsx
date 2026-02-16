import { getArtifacts } from '@/lib/notion';
import Hero from '@/components/Hero';
import Philosophy from '@/components/Philosophy';
import ArtifactGrid from '@/components/ArtifactGrid';
import ArtifactSection from '@/components/ArtifactSection';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata = {
  title: 'AI PM Portfolio',
  description: 'AI-Native Product Systems Design',
};

export default async function Page() {
  const artifacts = await getArtifacts();

  return (
    <main className="min-h-screen">
      <Hero />
      <Philosophy />
      <ArtifactGrid artifacts={artifacts} />
      
      {/* Artifact Detail Sections */}
      {artifacts.map((artifact) => (
        <ArtifactSection key={artifact.id} artifact={artifact} />
      ))}
      
      <Footer />
    </main>
  );
}
