const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return currency.format(value);
}

export function cmToIn(cm: number): string {
  return `${Math.round(cm / 2.54)}″`;
}

export function formatDimensions(d: { width: number; depth: number; height: number }): string {
  return `W ${d.width} × D ${d.depth} × H ${d.height} cm`;
}
