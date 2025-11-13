import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-lg dark:border-zinc-800 dark:bg-black/80">
        <div className="container mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            {/* <Image src="/logo.svg" alt="Wealthfolio Logo" width={32} height={32} /> */}
            <span className="text-xl font-bold">Wealthfolio</span>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href="/login"
              className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              Log In
            </a>
            <a
              href="/signup"
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Sign Up
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-24 text-center">
          <div className="container mx-auto max-w-3xl px-4">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
              Clarity for your retirement and investments.
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Wealthfolio is a personal finance and retirement-planning web app that helps you centralize your accounts, assets, and goals to surface actionable insights & recommendations.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <a
                href="/signup"
                className="rounded-md bg-zinc-900 px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Get started
              </a>
              <a href="#features" className="text-base font-semibold leading-6 text-zinc-900 dark:text-zinc-50">
                Learn more &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* Feature Screenshot */}
        <section className="py-16">
            <div className="container mx-auto max-w-5xl px-4">
                <div className="relative mx-auto rounded-lg shadow-2xl">
                    <Image
                        src="https://placehold.co/1200x800/e2e8f0/e2e8f0"
                        alt="Wealthfolio app screenshot"
                        width={1200}
                        height={800}
                        className="rounded-lg"
                        unoptimized
                    />
                    <div className="absolute inset-0 rounded-lg ring-1 ring-inset ring-zinc-900/10"></div>
                </div>
            </div>
        </section>


        {/* Key Features Section */}
        <section id="features" className="bg-white py-24 dark:bg-zinc-900">
          <div className="container mx-auto max-w-5xl px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                Everything you need to plan your financial future.
              </h2>
              <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
                A complete toolkit to help you achieve your financial goals.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-y-16 md:grid-cols-3 md:gap-x-12">
              <div className="flex flex-col gap-y-3">
                <h3 className="text-xl font-semibold">Full-Picture Dashboard</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  See your full financial picture (net worth, allocation, tax-advantaged vs taxable) in one centralized place.
                </p>
              </div>
              <div className="flex flex-col gap-y-3">
                <h3 className="text-xl font-semibold">Scenario Planning</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Create and compare retirement / goal scenarios to understand the impact of your decisions.
                </p>
              </div>
              <div className="flex flex-col gap-y-3">
                <h3 className="text-xl font-semibold">AI-Powered Financial Guidance</h3>
                <p className="text-zinc-600 dark:text-zinc-400">
                  Ask Wealthfolio questions and receive context-aware answers backed by your own financial data.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto flex max-w-5xl items-center justify-between py-6 px-4 text-sm text-zinc-600 dark:text-zinc-400">
          <div>
            &copy; {new Date().getFullYear()} Wealthfolio. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-50">Privacy Policy</a>
            <a href="/terms" className="hover:text-zinc-900 dark:hover:text-zinc-50">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}