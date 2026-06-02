import { Outlet } from 'react-router-dom'
import { Header } from '@/components/layout/Header'

/** App frame: persistent header + routed content. */
export function RootLayout() {
  return (
    <div className="min-h-dvh bg-bg text-fg">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
