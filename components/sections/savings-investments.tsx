'use client'

import { Card } from '@/components/ui/card'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const savingsData = [
  { month: 'Jan', amount: 8500 },
  { month: 'Feb', amount: 9200 },
  { month: 'Mar', amount: 10100 },
  { month: 'Apr', amount: 11500 },
  { month: 'May', amount: 12800 },
  { month: 'Jun', amount: 14200 },
  { month: 'Jul', amount: 15100 },
  { month: 'Aug', amount: 16500 },
  { month: 'Sep', amount: 17800 },
  { month: 'Oct', amount: 19100 },
  { month: 'Nov', amount: 20500 },
  { month: 'Dec', amount: 22000 },
]

const investmentPortfolio = [
  { name: 'Stocks', value: 35000, color: 'var(--primary)' },
  { name: 'Bonds', value: 20000, color: 'var(--accent)' },
  { name: 'Index Funds', value: 25000, color: 'var(--chart-2)' },
  { name: 'Real Estate', value: 30000, color: 'var(--chart-4)' },
]

const investmentBreakdown = [
  { category: 'Stocks', amount: 35000, percentage: 32, return: '+12.5%' },
  { category: 'Bonds', amount: 20000, percentage: 18, return: '+3.2%' },
  { category: 'Index Funds', amount: 25000, percentage: 23, return: '+8.1%' },
  { category: 'Real Estate', amount: 30000, percentage: 27, return: '+5.8%' },
]

const emergencyFundData = [
  { category: 'Liquid Savings', amount: 22000 },
  { category: 'Money Market', amount: 5000 },
]

export function SavingsInvestments() {
  const totalSavings = 22000
  const emergencyFundTarget = 23500
  const emergencyFundPercentage = (totalSavings / emergencyFundTarget) * 100
  const totalInvested = 110000
  const totalPortfolioReturn = 29.6

  return (
    <section id="savings" className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Savings & Investments</h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Build wealth through strategic savings and diversified investment portfolio management
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Savings</p>
          <p className="text-3xl font-bold text-foreground">${totalSavings.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">4.2 months of expenses</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Invested</p>
          <p className="text-3xl font-bold text-accent">${totalInvested.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Across 4 asset classes</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Portfolio Return</p>
          <p className="text-3xl font-bold text-accent">+{totalPortfolioReturn}%</p>
          <p className="text-xs text-muted-foreground mt-2">Year-to-date performance</p>
        </Card>
      </div>

      {/* Emergency Fund */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Emergency Fund Status</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">Current Balance: ${totalSavings.toLocaleString()}</span>
              <span className="text-sm font-medium text-accent">Target: ${emergencyFundTarget.toLocaleString()}</span>
            </div>
            <div className="w-full bg-secondary rounded-full h-4 overflow-hidden">
              <div
                className="h-4 bg-accent rounded-full transition-all"
                style={{ width: `${Math.min(emergencyFundPercentage, 100)}%` }}
              ></div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {emergencyFundPercentage.toFixed(1)}% complete - ${(emergencyFundTarget - totalSavings).toLocaleString()} more needed
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Liquid Savings</p>
              <p className="text-lg font-semibold text-foreground">$22,000</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Money Market Account</p>
              <p className="text-lg font-semibold text-accent">$5,000</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Savings Trend Chart */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">12-Month Savings Growth</h3>
        <ResponsiveContainer width="100%" height={250} className="sm:h-[350px]">
          <AreaChart data={savingsData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" stroke="var(--muted-foreground)" />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: `1px solid var(--border)`,
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Area 
              type="monotone" 
              dataKey="amount" 
              stroke="var(--primary)" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorAmount)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Investment Portfolio */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Portfolio Breakdown */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Investment Portfolio</h3>
          <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
            <PieChart>
              <Pie
                data={investmentPortfolio}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value.toLocaleString()}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {investmentPortfolio.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: `1px solid var(--border)`,
                  borderRadius: '0.5rem',
                }}
                labelStyle={{ color: 'var(--foreground)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Asset Allocation */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Asset Allocation & Returns</h3>
          <div className="space-y-4">
            {investmentBreakdown.map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{item.category}</span>
                  <span className="text-sm font-semibold text-accent">{item.return}</span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted-foreground">${item.amount.toLocaleString()}</span>
                  <span className="text-xs text-muted-foreground">{item.percentage}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="h-2 bg-primary rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Investment Strategies */}
      <Card className="p-4 sm:p-6 bg-secondary">
        <h3 className="text-lg font-semibold text-foreground mb-4">💰 Smart Savings & Investment Strategies</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">Automated Savings</h4>
            <p className="text-sm text-foreground">Set up automatic transfers to savings accounts on payday to ensure consistent saving habits.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Dollar-Cost Averaging</h4>
            <p className="text-sm text-foreground">Invest fixed amounts regularly to reduce the impact of market volatility on your portfolio.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Diversification</h4>
            <p className="text-sm text-foreground">Spread investments across different asset classes to minimize risk and optimize returns.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Rebalancing</h4>
            <p className="text-sm text-foreground">Review your portfolio quarterly and rebalance to maintain your target asset allocation.</p>
          </div>
        </div>
      </Card>
    </section>
  )
}
