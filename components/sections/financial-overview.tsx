'use client'

import { Card } from '@/components/ui/card'
import { MetricCard } from '@/components/metric-card'
import { OverviewChart } from '@/components/charts/overview-chart'

export function FinancialOverview() {
  const metrics = [
    {
      label: 'Total Assets',
      value: '$124,500',
      change: '+8.2%',
      isPositive: true,
      description: 'Cash, savings, investments',
    },
    {
      label: 'Monthly Income',
      value: '$6,500',
      change: 'Stable',
      isPositive: true,
      description: 'Primary employment',
    },
    {
      label: 'Total Debt',
      value: '$45,000',
      change: '-2.1%',
      isPositive: true,
      description: 'Student loans & mortgage',
    },
    {
      label: 'Net Worth',
      value: '$79,500',
      change: '+10.5%',
      isPositive: true,
      description: 'Assets - Liabilities',
    },
  ]

  return (
    <section id="overview" className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Financial Snapshot</h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Comprehensive overview of your financial health and key metrics
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>

      {/* Overview Chart */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground">12-Month Financial Trend</h3>
            <p className="text-sm text-muted-foreground">Net worth progression over the last year</p>
          </div>
        </div>
        <OverviewChart />
      </Card>

      {/* Financial Health Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Financial Health</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Debt-to-Income Ratio</span>
                <span className="text-sm font-semibold text-primary">58%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: '58%' }}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Healthy range: under 36%</p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Emergency Fund Coverage</span>
                <span className="text-sm font-semibold text-accent">4.2 months</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-accent h-2 rounded-full" style={{ width: '84%' }}></div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">Target: 3-6 months of expenses</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Income Sources</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Primary Employment</span>
              <span className="font-semibold text-foreground">$5,500</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Side Projects</span>
              <span className="font-semibold text-accent">$800</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Investments</span>
              <span className="font-semibold text-accent">$200</span>
            </div>
            <div className="h-px bg-border my-2"></div>
            <div className="flex items-center justify-between text-primary">
              <span className="text-sm font-semibold">Monthly Total</span>
              <span className="font-bold">$6,500</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Expense Breakdown</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Housing</span>
              <span className="font-semibold text-foreground">$2,100</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Food & Utilities</span>
              <span className="font-semibold text-foreground">$1,200</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Transportation</span>
              <span className="font-semibold text-foreground">$600</span>
            </div>
            <div className="h-px bg-border my-2"></div>
            <div className="flex items-center justify-between text-destructive">
              <span className="text-sm font-semibold">Monthly Total</span>
              <span className="font-bold">$3,900</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
