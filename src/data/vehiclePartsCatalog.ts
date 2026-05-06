export type CatalogPart = {
  id: string
  sku: string
  name: string
  brand: string
  thumb: string | null
  stock: number
}

const PART_NAMES = [
  'Front brake disc vented',
  'Rear brake pad set',
  'Engine air filter insert',
  'Oil filter cartridge',
  'Cabin pollen filter',
  'Thermostat housing',
  'Water pump assembly',
  'Ignition coil',
  'Oxygen sensor upstream',
  'MAF sensor',
  'Alternator 180A',
  'Starter motor',
  'Front shock absorber',
  'Rear coil spring',
  'Sway bar link L',
] as const

const PART_BRANDS = [
  'Bosch',
  'Mahle',
  'Febi Bilstein',
  'Valeo',
  'Continental',
  'Hella',
  'Lemförder',
  'Pierburg',
] as const

function makePart(
  vehicleKey: string,
  index: number,
  names: readonly string[],
  brands: readonly string[],
): CatalogPart {
  const n = names[index % names.length]
  const b = brands[index % brands.length]
  const stock = Math.max(0, 3 + ((index * 11 + vehicleKey.charCodeAt(0)) % 47))
  return {
    id: `${vehicleKey}-p-${index}`,
    sku: `${vehicleKey}-${1000 + index}`,
    name: `${n} (${String(index + 1).padStart(2, '0')})`,
    brand: b,
    thumb: null,
    stock,
  }
}

/** Sample catalog sizes per seeded vehicle id (Vehicle Library) */
export const SEEDED_PARTS_BY_VEHICLE_ID: Record<string, CatalogPart[]> = {
  '1': Array.from({ length: 45 }, (_, i) => makePart('F30', i, PART_NAMES, PART_BRANDS)),
  '2': Array.from({ length: 28 }, (_, i) => makePart('G30', i, PART_NAMES, PART_BRANDS)),
  '3': Array.from({ length: 33 }, (_, i) =>
    makePart('W205', i, PART_NAMES, PART_BRANDS),
  ),
  '4': Array.from({ length: 52 }, (_, i) => makePart('5G', i, PART_NAMES, PART_BRANDS)),
}

export function getVehicleCatalog(vehicleId: string): CatalogPart[] {
  return SEEDED_PARTS_BY_VEHICLE_ID[vehicleId] ?? []
}
