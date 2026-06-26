export const formatMXN = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);

export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");
