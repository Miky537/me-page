import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { Nav } from '@/components/nav'
import { RouterProvider } from '@/components/router'
import { useRouter } from '@/lib/router'
import { AboutPage } from '@/pages/about'
import { CaseStudyPage } from '@/pages/case-study'
import { HomePage } from '@/pages/home'
import { NotFoundPage } from '@/pages/not-found'
import { ProjectsPage } from '@/pages/projects'

export function App({ initialPath }: { initialPath: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Shell />
    </RouterProvider>
  )
}

const pages = {
  home: HomePage,
  projects: ProjectsPage,
  'case-study': CaseStudyPage,
  about: AboutPage,
  'not-found': NotFoundPage,
}

function Shell() {
  const { route } = useRouter()
  const Page = pages[route.id]

  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-haze" aria-hidden="true" />
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-[160%] rounded-md bg-foreground px-4 py-2.5 font-semibold text-white transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none [view-transition-name:page]">
        <Page />
      </main>
      <Contact />
      <Footer />
    </>
  )
}
