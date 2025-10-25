import { extractHatenaEntries } from "./parser.js";

export const getHatebuData = async(id: string) => {
    const response = await fetch(`https://b.hatena.ne.jp/${id}/bookmark.rss`);
    const xml = await response.text();
    return extractHatenaEntries(xml);
}

getHatebuData('aul').then(data => {
    console.log(data);
})