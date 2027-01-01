type Page<T> = PromiseLike<{ data: T[] | null; error: { code?: string } | null }>;

const PAGE_SIZE = 1000;
const IDS_PER_REQUEST = 50;
const PARALLEL_REQUESTS = 6;

/** Reads every row of a query. Supabase returns at most 1000 rows per request, so give the query a stable order. */
export async function fetchAll<T>(page: (from: number, to: number) => Page<T>) {
  const rows: T[] = [];
  for (let from = 0; ; from += PAGE_SIZE) {
    const { data, error } = await page(from, from + PAGE_SIZE - 1);
    if (error || !data) return { rows, error };
    rows.push(...data);
    if (data.length < PAGE_SIZE) return { rows, error: null };
  }
}

/**
 * fetchAll for `.in(column, ids)` filters with many ids: splits them so the request URL stays short.
 * Rows of one id stay together and in query order. Throws on failure, so callers never show partial totals.
 */
export async function fetchAllIn<T>(ids: string[], page: (ids: string[], from: number, to: number) => Page<T>): Promise<T[]> {
  const chunks: string[][] = [];
  for (let start = 0; start < ids.length; start += IDS_PER_REQUEST) chunks.push(ids.slice(start, start + IDS_PER_REQUEST));
  const rows: T[] = [];
  for (let start = 0; start < chunks.length; start += PARALLEL_REQUESTS) {
    const results = await Promise.all(chunks.slice(start, start + PARALLEL_REQUESTS).map((chunk) => fetchAll<T>((from, to) => page(chunk, from, to))));
    for (const result of results) {
      if (result.error) throw new Error(`Supabase read failed (${result.error.code ?? "unknown"})`);
      for (const row of result.rows) rows.push(row);
    }
  }
  return rows;
}
