import React from 'react'

export function StatDisplay({ label, value, change, variant = 'neutral', icon: Icon }) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'positive':
        return 'text-success'
      case 'negative':
        return 'text-error'
      default:
        return 'text-text-primary'
    }
  }

  return (
    <div className="card p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-text-secondary text-sm font-medium">{label}</span>
        {Icon && <Icon className="w-5 h-5 text-accent" />}
      </div>
      
      <div className="flex items-end justify-between">
        <span className={`text-2xl font-bold ${getVariantStyles()}`}>
          {value}
        </span>
        
        {change !== undefined && (
          <span className={`text-sm font-medium ${getVariantStyles()}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
        )}
      </div>
    </div>
  )
}