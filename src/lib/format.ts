export function formatCents(cents: number): string {
  return `Rs. ${(cents / 100).toFixed(2)}`;
}

export function formatTimestamp(ts: { seconds: number } | undefined): string {
  if (!ts) return "";
  const d = new Date(ts.seconds * 1000);
  return d.toLocaleString("en-LK", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
