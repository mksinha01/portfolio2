import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const REDIS_KEY = "mks_portfolio_visitors";
const COUNT_API_KEY = process.env.VISITOR_COUNTER_KEY ?? "manojsinha-cv-portfolio-visitors";
const ABACUS_NAMESPACE = process.env.VISITOR_COUNTER_NAMESPACE ?? "manojsinha.cv";
const ABACUS_KEY = "portfolio-visitors";
const FALLBACK_FILE = path.join(process.cwd(), ".visitor-count.json");

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
  Expires: "0",
};

// Emergency fallback only if both Redis and Abacus global counter are unreachable
let memoryCount = 1;

function readLocalCount(): number {
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      const raw = JSON.parse(fs.readFileSync(FALLBACK_FILE, "utf8")) as { count?: number };
      if (typeof raw.count === "number" && raw.count >= 0) {
        return raw.count;
      }
    }
  } catch {
    // Read-only filesystem or malformed file
  }
  return memoryCount;
}

function writeLocalCount(nextCount: number): number {
  memoryCount = nextCount;
  try {
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify({ count: nextCount }), "utf8");
  } catch {
    // Serverless read-only filesystem: keep in-memory fallback
  }
  return nextCount;
}

async function queryRedis(command: "get" | "incr"): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url.replace(/\/$/, "")}/${command}/${REDIS_KEY}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { result?: number | string | null };
    const parsed = Number(data.result ?? 0);
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return null;
  }
}

async function queryCountApi(action: "get" | "hit"): Promise<number | null> {
  try {
    const res = await fetch(
      `https://countapi.mileshilliard.com/api/v1/${action}/${encodeURIComponent(COUNT_API_KEY)}`,
      {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(4000),
      }
    );
    if (res.status === 404 && action === "get") {
      return 0;
    }
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number | string };
    const parsed = Number(data.value);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function queryGlobalAbacus(action: "get" | "hit"): Promise<number | null> {
  try {
    const res = await fetch(
      `https://abacus.jasoncameron.dev/${action}/${ABACUS_NAMESPACE}/${ABACUS_KEY}`,
      {
        method: "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(2500),
      }
    );
    if (res.status === 404 && action === "get") {
      return 0;
    }
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number };
    return typeof data.value === "number" && Number.isFinite(data.value) ? data.value : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const redisCount = await queryRedis("get");
  if (redisCount !== null) {
    return NextResponse.json({ count: redisCount }, { headers: NO_STORE_HEADERS });
  }

  const countApiValue = await queryCountApi("get");
  if (countApiValue !== null) {
    return NextResponse.json({ count: countApiValue }, { headers: NO_STORE_HEADERS });
  }

  const globalCount = await queryGlobalAbacus("get");
  if (globalCount !== null) {
    return NextResponse.json({ count: globalCount }, { headers: NO_STORE_HEADERS });
  }

  return NextResponse.json({ count: readLocalCount() }, { headers: NO_STORE_HEADERS });
}

export async function POST() {
  const redisCount = await queryRedis("incr");
  if (redisCount !== null) {
    return NextResponse.json({ count: redisCount }, { headers: NO_STORE_HEADERS });
  }

  const countApiValue = await queryCountApi("hit");
  if (countApiValue !== null) {
    return NextResponse.json({ count: countApiValue }, { headers: NO_STORE_HEADERS });
  }

  const globalCount = await queryGlobalAbacus("hit");
  if (globalCount !== null) {
    return NextResponse.json({ count: globalCount }, { headers: NO_STORE_HEADERS });
  }

  const next = writeLocalCount(readLocalCount() + 1);
  return NextResponse.json({ count: next }, { headers: NO_STORE_HEADERS });
}

