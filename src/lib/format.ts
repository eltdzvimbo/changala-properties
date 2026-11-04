export function formatZmw(amount: number): string {
  const rounded = Math.abs(Math.round(amount));
  const body = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `ZMW ${body}`;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function bedsLabel(count: number): string {
  return `${count} bed${count === 1 ? "" : "s"}`;
}

export function bathsLabel(count: number): string {
  return `${count} bath${count === 1 ? "" : "s"}`;
}
