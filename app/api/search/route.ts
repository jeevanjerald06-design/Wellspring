import { NextRequest, NextResponse } from "next/server";
import { searchBible } from "@/lib/bible-service";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") || "";
    const testament = (searchParams.get("testament") || "ALL") as "ALL" | "OT" | "NT";
    const bookId = searchParams.get("book") || "ALL";

    if (!q.trim()) {
      return NextResponse.json({ results: [], totalMatches: 0 });
    }

    const result = await searchBible(q, {
      testament: testament !== "ALL" ? testament : undefined,
      bookId: bookId !== "ALL" ? bookId : undefined,
      limit: 50,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { results: [], totalMatches: 0, error: "Internal search error" },
      { status: 500 }
    );
  }
}
