# Personal Finance Snapshot

A comprehensive personal finance dashboard designed to help you understand your overall financial health and make informed decisions across all areas of money management.

**Created by:** Isaac Ezekiel

---

## Overview

Personal Finance Snapshot is a professional financial management tool that consolidates key financial metrics, budgeting tools, investment tracking, debt management, and strategic financial planning all in one beautiful, responsive dashboard.

Whether you're just starting your financial journey or optimizing an existing strategy, this application provides the insights and actionable strategies you need to take control of your finances.

---

## Features

### 📊 Financial Snapshot
- **Key Metrics Dashboard** - At-a-glance view of:
  - Total Assets & Net Worth
  - Monthly Income & Expenses
  - Total Debt Outstanding
  - Net Worth Trend (12-month visualization)
  
- **Financial Health Summary** - Three-part analysis:
  - Income Health Score with status indicators
  - Expense Ratio analysis (spending relative to income)
  - Debt-to-Income ratio assessment
  
- **Income vs. Expense Breakdown** - Visual pie chart showing how your money flows

---

### 💰 Budgeting & Expense Tracking
- **Budget Performance Cards** - See at a glance:
  - Total Budget Allocation
  - Current Spending
  - Remaining Budget
  
- **Expense Distribution Chart** - Visual breakdown by category:
  - Housing & Utilities
  - Food & Dining
  - Transportation
  - Entertainment
  - Healthcare & Personal
  - Savings & Investments
  
- **Monthly Spending Trend** - 12-month line chart showing spending patterns and trends

- **Smart Budgeting Tips** - Actionable strategies:
  - 50/30/20 Budget Rule
  - Zero-Based Budgeting
  - Category Auditing
  - Seasonal Budget Adjustments

---

### 💎 Savings & Investments
- **Emergency Fund Tracking** - Monitor your safety net:
  - Current savings amount
  - Goal target
  - Months of expenses covered
  
- **Savings Growth Chart** - 12-month visualization of how your savings are accumulating

- **Investment Portfolio** - Diversified allocation across:
  - Stocks (40%)
  - Bonds (25%)
  - Index Funds (20%)
  - Real Estate (15%)
  
- **Smart Savings Strategies**:
  - Automated savings plans
  - High-yield savings accounts
  - Dollar-cost averaging
  - Tax-advantaged accounts (401k, IRA, HSA)
  - Real estate investment strategies

---

### 🚫 Debt Management & Planning
- **Debt Summary** - Overview of:
  - Total Debt Amount
  - Weighted Average Interest Rate
  - Monthly Debt Payments
  
- **Detailed Loan Tracking Table** showing:
  - Loan type and name
  - Current balance
  - Interest rate
  - Monthly payment
  - Payoff date projection
  
- **Debt Payoff Projection** - Visual timeline showing when you'll be debt-free

- **Principal vs. Interest Chart** - See how much of each payment goes toward principal vs. interest

- **Debt Management Strategies**:
  - Avalanche Method (highest interest first)
  - Snowball Method (smallest balance first)
  - Debt Consolidation strategies
  - Refinancing opportunities

---

### 🎯 Financial Planning & Strategies
- **Planning Horizons**:
  - Short-term (1-2 years)
  - Medium-term (3-5 years)
  - Long-term (5+ years)
  
- **Life Goals & Milestones** with progress tracking:
  - Home Purchase ($250,000 - 15% saved)
  - Vacation Fund ($5,000 - 40% saved)
  - Education Fund ($50,000 - 30% saved)
  - Retirement Fund ($500,000 - 25% saved)
  
- **Comprehensive Financial Planning Guide** covering:
  - **Budgeting Fundamentals** - Setting up and maintaining budgets
  - **Saving Strategies** - Building emergency funds and long-term savings
  - **Investment Basics** - Understanding asset allocation and diversification
  - **Debt Reduction** - Strategies for paying off debt faster
  - **Tax Optimization** - Minimizing tax burden through smart strategies
  - **Insurance Planning** - Protecting your wealth with proper coverage
  - **Retirement Planning** - Building long-term wealth for retirement
  - **Estate Planning** - Protecting your legacy
  - **Income Growth** - Strategies to increase earning potential

- **Action Items** - Priority list of financial tasks to complete

---

## Design & User Experience

### Responsive Design
- **Mobile-first approach** - Optimized for 320px screens and up
- **Responsive breakpoints** - Smooth scaling from mobile → tablet → desktop
- **Touch-friendly interface** - Large buttons and tap targets for mobile users
- **Readable text** - Optimized font sizes and line heights at all breakpoints

