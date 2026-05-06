import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AdminShell } from './AdminShell'
import { ShopLanguageProvider } from './shop/context/ShopLanguageContext'
import { ShopCartProvider } from './shop/context/ShopCartContext'
import { ShopContactPage } from './shop/pages/ShopContactPage'
import { ShopHomePage } from './shop/pages/ShopHomePage'
import { ShopCartPage } from './shop/pages/ShopCartPage'
import { ShopProductsListingPage } from './shop/pages/ShopProductsListingPage'
import { ShopProductDetailPage } from './shop/pages/ShopProductDetailPage'

export function ShopLanguageLayout() {
  return (
    <ShopLanguageProvider>
      <ShopCartProvider>
        {/*
          Prevent Chrome/Edge “Offer to translate” (and extensions) from rewriting UI
          abbreviations like ENG after ~1s — that was mutating the DOM, not React.
        */}
        <div className="notranslate" translate="no">
          <Outlet />
        </div>
      </ShopCartProvider>
    </ShopLanguageProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminShell />} />
        {/*
          Nested under /shop so React Router matches PDP + listing reliably (RR v7).
          More specific path (products/:slug) is registered before products index.
        */}
        <Route path="/shop" element={<ShopLanguageLayout />}>
          <Route index element={<ShopHomePage />} />
          <Route path="products/:productSlug" element={<ShopProductDetailPage />} />
          <Route path="products" element={<ShopProductsListingPage />} />
          <Route path="cart" element={<ShopCartPage />} />
          <Route path="contact" element={<ShopContactPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
