export type AsyncResult<T> =
  | { data: T; error: null }
  | { data: null; error: unknown };

export async function tryCatch<T>(promise: Promise<T>): Promise<AsyncResult<T>> {
  try {
    return { data: await promise, error: null };
  } catch (error) {
    return { data: null, error };
  }
}
