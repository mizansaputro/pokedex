import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProviders } from './providers'
import { RootLayout } from '@/routes/RootLayout'
import { ListPage } from '@/routes/ListPage'

// Code-split the detail route so it doesn't weigh down the initial bundle
// (see performance-reviewer).
const DetailPage = lazy(() =>
  import('@/routes/DetailPage').then((m) => ({ default: m.DetailPage })),
)

export function App() {
  return (
    <AppProviders>
      <BrowserRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<ListPage />} />
            <Route
              path="pokemon/:name"
              element={
                <Suspense fallback={null}>
                  <DetailPage />
                </Suspense>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProviders>
  )
}
