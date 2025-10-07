import axios from "axios";
import { Parser } from "xml2js";

export async function safeFetchRss<T>(
  url: string,
  onParse: (xml: unknown) => T[],
): Promise<{ items: T[] }> {
  try {
    const response = await axios.get<string>(url, { timeout: 5000 });
    const xmlData: string = response.data;

    const parser = new Parser({
      explicitArray: false,
      mergeAttrs: true,
    });

    const result: unknown = await parser.parseStringPromise(xmlData);
    const items: T[] = onParse(result);

    return { items };
  } catch (err) {
    console.error(`Ошибка загрузки RSS (${url}):`, err);
    throw new Error(`Не удалось загрузить RSS: ${url}`);
  }
}
