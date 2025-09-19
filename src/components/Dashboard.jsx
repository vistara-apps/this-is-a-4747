import React, { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, AlertCircle, Eye, DollarSign } from 'lucide-react'
import { Card } from './ui/Card'
import { StatDisplay } from './ui/StatDisplay'
import { NewsItem } from './ui/NewsItem'
import { ProjectCard } from './ui/ProjectCard'

export function Dashboard({ user }) {
  const [portfolioData, setPortfolioData] = useState(null)
  const [recentNews, setRecentNews] = useState([])
  const [topProjects, setTopProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [user])

  const loadDashboardData = async () => {
    setLoading(true)
    
    // Simulate API calls with mock data
    setTimeout(() => {
      setPortfolioData({
        totalValue: 12450.80,
        dailyChange: 3.2,
        totalAlerts: 7,
        activeWatchlist: 12
      })

      setRecentNews([
        {
          id: 1,
          title: "Ethereum Layer 2 Scaling Reaches New Milestone",
          source: "CoinDesk",
          publishedAt: "2 hours ago",
          sentimentScore: 0.8,
          potentialImpactScore: 0.9,
          relatedProjects: ["ethereum"]
        },
        {
          id: 2,
          title: "DeFi Protocol Launches Revolutionary Yield Farming",
          source: "The Block",
          publishedAt: "4 hours ago",
          sentimentScore: 0.7,
          potentialImpactScore: 0.8,
          relatedProjects: ["defi"]
        },
        {
          id: 3,
          title: "Major Exchange Lists Promising AI Token",
          source: "CryptoNews",
          publishedAt: "6 hours ago",
          sentimentScore: 0.6,
          potentialImpactScore: 0.7,
          relatedProjects: ["ai"]
        }
      ])

      setTopProjects([
        {
          id: 1,
          name: "AuroraAI",
          symbol: "AURA",
          category: "AI/ML",
          aiAnalysisScore: 0.92,
          blockchain: "Ethereum",
          description: "Next-gen AI protocol for decentralized machine learning"
        },
        {
          id: 2,
          name: "QuantumNet",
          symbol: "QNET",
          category: "Infrastructure",
          aiAnalysisScore: 0.88,
          blockchain: "Solana",
          description: "Quantum-resistant blockchain infrastructure"
        }
      ])

      setLoading(false)
    }, 1000)
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-surface h-24 rounded-lg"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface h-96 rounded-lg"></div>
          <div className="bg-surface h-96 rounded-lg"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-text-primary mb-2">
          Welcome back, {user?.email?.split('@')[0] || 'Crypto Enthusiast'}!
        </h2>
        <p className="text-text-secondary">
          Here's what's happening in your crypto world today.
        </p>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatDisplay
          label="Portfolio Value"
          value={`$${portfolioData?.totalValue.toLocaleString()}`}
          change={portfolioData?.dailyChange}
          variant={portfolioData?.dailyChange > 0 ? 'positive' : 'negative'}
          icon={DollarSign}
        />
        <StatDisplay
          label="Daily Change"
          value={`${portfolioData?.dailyChange > 0 ? '+' : ''}${portfolioData?.dailyChange}%`}
          variant={portfolioData?.dailyChange > 0 ? 'positive' : 'negative'}
          icon={portfolioData?.dailyChange > 0 ? TrendingUp : TrendingDown}
        />
        <StatDisplay
          label="Active Alerts"
          value={portfolioData?.totalAlerts}
          variant="neutral"
          icon={AlertCircle}
        />
        <StatDisplay
          label="Watchlist"
          value={portfolioData?.activeWatchlist}
          variant="neutral"
          icon={Eye}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent News */}
        <Card title="Latest News & Alerts" className="animate-slide-up">
          <div className="space-y-4">
            {recentNews.map((news) => (
              <NewsItem key={news.id} news={news} variant="default" />
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-700">
            <button className="text-primary hover:text-blue-400 text-sm font-medium transition-colors">
              View all news →
            </button>
          </div>
        </Card>

        {/* Top Projects */}
        <Card title="AI-Recommended Projects" className="animate-slide-up">
          <div className="space-y-4">
            {topProjects.map((project) => (
              <ProjectCard key={project.id} project={project} variant="default" />
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-700">
            <button className="text-primary hover:text-blue-400 text-sm font-medium transition-colors">
              Explore project radar →
            </button>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions" className="animate-slide-up">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 text-center bg-surface hover:bg-gray-700 rounded-lg transition-colors border border-gray-700">
            <AlertCircle className="w-6 h-6 mx-auto mb-2 text-accent" />
            <span className="text-sm font-medium">Set Alert</span>
          </button>
          <button className="p-4 text-center bg-surface hover:bg-gray-700 rounded-lg transition-colors border border-gray-700">
            <Eye className="w-6 h-6 mx-auto mb-2 text-primary" />
            <span className="text-sm font-medium">Add to Watchlist</span>
          </button>
          <button className="p-4 text-center bg-surface hover:bg-gray-700 rounded-lg transition-colors border border-gray-700">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-success" />
            <span className="text-sm font-medium">Track Portfolio</span>
          </button>
          <button className="p-4 text-center bg-surface hover:bg-gray-700 rounded-lg transition-colors border border-gray-700">
            <GraduationCap className="w-6 h-6 mx-auto mb-2 text-warning" />
            <span className="text-sm font-medium">Learn</span>
          </button>
        </div>
      </Card>
    </div>
  )
}