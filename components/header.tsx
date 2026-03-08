export function Header() {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold text-sm sm:text-lg">₩</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-foreground truncate">FinanceHub</h1>
              <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">Your Personal Finance Snapshot</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <button className="px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg bg-secondary text-secondary-foreground hover:opacity-90 transition whitespace-nowrap">
              Settings
            </button>
            <button className="px-2 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition whitespace-nowrap">
              Export
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
