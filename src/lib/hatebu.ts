import { extractHatenaEntries } from "./parser.js";

export const getHatebuData = async(id: string, page=1, tag?: string, date?: string) => {
    const params = new URLSearchParams({ page: page.toString() });
    if (tag) params.append('tag', tag);
    if (date) params.append('date', date);

    const response = await fetch(`https://b.hatena.ne.jp/${id}/bookmark.rss?${params.toString()}`);
    const xml = await response.text();
    return extractHatenaEntries(xml);
}

export const getAllHatebuData = async(id: string, tag?: string, date?: string) => {
  const pages = Array.from({ length: 20 }, (_, i) => i + 1)
  const data = (await Promise.all(pages.map(page => getHatebuData(id, page, tag, date)))).flat()
  return data
}