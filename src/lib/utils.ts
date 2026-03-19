export function formatNumber(n: number): string {
  if (n === 0) return "~0";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 10_000 ? 0 : 1)}K`;
  if (n >= 100) return Math.round(n).toLocaleString();
  if (n >= 1) return n.toFixed(1).replace(/\.0$/, "");
  if (n >= 0.01) return n.toFixed(2);
  if (n >= 0.001) return n.toFixed(3);
  return "<0.001";
}

export function getRatio(a: number, b: number): string {
  const ratio = Math.max(a, b) / Math.min(a, b);
  if (ratio >= 100) return `${Math.round(ratio)}x`;
  if (ratio >= 10) return `${Math.round(ratio)}x`;
  return `${ratio.toFixed(1)}x`;
}
