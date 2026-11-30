import React from "react";
import type { Metadata } from "next";
import type { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { PublicBlogClient } from "@/features/blog/components/public-blog-client";
import { StructuredData } from "@/components/seo/structured-data";
import { buildAbsoluteUrl } from "@/lib/seo/config";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildBlogSchema } from "@/lib/seo/schema";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const POSTS_PER_PAGE = 9;
const BLOG_DESCRIPTION =
  "Ideas and practical guidance on design, branding, websites, and digital marketing.";
const BLOG_KEYWORDS = ["design", "branding", "web design", "digital marketing"];

function parsePageNumber(value: string | string[] | undefined) {
  if (value === undefined) {
    return { page: 1, isValid: true };
  }

  if (typeof value !== "string") {
    return { page: 1, isValid: false };
  }

  const parsedPage = Number(value);
  const isValid =
    Number.isSafeInteger(parsedPage) &&
    parsedPage > 0 &&
    Number.isSafeInteger((parsedPage - 1) * POSTS_PER_PAGE);

  return {
    page: isValid ? parsedPage : 1,
    isValid,
  };
}

type BlogPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;
  const { page, isValid } = parsePageNumber(params.page);
  const hasCategory =
    params.category !== undefined &&
    (typeof params.category !== "string" || params.category !== "All");
  const hasSearch =
    params.search !== undefined &&
    (typeof params.search !== "string" || params.search.trim().length > 0);
  const noIndex = !isValid || hasCategory || hasSearch;

  return buildMetadata({
    title: page > 1 && !noIndex ? `Blog - Page ${page}` : "Blog",
    description: BLOG_DESCRIPTION,
    path: !noIndex && page > 1 ? `/blog?page=${page}` : "/blog",
    keywords: BLOG_KEYWORDS,
    noIndex,
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const { page } = parsePageNumber(params.page);
  const limit = POSTS_PER_PAGE;
  const categoryFilter = typeof params.category === "string" && params.category !== "All" ? params.category : undefined;
  const search = typeof params.search === "string" ? params.search : undefined;

  const skip = (page - 1) * limit;

  const whereCondition: Prisma.BlogPostWhereInput = {
    status: "PUBLISHED",
  };

  if (categoryFilter) {
    whereCondition.category = {
      name: categoryFilter,
    };
  }

  if (search) {
    whereCondition.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { excerpt: { contains: search, mode: "insensitive" } },
    ];
  }

  const [posts, totalPosts, categories] = await Promise.all([
    prisma.blogPost.findMany({
      where: whereCondition,
      orderBy: { publishedAt: "desc" },
      include: {
        category: true,
        author: true,
      },
      skip,
      take: limit,
    }),
    prisma.blogPost.count({ where: whereCondition }),
    prisma.blogCategory.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  const totalPages = Math.ceil(totalPosts / limit);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: buildAbsoluteUrl("/") },
    { name: "Blog", url: buildAbsoluteUrl("/blog") },
  ]);

  const blogSchema = buildBlogSchema(
    buildAbsoluteUrl("/blog"),
    BLOG_DESCRIPTION
  );

  return (
    <main className="flex-1 w-full pt-32 pb-16 sm:pb-24 bg-background text-foreground">
      <StructuredData id="blog-breadcrumb-schema" schema={breadcrumbSchema} />
      <StructuredData id="blog-schema" schema={blogSchema} />
      
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-12 md:mb-16">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6">
            Insights &amp; <span className="text-[#DF1B25]">Ideas</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Thoughts, technical deep-dives, and perspectives on building the modern web.
          </p>
        </div>

        <PublicBlogClient 
          initialPosts={posts} 
          categories={categories} 
          currentPage={page} 
          totalPages={totalPages} 
          activeCategory={categoryFilter || "All"}
          searchQuery={search || ""}
        />
      </div>
    </main>
  );
}
