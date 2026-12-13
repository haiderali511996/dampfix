/**
 * Server-side storage for settings and orders.
 * On Vercel it uses a private Blob store; without one (local development)
 * it writes JSON files under .data/.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { get, list, put } from "@vercel/blob";
import type { Order, OrderStatus } from "./orders";
import { DEFAULT_SETTINGS, sanitizeSettings, type Settings } from "./site";

const useBlob = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
const DIR = path.join(process.cwd(), ".data");
const SETTINGS_KEY = "config/settings.json";

async function readJson<T>(key: string): Promise<T | null> {
  if (useBlob) {
    const res = await get(key, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return null;
    return (await new Response(res.stream).json()) as T;
  }
  try {
    return JSON.parse(await fs.readFile(path.join(DIR, key), "utf8")) as T;
  } catch {
    return null;
  }
}

async function writeJson(key: string, data: unknown) {
  const body = JSON.stringify(data);
  if (useBlob) {
    await put(key, body, { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
    return;
  }
  const file = path.join(DIR, key);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body);
}

async function listKeys(prefix: string, limit: number): Promise<string[]> {
  if (useBlob) {
    const res = await list({ prefix, limit });
    return res.blobs.map((b) => b.pathname).sort();
  }
  try {
    const names = await fs.readdir(path.join(DIR, prefix));
    return names.sort().slice(0, limit).map((n) => prefix + n);
  } catch {
    return [];
  }
}

export async function getSettings(): Promise<Settings> {
  try {
    return sanitizeSettings(await readJson<Settings>(SETTINGS_KEY));
  } catch (err) {
    console.error("settings read failed", err);
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(input: unknown): Promise<Settings> {
  const next = sanitizeSettings(input, await getSettings());
  await writeJson(SETTINGS_KEY, next);
  return next;
}

/** Keys sort newest first: the prefix counts down as time goes on. */
const orderKey = (id: string, at: number) => `orders/${String(9_999_999_999_999 - at).padStart(13, "0")}-${id}.json`;
const KEY_RE = /^orders\/\d{13}-DF-[A-Z0-9]{6,10}\.json$/;

export async function createOrder(order: Order): Promise<Order> {
  const saved = { ...order, key: orderKey(order.id, Date.parse(order.placedAt)) };
  await writeJson(saved.key, saved);
  return saved;
}

export async function listOrders(limit = 200): Promise<Order[]> {
  const keys = await listKeys("orders/", limit);
  const orders = await Promise.all(keys.map((k) => readJson<Order>(k).catch(() => null)));
  return orders.filter((o): o is Order => Boolean(o));
}

export async function setOrderStatus(key: string, status: OrderStatus): Promise<Order | null> {
  if (!KEY_RE.test(key)) return null;
  const order = await readJson<Order>(key);
  if (!order) return null;
  const next = { ...order, status };
  await writeJson(key, next);
  return next;
}
