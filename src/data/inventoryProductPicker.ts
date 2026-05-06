/** Products available to link from Inventory (same SKUs as catalog mock) */
export type PickerProduct = {
  sku: string
  name: string
  /** Shown as brand line (supplier / line) */
  brand: string
  stock: number
}

export const INVENTORY_PICKER_PRODUCTS: PickerProduct[] = [
  {
    sku: 'SKU-101',
    name: 'Brake disc front vented',
    brand: 'ATE / OEM',
    stock: 14,
  },
  {
    sku: '11-12-7-567-890',
    name: 'Oil filter housing B47',
    brand: 'Mahle',
    stock: 3,
  },
  {
    sku: '272-090-09-47',
    name: 'MAF sensor M274',
    brand: 'Bosch',
    stock: 0,
  },
  {
    sku: 'LR-88210',
    name: 'Front brake pad set — ceramic',
    brand: 'Textar',
    stock: 2,
  },
  {
    sku: '06K-115-408',
    name: 'Oil filter cartridge',
    brand: 'Mann',
    stock: 48,
  },
  {
    sku: 'A0009056200',
    name: 'Oxygen sensor upstream',
    brand: 'Bosch',
    stock: 6,
  },
  {
    sku: '51-16-7-269-456',
    name: 'Front bumper bracket L',
    brand: 'Genuine',
    stock: 11,
  },
  {
    sku: '8W0-857-535',
    name: 'Grille trim chrome',
    brand: 'Valeo',
    stock: 4,
  },
]
