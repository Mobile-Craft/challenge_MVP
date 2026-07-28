export const fmt = (n) =>
  'RD$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmtShort = (n) => 'RD$' + Number(n).toLocaleString('en-US');

export const money = (n) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const todayLabel = () => {
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const d = new Date();
  return `${d.getDate()} de ${meses[d.getMonth()]}, ${d.getFullYear()}`;
};
