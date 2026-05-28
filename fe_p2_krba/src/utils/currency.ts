/** Formato de moneda boliviana (Bs.) */
export function formatBs(value: number | string): string {
  const n = Number(value)
  if (Number.isNaN(n)) return 'Bs. 0,00'
  return `Bs. ${n.toLocaleString('es-BO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