### Visual Design
- **Professional color palette** - Blue and teal primary colors with neutral accents
- **Clear hierarchy** - Typography and spacing guide user attention
- **Interactive charts** - Recharts visualizations for data insights
- **Consistent spacing** - Tailwind CSS utility classes for uniform design

### Navigation
- **Sticky header** - Quick access to settings and export
- **Sticky navigation tabs** - Jump to any section instantly
- **Semantic layout** - Clear information architecture

---

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Data Visualization**: Recharts
- **Language**: TypeScript
- **Icons**: Emoji icons for visual clarity

---

## Getting Started

### Installation

1. **Clone the repository or download the code**
   ```bash
   git clone <repository-url>
   cd personal-finance-snapshot
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:3000`

### Usage

1. **Review Your Financial Snapshot** - Start at the top to see your overall financial health
2. **Track Your Budget** - Monitor spending against allocated budgets
3. **Monitor Savings & Investments** - Track growth of your wealth-building efforts
4. **Manage Debt** - Review payoff projections and debt strategies
5. **Plan Ahead** - Set goals and review long-term financial strategies

---

## Sample Data

This application comes preloaded with realistic sample financial data to demonstrate features:

- **Monthly Income**: $6,500
- **Monthly Expenses**: $4,200
- **Total Assets**: $185,000
- **Total Debt**: $85,000
- **Net Worth**: $100,000

All numbers, categories, and projections are for educational purposes and should be customized to reflect your actual financial situation.

---

## Key Metrics Explained

### Net Worth
Total Assets - Total Liabilities = Your net worth. This is your overall financial position.

### Debt-to-Income Ratio
(Total Monthly Debt Payments ÷ Total Monthly Income) × 100 = Percentage
- Ideal: Below 36%
- Acceptable: 36-43%
- Concerning: Above 43%

### Expense Ratio
(Total Monthly Expenses ÷ Total Monthly Income) × 100 = Percentage
- Healthy: Below 70% (leaves 30% for savings/investments)
- Tight: 70-90% (limited savings opportunity)
- Critical: Above 90% (unsustainable)

### Emergency Fund Months
Total Emergency Fund ÷ Average Monthly Expenses = Number of months covered
- Target: 3-6 months of expenses
- Minimum: 1-2 months

---

## Financial Planning Tips

### Short-term (1-2 years)
- Build emergency fund
- Pay off high-interest debt
- Create or refine your budget

### Medium-term (3-5 years)
- Increase retirement contributions
- Build taxable investment accounts
- Pay down principal debt

### Long-term (5+ years)
- Build substantial investment portfolio
- Plan for major purchases
- Optimize taxes through long-term strategies
- Plan for retirement lifestyle

---

## Disclaimer

**Educational Use Only**: This application is designed for educational and informational purposes to help you understand personal finance concepts. It is not financial advice.

**Not a Substitute for Professional Advice**: For personalized financial guidance, consult with a qualified financial advisor, tax professional, or accountant.

**No Guarantees**: Financial projections and estimates are based on sample data and assumptions. Actual results may vary significantly.

**Use Responsibly**: The information provided is meant to support your financial literacy and planning, not to replace professional judgment.

---

## Future Enhancements

Potential features for future versions:
- Real data integration with bank APIs
- Custom goal creation and tracking
- Expense categorization automation
- Monthly/yearly financial reports
- Mobile app version
- Multi-user household finance tracking
- Budget vs. actual performance analysis
- Investment performance tracking
- Tax optimization recommendations
- Cash flow forecasting

---

## Support & Contact

For questions or feedback about this application:
- Review the comprehensive guides and tips throughout the dashboard
- Check the Financial Planning Guide for strategic advice
- Consult professional financial advisors for personalized guidance

---

## License

This project is provided as-is for educational purposes.

---

**Created by Isaac Ezekiel**  
A comprehensive tool for understanding and optimizing your personal finances.

---

## Quick Start Guide

1. **Assess Your Current State** - Look at your Financial Snapshot to understand your starting point
2. **Set Goals** - Use the Life Goals section to define what you want to achieve
3. **Create a Budget** - Review budgeting tips and set allocations for each category
4. **Monitor Progress** - Check back regularly to track improvement
5. **Adjust & Optimize** - Use the strategies provided to enhance your financial health

Good luck on your financial journey!
