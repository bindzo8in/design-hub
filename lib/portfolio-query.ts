import { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export const PORTFOLIO_PAGE_SIZE = 12;

interface PortfolioPageOptions {
  categoryId?: string;
  offset: number;
  search?: string;
  seed: string;
}

export async function getPortfolioProjectsPage({
  categoryId,
  offset,
  search,
  seed,
}: PortfolioPageOptions) {
  const conditions: Prisma.Sql[] = [];

  if (categoryId) {
    conditions.push(Prisma.sql`p.category_id = ${categoryId}`);
  }

  const searchTerm = search?.trim();
  if (searchTerm) {
    const pattern = `%${searchTerm.replace(/[!%_]/g, "!$&")}%`;
    conditions.push(Prisma.sql`(
      p.title ILIKE ${pattern} ESCAPE '!'
      OR COALESCE(p.description, '') ILIKE ${pattern} ESCAPE '!'
      OR COALESCE(p.client_name, '') ILIKE ${pattern} ESCAPE '!'
      OR COALESCE(c.name, '') ILIKE ${pattern} ESCAPE '!'
    )`);
  }

  const whereClause = conditions.length
    ? Prisma.sql`WHERE ${Prisma.join(conditions, " AND ")}`
    : Prisma.empty;

  // Hashing by the visit seed keeps the randomized order stable across pages.
  const rows = await prisma.$queryRaw<Array<{ id: string }>>(Prisma.sql`
    SELECT p.id
    FROM projects AS p
    LEFT JOIN clients AS c ON c.id = p.client_id
    ${whereClause}
    ORDER BY md5(p.id || ${seed}), p.id
    LIMIT ${PORTFOLIO_PAGE_SIZE + 1}
    OFFSET ${offset}
  `);

  const pageIds = rows
    .slice(0, PORTFOLIO_PAGE_SIZE)
    .map((row) => row.id);

  if (pageIds.length === 0) {
    return { projects: [], hasMore: false };
  }

  const projects = await prisma.project.findMany({
    where: { id: { in: pageIds } },
    include: {
      category: true,
      client: true,
    },
  });
  const projectsById = new Map(projects.map((project) => [project.id, project]));

  return {
    projects: pageIds.flatMap((id) => {
      const project = projectsById.get(id);
      return project ? [project] : [];
    }),
    hasMore: rows.length > PORTFOLIO_PAGE_SIZE,
  };
}
