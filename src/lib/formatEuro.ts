// Ganze Euro im deutschen Format, z. B. 1.490 €
export const formatEuro = (amount: number) =>
  `${new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(amount)} €`;
