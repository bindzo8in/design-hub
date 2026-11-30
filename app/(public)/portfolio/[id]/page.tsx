import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";

import ProjectDetail from "@/components/portfolio/project-detail";
import { buildMetadata } from "@/lib/seo/metadata";

interface PortfolioDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

const getProject = cache(async (id: string) =>
  prisma.project.findUnique({
    where: { id },
    select: {
      title: true,
      description: true,
      thumbnail: true,
      projectImages: {
        orderBy: { url: "asc" },
        select: {
          id: true,
          url: true,
          publicId: true,
        },
      },
    },
  }),
);

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: true },
    };
  }

  const description = project.description?.trim();

  return buildMetadata({
    title: project.title,
    description:
      description || `Project gallery for ${project.title} by Design Hub.`,
    path: `/portfolio/${id}`,
    image: project.thumbnail || project.projectImages[0]?.url,
    noIndex: true,
  });
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetail
      title={project.title}
      description={project.description}
      images={project.projectImages}
    />
  );
}