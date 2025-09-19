import React from 'react'
import { ExternalLink, TrendingUp, TrendingDown } from 'lucide-react'
import { AlertBadge } from './AlertBadge'

export function NewsItem({ news, variant = 'default', showSummary = false, showImpact = false }) {
  const getImpactColor = (score) => {
    if (score >= 0.8) return 'text-error'
    if (score >= 0.6) return 'text-warning'
    return 'text-success'
  }

  const getSentimentIcon = (score) => {
    return score > 0.6 ? TrendingUp : TrendingDown
  }

  return (
    <div className={`p-4 border border-gray-700 rounded-lg hover:border-gray-600 transition-colors ${
      variant === 'highlighted' ? 'bg-surface' : 'bg-bg'
    }`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-text-secondary text-sm">{news.source}</span>
            <span className="text-text-secondary text-sm">•</span>
            <span className="text-text-secondary text-sm">{news.publishedAt}</span>
            
            {showImpact && (
              <>
                <AlertBadge variant={news.potentialImpactScore >= 0.8 ? 'danger' : news.potentialImpactScore >= 0.6 ? 'warning' : 'success'}>
                  Impact: {Math.round(news.potentialImpactScore * 100)}%
                </AlertBadge>
              </>
            )}
          </div>
          
          <h4 className="font-semibold text-text-primary mb-2 hover:text-primary cursor-pointer transition-colors">
            {news.title}
          </h4>
          
          {showSummary && news.summary && (
            <p className="text-text-secondary text-sm mb-2 line-clamp-2">
              {news.summary}
            </p>
          )}

          {showImpact && news.impact && (
            <div className="bg-bg border border-gray-700 rounded p-2 mb-2">
              <p className="text-sm text-text-secondary">
                <strong className="text-accent">AI Impact Analysis:</strong> {news.impact}
              </p>
            </div>
          )}

          {news.relatedProjects && news.relatedProjects.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {news.relatedProjects.map(project => (
                <span key={project} className="px-2 py-1 bg-surface rounded text-xs text-text-secondary uppercase">
                  {project}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {React.createElement(getSentimentIcon(news.sentimentScore), {
            className: `w-4 h-4 ${news.sentimentScore > 0.6 ? 'text-success' : 'text-error'}`
          })}
          <ExternalLink className="w-4 h-4 text-text-secondary hover:text-text-primary cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  )
}