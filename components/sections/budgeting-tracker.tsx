'use client'

import { Card } from '@/components/ui/card'
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const budgetData = [
  { category: 'Housing', amount: 2100, budget: 2200, percentage: 95 },
  { category: 'Food & Groceries', amount: 600, budget: 700, percentage: 86 },
  { category: 'Utilities', amount: 200, budget: 250, percentage: 80 },
  { category: 'Transportation', amount: 600, budget: 600, percentage: 100 },
  { category: 'Entertainment', amount: 300, budget: 400, percentage: 75 },
  { category: 'Healthcare', amount: 150, budget: 200, percentage: 75 },
]

const expensePieData = [
  { name: 'Housing', value: 2100, color: 'var(--primary)' },
  { name: 'Transportation', value: 600, color: 'var(--accent)' },
  { name: 'Food & Groceries', value: 600, color: 'var(--chart-2)' },
  { name: 'Entertainment', value: 300, color: 'var(--chart-3)' },
  { name: 'Utilities', value: 200, color: 'var(--chart-4)' },
  { name: 'Healthcare', value: 150, color: 'var(--chart-5)' },
]

const monthlyTrend = [
  { month: 'Jan', spent: 3500, budget: 4000 },
  { month: 'Feb', spent: 3600, budget: 4000 },
  { month: 'Mar', spent: 3450, budget: 4000 },
  { month: 'Apr', spent: 3800, budget: 4000 },
  { month: 'May', spent: 3700, budget: 4000 },
  { month: 'Jun', spent: 3900, budget: 4000 },
  { month: 'Jul', spent: 3650, budget: 4000 },
  { month: 'Aug', spent: 3550, budget: 4000 },
  { month: 'Sep', spent: 3750, budget: 4000 },
  { month: 'Oct', spent: 3400, budget: 4000 },
  { month: 'Nov', spent: 3650, budget: 4000 },
  { month: 'Dec', spent: 3850, budget: 4000 },
]

export function BudgetingTracker() {
  const totalSpent = budgetData.reduce((sum, item) => sum + item.amount, 0)
  const totalBudget = budgetData.reduce((sum, item) => sum + item.budget, 0)
  const budgetRemaining = totalBudget - totalSpent
  const budgetPercentage = (totalSpent / totalBudget) * 100

  return (
    <section id="budgeting" className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Budgeting & Expense Tracking</h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Monitor your spending against budget allocations and identify areas for improvement
        </p>
      </div>

      {/* Budget Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Budget</p>
          <p className="text-3xl font-bold text-foreground">${totalBudget.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Across 6 categories</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Amount Spent</p>
          <p className="text-3xl font-bold text-foreground">${totalSpent.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">{budgetPercentage.toFixed(1)}% of budget</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Remaining Balance</p>
          <p className="text-3xl font-bold text-accent">${budgetRemaining.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Available to spend</p>
        </Card>
      </div>

      {/* Budget Progress */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6">Budget by Category</h3>
        <div className="space-y-4">
          {budgetData.map((item) => (
            <div key={item.category}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">{item.category}</span>
                <span className="text-sm font-semibold text-foreground">
                  ${item.amount} / ${item.budget}
                </span>
              </div>
              <div className="w-full bg-secondary rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all ${
                    item.percentage > 100 ? 'bg-destructive' : 'bg-primary'
                  }`}
                  style={{ width: `${Math.min(item.percentage, 100)}%` }}
                ></div>
              </div>
              <p className={`text-xs mt-1 ${
                item.percentage > 100 ? 'text-destructive' : 'text-accent'
              }`}>
                {item.percentage.toFixed(0)}% spent
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Expense Distribution */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Expense Distribution</h3>
          <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
            <PieChart>
              <Pie
                data={expensePieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {expensePieData.map((entry, index) => (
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

        {/* Monthly Trend */}
        <Card className="p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Monthly Spending Trend</h3>
          <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
            <BarChart data={monthlyTrend} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
              <Bar dataKey="spent" fill="var(--primary)" name="Spent" radius={[8, 8, 0, 0]} />
              <Bar dataKey="budget" fill="var(--secondary)" name="Budget" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Budget Tips */}
      <Card className="p-6 bg-secondary">
        <h3 className="text-lg font-semibold text-foreground mb-4">💡 Budgeting Tips</h3>
        <ul className="space-y-3">
          <li className="flex gap-3">
            <span className="font-bold text-primary">1.</span>
            <span className="text-sm text-foreground">
              <strong>50/30/20 Rule:</strong> Allocate 50% to needs, 30% to wants, and 20% to savings.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">2.</span>
            <span className="text-sm text-foreground">
              <strong>Track Every Dollar:</strong> Monitor all expenses to understand spending patterns.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">3.</span>
            <span className="text-sm text-foreground">
              <strong>Review Monthly:</strong> Adjust budgets based on actual spending and life changes.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="font-bold text-primary">4.</span>
            <span className="text-sm text-foreground">
              <strong>Build in Flexibility:</strong> Allow for unexpected expenses without derailing your budget.
            </span>
          </li>
        </ul>
      </Card>
    </section>
  )
}
