export class FetchError extends Error {
  status: number;
  info: unknown;

  constructor(message: string, status: number, info: unknown) {
    super(message);
    this.status = status;
    this.info = info;
  }
}

export async function getJSON<T = unknown>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) {
    const info = await res.json().catch(() => null);
    throw new FetchError("An error occurred while fetching the data.", res.status, info);
  }
  return res.json();
}

export async function postJSON<T = unknown>(
  url: string,
  body: unknown,
  method: "POST" | "PUT" | "PATCH" | "DELETE" = "POST"
): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const info = await res.json().catch(() => null);
    throw new FetchError(
      (info as { error?: string })?.error || "An error occurred while saving the data.",
      res.status,
      info
    );
  }
  return res.json();
}
