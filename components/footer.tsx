export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12 sm:mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <h3 className="font-bold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">FinanceHub</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Your comprehensive personal finance snapshot and planning tool.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2 sm:mb-3 text-sm">Features</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li><a href="#overview" className="hover:text-foreground transition">Financial Overview</a></li>
              <li><a href="#budgeting" className="hover:text-foreground transition">Budgeting Tools</a></li>
              <li><a href="#savings" className="hover:text-foreground transition">Investment Tracking</a></li>
              <li><a href="#debt" className="hover:text-foreground transition">Debt Management</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2 sm:mb-3 text-sm">Resources</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Financial Education</a></li>
              <li><a href="#" className="hover:text-foreground transition">Calculator Tools</a></li>
              <li><a href="#" className="hover:text-foreground transition">Planning Guides</a></li>
              <li><a href="#" className="hover:text-foreground transition">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2 sm:mb-3 text-sm">Legal</h4>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-foreground transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-foreground transition">Contact</a></li>
              <li><a href="#" className="hover:text-foreground transition">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border mt-6 sm:mt-8 pt-6 sm:pt-8 flex flex-col gap-3 sm:gap-0 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs sm:text-sm text-muted-foreground">
            © 2025 FinanceHub. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Disclaimer: This is educational content. Consult a financial advisor for personalized advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
