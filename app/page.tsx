import { Header } from '@/components/header'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { FinancialOverview } from '@/components/sections/financial-overview'
import { BudgetingTracker } from '@/components/sections/budgeting-tracker'
import { SavingsInvestments } from '@/components/sections/savings-investments'
import { DebtPlanning } from '@/components/sections/debt-planning'
import { FinancialStrategies } from '@/components/sections/financial-strategies'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <Navigation />
      <main className="flex-1 max-w-7xl mx-auto w-full px-3 sm:px-4 lg:px-8 py-6 sm:py-8 lg:py-12 space-y-6 sm:space-y-8 lg:space-y-12">
        <FinancialOverview />
        <BudgetingTracker />
        <SavingsInvestments />
        <DebtPlanning />
        <FinancialStrategies />
      </main>
      <Footer />
    </div>
  )
}
