import { XMLParser } from "fast-xml-parser";

type HatenaEntry = {
  title: string;
  link: string;
  description: string | null;
  date: string | null;
};

const parser = new XMLParser({
  ignoreAttributes: false,
  removeNSPrefix: true,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: false,
  cdataPropName: "#cdata",
  textNodeName: "#text",
});

function asArray<T>(v: T | T[] | undefined): T[] {
  if (v == null) return [];
  return Array.isArray(v) ? v : [v];
}

function pickStr(v: any): string | null {
  if (v == null) return null;
  if (typeof v === "string") return v;
  return (v["#cdata"] ?? v["#text"] ?? null) ?? null;
}

/**
 * はてなブックマークRDF/RSS1.0から title, link, description, date を抽出
 */
export function extractHatenaEntries(xml: string): HatenaEntry[] {
  const doc = parser.parse(xml) as any;
  const items = asArray(doc?.RDF?.item);
  return items.map((n: any): HatenaEntry => {
    const dateRaw = pickStr(n?.date);
    const date =
      dateRaw && !Number.isNaN(Date.parse(dateRaw))
        ? new Date(dateRaw).toISOString()
        : (dateRaw ?? null);
    return {
      title: pickStr(n?.title) ?? "",
      link: pickStr(n?.link) ?? "",
      description: pickStr(n?.description),
      date,
    };
  });
}
