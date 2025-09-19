import React from 'react'

export function AlertBadge({ children, variant = 'info' }) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'alert-success'
      case 'warning':
        return 'alert-warning'
      case 'danger':
        return 'alert-danger'
      default:
        return 'alert-info'
    }
  }

  return (
    <span className={getVariantClasses()}>
      {children}
    </span>
  )
}