'use client'

import { useState } from 'react'

const navItems = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'budgeting', label: 'Budgeting', icon: '💰' },
  { id: 'savings', label: 'Savings & Investments', icon: '📈' },
  { id: 'debt', label: 'Debt Management', icon: '📋' },
  { id: 'planning', label: 'Financial Planning', icon: '🎯' },
]

export function Navigation() {
  const [activeNav, setActiveNav] = useState('overview')

  return (
    <nav className="bg-card border-b border-border sticky top-16 sm:top-20 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 sm:gap-8 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`py-3 sm:py-4 px-2 sm:px-3 border-b-2 transition-all whitespace-nowrap text-xs sm:text-sm ${
                activeNav === item.id
                  ? 'border-primary text-primary font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              <span className="mr-1 sm:mr-2">{item.icon}</span>
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sm:hidden">{item.label.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
