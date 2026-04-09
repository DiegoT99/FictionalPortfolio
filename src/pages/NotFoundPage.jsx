import { motion as Motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Seo from '../components/ui/Seo'

export default function NotFoundPage() {
  return (
    <Motion.main
      className="section-shell flex min-h-screen items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Seo title="Page not found" description="The page you requested could not be found." />
      <div className="panel max-w-xl p-10 text-center">
        <span className="eyebrow">404</span>
        <h1 className="mt-6 text-4xl font-semibold">This page does not exist</h1>
        <p className="mt-5 text-base leading-8 text-muted">
          The route is here so the template can expand beyond a single page later without leaving broken states unhandled.
        </p>
        <Button href="/" className="mt-8">
          Return home
        </Button>
      </div>
    </Motion.main>
  )
}