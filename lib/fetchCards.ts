import cardsData from "@/data/cards.json";
import { Card } from "./types";

export async function fetchCardPool(): Promise<Card[]> {
  return (cardsData as unknown[]).map(normalizeRow);
}

// String() so it still works if the JSON has numbers (e.g. "level": 4)
const s = (v: unknown) => (v == null ? "" : String(v)).trim();

function normalizeRow(row: unknown): Card {
  const r = row as Record<string, unknown>;
  return {
    card_type: s(r.card_type),
    img: s(r.img),
    name: s(r.name),
    attribute: s(r.attribute),
    level: s(r.level),
    effect: String(r.effect ?? ""),
    type: s(r.type),
    atk: s(r.atk),
    def: s(r.def),
    is_limited: s(r.is_limited),
    dbook_id: s(r.dbook_id),
  };
}