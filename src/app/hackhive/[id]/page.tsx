import { notFound } from 'next/navigation';
import { caveat } from '@/fonts';
import ProjectDetailView from '@/components/hackhive/ProjectDetailView';
import { getProjectById, hackhiveProjects } from '@/data/hackhive';

type PageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return hackhiveProjects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function HackHiveProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) notFound();

  return (
    <ProjectDetailView
      project={project}
      handwrittenClass={caveat.className}
    />
  );
}
