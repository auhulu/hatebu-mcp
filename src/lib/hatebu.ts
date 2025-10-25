import { extractHatenaEntries } from "./parser.js";

export const getHatebuData = async(id: string, page=1) => {
    const response = await fetch(`https://b.hatena.ne.jp/${id}/bookmark.rss?page=${page}`);
    const xml = await response.text();
    return extractHatenaEntries(xml);
}

export const getAllHatebuData = async(id: string) => {
  const pages = Array.from({ length: 20 }, (_, i) => i + 1)
  const data = (await Promise.all(pages.map(page => getHatebuData(id, page)))).flat()
  return data
}

getAllHatebuData('aul').then(data => {
    console.log(data);
})