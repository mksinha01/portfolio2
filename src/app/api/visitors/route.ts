import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const REDIS_KEY = "mks_portfolio_visitors";
const FALLBACK_FILE = path.join(process.cwd(), ".visitor-count.json");

// Seeded baseline fallback when neither Redis nor writable disk is available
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

async function queryUpstash(command: "get" | "incr"): Promise<number | null> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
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

export async function GET() {
  const redisCount = await queryUpstash("get");
  const count = redisCount !== null ? redisCount : readLocalCount();
  return NextResponse.json({ count });
}

export async function POST() {
  const redisCount = await queryUpstash("incr");
  if (redisCount !== null) {
    return NextResponse.json({ count: redisCount });
  }
  const next = writeLocalCount(readLocalCount() + 1);
  return NextResponse.json({ count: next });
}

