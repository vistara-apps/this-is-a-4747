import React from 'react'
import { Star, ExternalLink, Eye, EyeOff, TrendingUp, Users, Code, Heart } from 'lucide-react'
import { AlertBadge } from './AlertBadge'

export function ProjectCard({ project, variant = 'default', isWatched = false, onToggleWatchlist }) {
  const getScoreColor = (score) => {
    if (score >= 0.9) return 'text-success'
    if (score >= 0.8) return 'text-warning'
    return 'text-text-secondary'
  }

  const getScoreLabel = (score) => {
    if (score >= 0.9) return 'Excellent'
    if (score >= 0.8) return 'Good'
    if (score >= 0.7) return 'Fair'
    return 'Low'
  }

  return (
    <div className={`card transition-all hover:shadow-lg ${
      variant === 'detailed' ? 'p-6' : 'p-4'
    }`}>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-bold text-text-primary">{project.name}</h3>
          <span className="text-text-secondary font-mono text-sm">({project.symbol})</span>
        </div>
        
        <div className="flex items-center gap-2">
          <AlertBadge variant="info">{project.category}</AlertBadge>
          {onToggleWatchlist && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onToggleWatchlist()
              }}
              className={`p-1 rounded transition-colors ${
                isWatched 
                  ? 'text-accent hover:text-orange-400' 
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              {isWatched ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>

      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {project.description}
      </p>

      {/* AI Analysis Score */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs text-text-secondary uppercase tracking-wide">AI Analysis Score</span>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-lg font-bold ${getScoreColor(project.aiAnalysisScore)}`}>
              {Math.round(project.aiAnalysisScore * 100)}
            </span>
            <span className={`text-sm ${getScoreColor(project.aiAnalysisScore)}`}>
              {getScoreLabel(project.aiAnalysisScore)}
            </span>
          </div>
        </div>
        
        <div className="text-right">
          <span className="text-xs text-text-secondary">Blockchain</span>
          <div className="text-sm font-medium text-text-primary">{project.blockchain}</div>
        </div>
      </div>

      {/* Detailed Metrics for detailed variant */}
      {variant === 'detailed' && project.metrics && (
        <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-bg rounded border border-gray-700">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            <div>
              <div className="text-xs text-text-secondary">Community</div>
              <div className="text-sm font-medium text-text-primary">+{project.metrics.communityGrowth}%</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-accent" />
            <div>
              <div className="text-xs text-text-secondary">Tech Score</div>
              <div className="text-sm font-medium text-text-primary">{project.metrics.techInnovation}/100</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <div>
              <div className="text-xs text-text-secondary">Team</div>
              <div className="text-sm font-medium text-text-primary">{project.metrics.teamStrength}/100</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-error" />
            <div>
              <div className="text-xs text-text-secondary">Sentiment</div>
              <div className="text-sm font-medium text-text-primary">{Math.round(project.metrics.marketSentiment * 100)}%</div>
            </div>
          </div>
        </div>
      )}

      {/* Tags */}
      {project.tags && (
        <div className="flex flex-wrap gap-1 mb-3">
          {project.tags.slice(0, 4).map(tag => (
            <span key={tag} className="px-2 py-1 bg-surface rounded text-xs text-text-secondary">
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2 py-1 bg-surface rounded text-xs text-text-secondary">
              +{project.tags.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-700">
        <div className="text-xs text-text-secondary">
          Launch: {project.launchDate}
        </div>
        
        <div className="flex items-center gap-2">
          {project.websiteUrl && (
            <button className="p-1 text-text-secondary hover:text-text-primary transition-colors">
              <ExternalLink className="w-4 h-4" />
            </button>
          )}
          <button className="text-primary hover:text-blue-400 text-sm font-medium transition-colors">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}