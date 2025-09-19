import React, { useState, useEffect } from 'react'
import { Filter, Search, Star, TrendingUp } from 'lucide-react'
import { Card } from './ui/Card'
import { NewsItem } from './ui/NewsItem'
import { AlertBadge } from './ui/AlertBadge'

export function NewsFeeds({ user }) {
  const [news, setNews] = useState([])
  const [filteredNews, setFilteredNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadNews()
  }, [user])

  useEffect(() => {
    filterNews()
  }, [news, activeFilter, searchTerm])

  const loadNews = async () => {
    setLoading(true)
    
    // Simulate API call with mock news data
    setTimeout(() => {
      const mockNews = [
        {
          id: 1,
          title: "Ethereum Merge Anniversary: Layer 2 Adoption Surges 300%",
          source: "CoinDesk",
          publishedAt: "1 hour ago",
          sentimentScore: 0.9,
          potentialImpactScore: 0.95,
          relatedProjects: ["ethereum", "arbitrum", "optimism"],
          category: "technology",
          summary: "One year after the Ethereum Merge, Layer 2 solutions show unprecedented growth with total value locked increasing by 300%.",
          impact: "High positive impact expected on ETH and L2 tokens"
        },
        {
          id: 2,
          title: "SEC Clarifies DeFi Regulation Framework",
          source: "The Block",
          publishedAt: "3 hours ago",
          sentimentScore: 0.6,
          potentialImpactScore: 0.8,
          relatedProjects: ["uniswap", "compound", "aave"],
          category: "regulation",
          summary: "Securities and Exchange Commission releases new guidelines for decentralized finance protocols and governance tokens.",
          impact: "Mixed impact on DeFi tokens pending further clarity"
        },
        {
          id: 3,
          title: "AI-Powered Trading Bot Generates 2000% Returns",
          source: "CryptoNews",
          publishedAt: "5 hours ago",
          sentimentScore: 0.8,
          potentialImpactScore: 0.7,
          relatedProjects: ["fetch", "singularitynet", "ocean"],
          category: "ai",
          summary: "Revolutionary AI trading algorithm demonstrates exceptional performance in volatile crypto markets.",
          impact: "Positive momentum for AI-focused crypto projects"
        },
        {
          id: 4,
          title: "Major Bank Announces Bitcoin Treasury Strategy",
          source: "Reuters",
          publishedAt: "8 hours ago",
          sentimentScore: 0.85,
          potentialImpactScore: 0.9,
          relatedProjects: ["bitcoin"],
          category: "adoption",
          summary: "Fortune 500 bank becomes latest institution to add Bitcoin to corporate treasury reserves.",
          impact: "Strong bullish signal for Bitcoin adoption"
        },
        {
          id: 5,
          title: "New DePIN Protocol Raises $50M Series A",
          source: "VentureBeat",
          publishedAt: "12 hours ago",
          sentimentScore: 0.75,
          potentialImpactScore: 0.8,
          relatedProjects: ["helium", "filecoin"],
          category: "funding",
          summary: "Decentralized physical infrastructure network secures major funding round led by top VCs.",
          impact: "Increased interest in DePIN sector expected"
        }
      ]
      
      setNews(mockNews)
      setLoading(false)
    }, 800)
  }

  const filterNews = () => {
    let filtered = news

    if (activeFilter !== 'all') {
      filtered = filtered.filter(item => item.category === activeFilter)
    }

    if (searchTerm) {
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredNews(filtered)
  }

  const filters = [
    { id: 'all', label: 'All News' },
    { id: 'technology', label: 'Technology' },
    { id: 'regulation', label: 'Regulation' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'adoption', label: 'Adoption' },
    { id: 'funding', label: 'Funding' }
  ]

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="bg-surface h-16 rounded-lg"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-surface h-32 rounded-lg"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary">
            News & Impact Alerts
          </h2>
          <p className="text-text-secondary mt-1">
            AI-curated news tailored to your portfolio and interests
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <AlertBadge variant="info">
            {filteredNews.length} articles
          </AlertBadge>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="animate-slide-up">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
              <input
                type="text"
                placeholder="Search news, projects, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:text-text-primary border border-gray-700'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* News Feed */}
      <div className="space-y-4">
        {filteredNews.map((newsItem, index) => (
          <div key={newsItem.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <NewsItem 
              news={newsItem} 
              variant="highlighted"
              showSummary={true}
              showImpact={true}
            />
          </div>
        ))}
      </div>

      {filteredNews.length === 0 && (
        <Card className="text-center py-12">
          <div className="text-text-secondary">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No news found</p>
            <p>Try adjusting your search terms or filters</p>
          </div>
        </Card>
      )}
    </div>
  )
}