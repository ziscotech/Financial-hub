import { Card } from '@/components/ui/card'

const strategies = [
  {
    title: 'Emergency Fund',
    description: 'Build a safety net covering 3-6 months of living expenses',
    status: 'On Track',
    progress: 93,
    tips: [
      'Keep funds in high-yield savings accounts',
      'Aim for $23,500 total (4.2 months)',
      'Review and adjust annually',
    ],
  },
  {
    title: 'Retirement Planning',
    description: 'Maximize contributions to 401(k), IRA, and other retirement accounts',
    status: 'Moderate',
    progress: 65,
    tips: [
      'Contribute 15% of gross income to retirement',
      'Take advantage of employer matching',
      'Diversify across stock and bond funds',
    ],
  },
  {
    title: 'Insurance Coverage',
    description: 'Maintain adequate health, life, and disability insurance',
    status: 'Good',
    progress: 85,
    tips: [
      'Review life insurance annually',
      'Disability coverage should be 60-70% of income',
      'Consider umbrella policy for additional protection',
    ],
  },
  {
    title: 'Tax Optimization',
    description: 'Minimize tax burden through strategic planning',
    status: 'Needs Attention',
    progress: 40,
    tips: [
      'Maximize tax-advantaged retirement accounts',
      'Consider tax-loss harvesting in investments',
      'Track deductible business expenses',
    ],
  },
]

const lifeGoals = [
  {
    goal: 'Home Purchase',
    targetAmount: 50000,
    saved: 35000,
    timeline: '2 years',
    monthlyContribution: 625,
  },
  {
    goal: 'Vacation Fund',
    targetAmount: 8000,
    saved: 4500,
    timeline: '1 year',
    monthlyContribution: 292,
  },
  {
    goal: 'Education Fund',
    targetAmount: 30000,
    saved: 12000,
    timeline: '5 years',
    monthlyContribution: 300,
  },
  {
    goal: 'Retirement',
    targetAmount: 1500000,
    saved: 180000,
    timeline: '30 years',
    monthlyContribution: 3500,
  },
]

export function FinancialStrategies() {
  return (
    <section id="planning" className="space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Financial Planning & Strategies</h2>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">
          Long-term strategies and goals to build financial security and achieve life objectives
        </p>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {strategies.map((strategy) => (
          <Card key={strategy.title} className="p-6">
            <div className="space-y-4">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-foreground">{strategy.title}</h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    strategy.status === 'On Track' ? 'bg-accent text-accent-foreground' :
                    strategy.status === 'Good' ? 'bg-primary text-primary-foreground' :
                    strategy.status === 'Moderate' ? 'bg-secondary text-secondary-foreground' :
                    'bg-destructive text-destructive-foreground'
                  }`}>
                    {strategy.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{strategy.description}</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Progress</span>
                  <span className="text-sm font-semibold text-foreground">{strategy.progress}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div
                    className="h-2 bg-primary rounded-full transition-all"
                    style={{ width: `${strategy.progress}%` }}
                  ></div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground mb-2">Key Actions:</p>
                <ul className="space-y-1">
                  {strategy.tips.map((tip, idx) => (
                    <li key={idx} className="text-xs text-foreground flex gap-2">
                      <span className="text-primary">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Life Goals */}
      <div>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Life Goals & Milestones</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {lifeGoals.map((goal) => {
            const progress = (goal.saved / goal.targetAmount) * 100
            return (
              <Card key={goal.goal} className="p-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{goal.goal}</h4>
                    <p className="text-sm text-muted-foreground">Target timeline: {goal.timeline}</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        ${goal.saved.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                      </span>
                      <span className="text-sm font-semibold text-accent">{progress.toFixed(0)}%</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-3">
                      <div
                        className="h-3 bg-accent rounded-full transition-all"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="bg-secondary rounded p-3">
                    <p className="text-xs text-muted-foreground mb-1">Monthly contribution needed:</p>
                    <p className="text-lg font-bold text-primary">${goal.monthlyContribution.toLocaleString()}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Comprehensive Planning Guide */}
      <Card className="p-4 sm:p-8 bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20">
        <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">🎯 Comprehensive Financial Planning Guide</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Time Horizon 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📅</span>
              <h4 className="text-lg font-semibold text-foreground">Short-Term (0-3 years)</h4>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Build emergency fund to 6 months</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Pay off high-interest credit cards</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Save for near-term goals (vacation, car)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Review and optimize insurance coverage</span>
              </li>
            </ul>
          </div>

          {/* Time Horizon 2 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📊</span>
              <h4 className="text-lg font-semibold text-foreground">Medium-Term (3-10 years)</h4>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <span className="text-accent">→</span>
                <span>Purchase primary residence</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">→</span>
                <span>Maximize retirement contributions</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">→</span>
                <span>Build investment portfolio</span>
              </li>
              <li className="flex gap-2">
                <span className="text-accent">→</span>
                <span>Plan for education expenses</span>
              </li>
            </ul>
          </div>

          {/* Time Horizon 3 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏆</span>
              <h4 className="text-lg font-semibold text-foreground">Long-Term (10+ years)</h4>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Achieve complete debt freedom</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Build substantial investment portfolio</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Plan for retirement (age 62+)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-primary">→</span>
                <span>Create estate plan and will</span>
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Action Items */}
      <Card className="p-4 sm:p-6 border-2 border-accent">
        <h3 className="text-lg font-semibold text-foreground mb-4">📋 Priority Action Items</h3>
        <div className="space-y-3">
          <div className="flex gap-3 pb-3 border-b border-border">
            <input type="checkbox" className="w-5 h-5 rounded border-border accent-accent" defaultChecked />
            <div>
              <p className="font-semibold text-foreground">Increase retirement contributions to 15% of income</p>
              <p className="text-xs text-muted-foreground">Target: Add $400/month (deadline: next payroll)</p>
            </div>
          </div>
          <div className="flex gap-3 pb-3 border-b border-border">
            <input type="checkbox" className="w-5 h-5 rounded border-border accent-accent" />
            <div>
              <p className="font-semibold text-foreground">Schedule quarterly financial review</p>
              <p className="text-xs text-muted-foreground">Review goals, rebalance portfolio, adjust budget</p>
            </div>
          </div>
          <div className="flex gap-3 pb-3 border-b border-border">
            <input type="checkbox" className="w-5 h-5 rounded border-border accent-accent" />
            <div>
              <p className="font-semibold text-foreground">Refinance student loans</p>
              <p className="text-xs text-muted-foreground">Target: Reduce rate by 1-2% (save $200-400/month)</p>
            </div>
          </div>
          <div className="flex gap-3">
            <input type="checkbox" className="w-5 h-5 rounded border-border accent-accent" />
            <div>
              <p className="font-semibold text-foreground">Meet with financial advisor</p>
              <p className="text-xs text-muted-foreground">Review investment strategy and tax planning</p>
            </div>
          </div>
        </div>
      </Card>
    </section>
  )
}
