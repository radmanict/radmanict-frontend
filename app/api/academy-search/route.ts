import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("q") || "").trim();
  if (query.length < 2) {
    return NextResponse.json({ data: [] });
  }

  const apiBase = (process.env.RADMAN_API_URL || process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");

  try {
    const upstream = await fetch(`${apiBase}/api/v1/search?q=${encodeURIComponent(query)}`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    const body = await upstream.json().catch(() => ({ data: [] }));
    return NextResponse.json(body, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { message: "ارتباط با سرویس جستجوی آکادمی برقرار نشد. آدرس بک‌اند و وضعیت Elasticsearch را بررسی کنید.", data: [] },
      { status: 503 },
    );
  }
}
