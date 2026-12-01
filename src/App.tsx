import { AppProviders } from '@/app/providers/AppProviders'
import { AppRouter } from '@/app/router'
import { SplashGate } from '@/features/splash'

export default function App() {
  return (
    <AppProviders>
      {/* Router mounts underneath so the first page loads while the splash plays. */}
      <AppRouter />
      <SplashGate />
    </AppProviders>
  )
}
