export type FitmentOption = {
  id: string
  brand: string
  series: string
  chassis: string
}

/** Brand › Series › Chassis rows for searchable fitment picker */
export const FITMENT_CATALOG: FitmentOption[] = [
  { id: '1', brand: 'BMW', series: '3 Series (F3x)', chassis: 'F30' },
  { id: '2', brand: 'BMW', series: '3 Series (F3x)', chassis: 'F31' },
  { id: '3', brand: 'BMW', series: '5 Series (G3x)', chassis: 'G30' },
  { id: '4', brand: 'BMW', series: '5 Series (G3x)', chassis: 'G31' },
  { id: '5', brand: 'Mercedes-Benz', series: 'C-Class (W205)', chassis: 'W205' },
  { id: '6', brand: 'Mercedes-Benz', series: 'C-Class (W204)', chassis: 'W204' },
  { id: '7', brand: 'Mercedes-Benz', series: 'E-Class (W212)', chassis: 'W212' },
  { id: '8', brand: 'VW', series: 'Golf Mk7', chassis: '5G' },
  { id: '9', brand: 'Audi', series: 'A4 B9', chassis: 'B9' },
  { id: '10', brand: 'Audi', series: 'A3 8V', chassis: '8V' },
  { id: '11', brand: 'Land Rover', series: 'Discovery 5', chassis: 'L462' },
  { id: '12', brand: 'Land Rover', series: 'Range Rover Sport', chassis: 'L494' },
  { id: '13', brand: 'Porsche', series: 'Macan', chassis: '95B' },
]

export function fitmentLabel(o: FitmentOption): string {
  return `${o.brand} › ${o.series} › ${o.chassis}`
}
