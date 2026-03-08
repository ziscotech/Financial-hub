'use client'

import { Card } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'

const debtBreakdown = [
  { name: 'Student Loans', balance: 25000, monthlyPayment: 450, interestRate: 5.5, yearsRemaining: 10 },
  { name: 'Mortgage', balance: 18000, monthlyPayment: 1200, interestRate: 3.8, yearsRemaining: 28 },
  { name: 'Car Loan', balance: 2000, monthlyPayment: 180, interestRate: 4.2, yearsRemaining: 1.5 },
]

const payoffProjection = [
  { month: 'Now', debt: 45000 },
  { month: 'Yr 1', debt: 43500 },
  { month: 'Yr 2', debt: 41800 },
  { month: 'Yr 3', debt: 39900 },
  { month: 'Yr 4', debt: 37800 },
  { month: 'Yr 5', debt: 35400 },
  { month: 'Yr 10', debt: 22000 },
  { month: 'Yr 15', debt: 10000 },
  { month: 'Yr 20', debt: 2000 },
]

const monthlyDebtPayment = [
  { month: 'Jan', payment: 1830, principal: 850, interest: 980 },
  { month: 'Feb', payment: 1830, principal: 860, interest: 970 },
  { month: 'Mar', payment: 1830, principal: 875, interest: 955 },
  { month: 'Apr', payment: 1830, principal: 890, interest: 940 },
  { month: 'May', payment: 1830, principal: 905, interest: 925 },
  { month: 'Jun', payment: 1830, principal: 920, interest: 910 },
  { month: 'Jul', payment: 1830, principal: 935, interest: 895 },
  { month: 'Aug', payment: 1830, principal: 950, interest: 880 },
  { month: 'Sep', payment: 1830, principal: 965, interest: 865 },
  { month: 'Oct', payment: 1830, principal: 980, interest: 850 },
  { month: 'Nov', payment: 1830, principal: 995, interest: 835 },
  { month: 'Dec', payment: 1830, principal: 1010, interest: 820 },
]

export function DebtPlanning() {
  const totalDebt = 45000
  const totalMonthlyPayment = 1830
  const totalInterestPaid = 11500

  return (
    <section id="debt" className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Debt Management & Planning</h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Manage and strategize debt payoff to improve financial health and reduce interest costs
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Debt</p>
          <p className="text-3xl font-bold text-destructive">${totalDebt.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">3 active loans</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Monthly Payment</p>
          <p className="text-3xl font-bold text-foreground">${totalMonthlyPayment.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">All loans combined</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Interest (Lifetime)</p>
          <p className="text-3xl font-bold text-destructive">${totalInterestPaid.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">If paid on schedule</p>
        </Card>
      </div>

      {/* Debt Breakdown Table */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Active Loans & Debt Details</h3>
        <div className="overflow-x-auto -mx-4 sm:-mx-6 px-4 sm:px-6">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground">Loan Type</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Balance</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Monthly Payment</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Interest Rate</th>
                <th className="text-right py-3 px-4 font-semibold text-foreground">Time Remaining</th>
              </tr>
            </thead>
            <tbody>
              {debtBreakdown.map((debt) => (
                <tr key={debt.name} className="border-b border-border hover:bg-secondary transition">
                  <td className="py-3 px-4 text-foreground font-medium">{debt.name}</td>
                  <td className="py-3 px-4 text-right text-foreground">${debt.balance.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-foreground">${debt.monthlyPayment.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-destructive">{debt.interestRate}%</td>
                  <td className="py-3 px-4 text-right text-foreground">{debt.yearsRemaining} years</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payoff Projection */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Debt Payoff Projection (Current Schedule)</h3>
        <ResponsiveContainer width="100%" height={250} className="sm:h-[350px]">
          <LineChart data={payoffProjection} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
            <Line 
              type="monotone" 
              dataKey="debt" 
              stroke="var(--destructive)" 
              strokeWidth={2}
              dot={{ fill: 'var(--destructive)', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-sm text-muted-foreground mt-4">
          Projected debt-free date: 28 years from now (at current payment rate)
        </p>
      </Card>

      {/* Principal vs Interest */}
      <Card className="p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Principal vs Interest Payments</h3>
        <ResponsiveContainer width="100%" height={250} className="sm:h-[300px]">
          <BarChart data={monthlyDebtPayment} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
            <Legend />
            <Bar dataKey="principal" fill="var(--primary)" name="Principal" radius={[8, 8, 0, 0]} />
            <Bar dataKey="interest" fill="var(--destructive)" name="Interest" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Debt Strategies */}
      <Card className="p-4 sm:p-6 bg-secondary">
        <h3 className="text-lg font-semibold text-foreground mb-4">📊 Debt Management Strategies</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">Debt Snowball Method</h4>
            <p className="text-sm text-foreground">Pay smallest debts first for psychological wins, then roll payments into larger debts.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Debt Avalanche Method</h4>
            <p className="text-sm text-foreground">Target highest interest rates first to minimize total interest paid over time.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Refinancing</h4>
            <p className="text-sm text-foreground">Lower interest rates through refinancing to reduce monthly payments and total interest.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Consolidation</h4>
            <p className="text-sm text-foreground">Combine multiple loans into one for simpler management and potentially better rates.</p>
          </div>
        </div>
      </Card>

      {/* Key Recommendations */}
      <Card className="p-4 sm:p-6 border-2 border-primary">
        <h3 className="text-lg font-semibold text-foreground mb-4">💡 Personalized Recommendations</h3>
        <ul className="space-y-3">
          <li className="flex gap-3">
            <span className="text-primary font-bold">✓</span>
            <span className="text-sm text-foreground">
              Your debt-to-income ratio is 58%, which is above the recommended 36%. Consider increasing payments or looking into refinancing options.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-primary font-bold">✓</span>
            <span className="text-sm text-foreground">
              The car loan at $2,000 has the shortest timeline (1.5 years). Focus remaining funds here for a quick win.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">✓</span>
            <span className="text-sm text-foreground">
              Student loans represent 56% of your total debt. Explore income-driven repayment plans or refinancing through private lenders.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="text-accent font-bold">✓</span>
            <span className="text-sm text-foreground">
              By increasing payments by 15% ($274/month), you could be debt-free in 20 years instead of 28 years, saving ~$15,000 in interest.
            </span>
          </li>
        </ul>
      </Card>
    </section>
  )
}
