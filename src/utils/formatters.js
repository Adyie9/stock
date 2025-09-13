export const formatNumber = (num) =>
  Number(num).toLocaleString("en-IN", { minimumFractionDigits: 2 });

export const formatPercent = (num) =>
  `${parseFloat(num).toFixed(2)}%`;
