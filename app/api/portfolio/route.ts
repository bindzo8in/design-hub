import { NextResponse } from "next/server";
import { getPortfolioProjectsPage } from "@/lib/portfolio-query";

const MAX_OFFSET = 1_000_000;

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const seed = searchParams.get("seed");
  const rawOffset = searchParams.get("offset") ?? "0";
  const categoryId = searchParams.get("categoryId") || undefined;
  const search = searchParams.get("search") ?? "";
  const offset = Number(rawOffset);
  const isValidSeed =
    seed !== null &&
    /^[\da-f]{8}-[\da-f]{4}-[1-8][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(
      seed,
    );

  if (
    !isValidSeed ||
    !/^\d+$/.test(rawOffset) ||
    !Number.isSafeInteger(offset) ||
    offset > MAX_OFFSET ||
    search.length > 120
  ) {
    return NextResponse.json(
      { message: "Invalid portfolio page request" },
      { status: 400 },
    );
  }

  try {
    const page = await getPortfolioProjectsPage({
      categoryId,
      offset,
      search,
      seed,
    });

    return NextResponse.json(page);
  } catch (error) {
    console.error("Failed to retrieve portfolio projects:", error);
    return NextResponse.json(
      { message: "Failed to retrieve portfolio projects" },
      { status: 500 },
    );
  }
}
