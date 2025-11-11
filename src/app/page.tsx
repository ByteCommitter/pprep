import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <header className="border-b border-slate-100">
        <nav className="mx-auto flex max-w-6xl items-center justify-between p-6">
          <Link href="/" className="flex items-center gap-3 text-xl font-semibold">
            <Image src="/favicon.ico" alt="logo" width={36} height={36} />
            <span>Placement Prep</span>
          </Link>

          <div className="hidden gap-8 md:flex">
            <Link href="/videos" className="text-slate-700 hover:text-slate-900">
              Videos
            </Link>
            <Link href="/companies" className="text-slate-700 hover:text-slate-900">
              Companies
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="rounded-full border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="rounded-full bg-sky-600 px-4 py-2 text-sm text-white hover:bg-sky-700"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-8 py-20">
        <section className="grid grid-cols-12 gap-12 items-center">
          <div className="col-span-7">
            <h1 className="text-5xl font-extrabold leading-tight">
              Learn, practice, and earn karma for placement prep
            </h1>
            <p className="mt-6 max-w-xl text-lg text-slate-700">
              Free video lectures organized by subject, company-wise previous-year
              questions, and a karma system that rewards engagement. First few
              PYQs are free — earn or donate karma to unlock more.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/videos"
                className="inline-flex items-center rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-sky-700"
              >
                Browse Videos
              </Link>

              <Link
                href="/companies"
                className="inline-flex items-center rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                View Companies
              </Link>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-100 p-6">
                <h3 className="font-semibold">Free Video Lectures</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Subject-wise playlists with progressive lectures and tracked
                  progress.
                </p>
              </div>

              <div className="rounded-lg border border-slate-100 p-6">
                <h3 className="font-semibold">Karma System</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Earn karma for watching content. Spend karma to unlock more
                  PYQs or donate to support the platform.
                </p>
              </div>

              <div className="rounded-lg border border-slate-100 p-6">
                <h3 className="font-semibold">Company PYQs</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Access company-wise previous year questions. First 3 are
                  free — additional access costs karma.
                </p>
              </div>
            </div>
          </div>

          <div className="col-span-5 hidden rounded-2xl bg-gradient-to-br from-sky-50 to-white p-8 shadow-md md:block">
            <div className="rounded-md bg-white p-6 shadow-sm">
              <h4 className="text-lg font-semibold">Getting started</h4>
              <p className="mt-3 text-sm text-slate-600">
                Create an account to track karma and progress. Watch videos to
                earn points & unlock more resources.
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Videos watched</span>
                  <span className="text-sm font-medium">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Karma</span>
                  <span className="text-sm font-medium">0</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100">
        <div className="mx-auto max-w-6xl p-6 text-sm text-slate-500">
          © {new Date().getFullYear()} Placement Prep — Built with Next.js &
          Supabase
        </div>
      </footer>
    </div>
  )
}
