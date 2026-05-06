import { useRef, useState, useEffect } from 'react'
import { AdminLayout, type NavKey } from './components/AdminLayout'
import { DashboardHome } from './pages/DashboardHome'
import { InventoryPage } from './pages/InventoryPage'
import { VehicleLibraryPage } from './pages/VehicleLibraryPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

export function AdminShell() {
  const [active, setActive] = useState<NavKey>('dashboard')
  const inventoryNavSeq = useRef(0)
  const [inventoryDeepLink, setInventoryDeepLink] = useState<{
    skuToken: string
    requestId: number
  } | null>(null)

  function openInventoryForSku(token: string) {
    inventoryNavSeq.current += 1
    setInventoryDeepLink({
      skuToken: token,
      requestId: inventoryNavSeq.current,
    })
    setActive('inventory')
  }

  useEffect(() => {
    if (active !== 'inventory') {
      setInventoryDeepLink(null)
    }
  }, [active])

  return (
    <AdminLayout active={active} onNavigate={setActive}>
      {active === 'dashboard' ? (
        <DashboardHome onNavigateToInventorySku={openInventoryForSku} />
      ) : null}
      {active === 'inventory' ? (
        <InventoryPage
          deepLink={inventoryDeepLink}
          onDeepLinkConsumed={() => setInventoryDeepLink(null)}
        />
      ) : null}
      {active === 'vehicle-library' ? <VehicleLibraryPage /> : null}
      {active === 'categories' ? <CategoriesPage /> : null}
      {active === 'settings' ? (
        <PlaceholderPage
          title="Settings"
          description="Store, tax, shipping, and languages (DE/AR) with RTL-safe forms."
        />
      ) : null}
    </AdminLayout>
  )
}
