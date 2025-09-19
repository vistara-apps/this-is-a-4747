import React from 'react'

export function Card({ title, children, className = '', ...props }) {
  return (
    <div className={`card p-6 ${className}`} {...props}>
      {title && (
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          {title}
        </h3>
      )}
      {children}
    </div>
  )
}