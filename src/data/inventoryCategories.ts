/** Hierarchical catalog for Inventory filters & row labels */

export type InventoryCategoryLeaf = {
  readonly id: string
  /** Breadcrumb segments, e.g. ['Engine','Cooling','Water Pumps'] */
  readonly pathLabels: readonly string[]
}

export type InventoryCategoryBranch = {
  readonly id: string
  readonly label: string
  readonly leaves: readonly InventoryCategoryLeaf[]
}

export const INVENTORY_CATEGORY_TREE = [
  {
    id: 'brakes',
    label: 'Brakes',
    leaves: [
      {
        id: 'brakes.pads',
        pathLabels: ['Brakes', 'Pads & linings'],
      },
      {
        id: 'brakes.discs',
        pathLabels: ['Brakes', 'Discs & rotors'],
      },
    ],
  },
  {
    id: 'engine',
    label: 'Engine',
    leaves: [
      {
        id: 'engine.filters.cartridge',
        pathLabels: ['Engine', 'Filters', 'Cartridge filters'],
      },
      {
        id: 'engine.filters.housing',
        pathLabels: ['Engine', 'Filters', 'Housing & caps'],
      },
      {
        id: 'engine.cooling.pumps',
        pathLabels: ['Engine', 'Cooling', 'Water Pumps'],
      },
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    leaves: [
      {
        id: 'electrical.sensors.maf',
        pathLabels: ['Electrical', 'Sensors', 'Air mass (MAF)'],
      },
      {
        id: 'electrical.emissions.o2',
        pathLabels: ['Electrical', 'Emissions', 'Oxygen sensors'],
      },
    ],
  },
  {
    id: 'body',
    label: 'Body',
    leaves: [
      {
        id: 'body.structural',
        pathLabels: ['Body', 'Structural', 'Brackets & supports'],
      },
      {
        id: 'body.trim.chrome',
        pathLabels: ['Body', 'Trim', 'Brightwork'],
      },
    ],
  },
  {
    id: 'interior',
    label: 'Interior',
    leaves: [
      {
        id: 'interior.comfort.accessories',
        pathLabels: ['Interior', 'Comfort', 'Accessories'],
      },
    ],
  },
] as const satisfies readonly InventoryCategoryBranch[]

export type CategoryFilterScope =
  | { readonly kind: 'all' }
  | { readonly kind: 'group'; readonly groupId: string }
  | { readonly kind: 'leaf'; readonly leafId: string }

export function breadcrumbDisplay(pathLabels: readonly string[]): string {
  return pathLabels.join(' / ')
}

/** Search string for matching (lowercase tokens) */
function leafHaystack(leaf: InventoryCategoryLeaf, groupLabel: string): string {
  return [
    groupLabel,
    ...leaf.pathLabels,
    breadcrumbDisplay(leaf.pathLabels),
  ]
    .join(' ')
    .toLowerCase()
}

export function filterCategoryTree(searchRaw: string) {
  const q = searchRaw.trim().toLowerCase()
  if (!q)
    return INVENTORY_CATEGORY_TREE.map((b) => ({
      branch: b,
      leaves: [...b.leaves],
    }))
  return INVENTORY_CATEGORY_TREE.map((branch) => {
    const branchHit = branch.label.toLowerCase().includes(q)
    const leaves = branch.leaves.filter(
      (leaf) => branchHit || leafHaystack(leaf, branch.label).includes(q),
    )
    return leaves.length ? { branch, leaves } : null
  }).filter((x): x is NonNullable<typeof x> => x !== null)
}

export function getLeaf(leafId: string): InventoryCategoryLeaf | undefined {
  for (const b of INVENTORY_CATEGORY_TREE) {
    const hit = b.leaves.find((l) => l.id === leafId)
    if (hit) return hit
  }
  return undefined
}

export function scopeMatchesRow(
  scope: CategoryFilterScope,
  subCategoryId: string,
): boolean {
  if (scope.kind === 'all') return true
  if (scope.kind === 'leaf') return subCategoryId === scope.leafId
  return subCategoryId.startsWith(`${scope.groupId}.`)
}

export function countRowsInLeaf(
  rows: { subCategoryId: string }[],
  leafId: string,
): number {
  return rows.filter((r) => r.subCategoryId === leafId).length
}
