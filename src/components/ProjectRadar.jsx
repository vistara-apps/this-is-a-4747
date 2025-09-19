import React, { useState, useEffect } from 'react'
import { Radar, Star, TrendingUp, Filter, Search } from 'lucide-react'
import { Card } from './ui/Card'
import { ProjectCard } from './ui/ProjectCard'
import { AlertBadge } from './ui/AlertBadge'

export function ProjectRadar({ user }) {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [watchlist, setWatchlist] = useState(new Set())

  useEffect(() => {
    loadProjects()
    loadWatchlist()
  }, [user])

  useEffect(() => {
    filterProjects()
  }, [projects, activeFilter, searchTerm])

  const loadProjects = async () => {
    setLoading(true)
    
    // Simulate API call with mock project data
    setTimeout(() => {
      const mockProjects = [
        {
          id: 1,
          name: "AuroraAI",
          symbol: "AURA",
          description: "Revolutionary AI protocol for decentralized machine learning with quantum-resistant security",
          websiteUrl: "https://auroraai.network",
          blockchain: "Ethereum",
          category: "AI/ML",
          aiAnalysisScore: 0.92,
          launchDate: "2024-Q1",
          metrics: {
            communityGrowth: 340,
            techInnovation: 95,
            teamStrength: 88,
            marketSentiment: 0.85
          },
          tags: ["AI", "Machine Learning", "Privacy", "DeFi"]
        },
        {
          id: 2,
          name: "QuantumNet",
          symbol: "QNET",
          description: "Next-generation blockchain infrastructure with quantum-resistant cryptography",
          websiteUrl: "https://quantumnet.io",
          blockchain: "Solana",
          category: "Infrastructure",
          aiAnalysisScore: 0.88,
          launchDate: "2024-Q2",
          metrics: {
            communityGrowth: 280,
            techInnovation: 92,
            teamStrength: 85,
            marketSentiment: 0.78
          },
          tags: ["Infrastructure", "Quantum", "Security", "Scalability"]
        },
        {
          id: 3,
          name: "EcoCarbon",
          symbol: "ECO",
          description: "Decentralized carbon credit marketplace powered by IoT sensors and satellite data",
          websiteUrl: "https://ecocarbon.earth",
          blockchain: "Polygon",
          category: "ReFi",
          aiAnalysisScore: 0.85,
          launchDate: "2024-Q1",
          metrics: {
            communityGrowth: 220,
            techInnovation: 82,
            teamStrength: 90,
            marketSentiment: 0.82
          },
          tags: ["ReFi", "Carbon Credits", "IoT", "ESG"]
        },
        {
          id: 4,
          name: "MetaVerse Labs",
          symbol: "MVL",
          description: "Cross-chain metaverse infrastructure with AI-powered content generation",
          websiteUrl: "https://metaverselabs.vr",
          blockchain: "Arbitrum",
          category: "Metaverse",
          aiAnalysisScore: 0.79,
          launchDate: "2024-Q3",
          metrics: {
            communityGrowth: 450,
            techInnovation: 78,
            teamStrength: 75,
            marketSentiment: 0.73
          },
          tags: ["Metaverse", "Gaming", "AI", "Cross-chain"]
        },
        {
          id: 5,
          name: "DePIN Storage",
          symbol: "DPS",
          description: "Decentralized physical infrastructure for distributed data storage and computing",
          websiteUrl: "https://depinstorage.net",
          blockchain: "Filecoin",
          category: "DePIN",
          aiAnalysisScore: 0.83,
          launchDate: "2024-Q2",
          metrics: {
            communityGrowth: 195,
            techInnovation: 87,
            teamStrength: 82,
            marketSentiment: 0.79
          },
          tags: ["DePIN", "Storage", "Edge Computing", "Infrastructure"]
        }
      ]
      
      setProjects(mockProjects)
      setLoading(false)
    }, 1000)
  }

  const loadWatchlist = () => {
    const saved = localStorage.getItem('cryptoCatalyst_watchlist')
    if (saved) {
      setWatchlist(new Set(JSON.parse(saved)))
    }
  }

  const toggleWatchlist = (projectId) => {
    const newWatchlist = new Set(watchlist)
    if (newWatchlist.has(projectId)) {
      newWatchlist.delete(projectId)
    } else {
      newWatchlist.add(projectId)
    }
    setWatchlist(newWatchlist)
    localStorage.setItem('cryptoCatalyst_watchlist', JSON.stringify([...newWatchlist]))
  }

  const filterProjects = () => {
    let filtered = projects

    if (activeFilter !== 'all') {
      filtered = filtered.filter(project => project.category === activeFilter)
    }

    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Sort by AI analysis score
    filtered.sort((a, b) => b.aiAnalysisScore - a.aiAnalysisScore)

    setFilteredProjects(filtered)
  }

  const filters = [
    { id: 'all', label: 'All Categories' },
    { id: 'AI/ML', label: 'AI & ML' },
    { id: 'Infrastructure', label: 'Infrastructure' },
    { id: 'DePIN', label: 'DePIN' },
    { id: 'ReFi', label: 'ReFi' },
    { id: 'Metaverse', label: 'Metaverse' }
  ]

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="bg-surface h-16 rounded-lg"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-surface h-48 rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary flex items-center gap-2">
            <Radar className="w-8 h-8 text-accent" />
            Project Radar
          </h2>
          <p className="text-text-secondary mt-1">
            AI-identified emerging projects before they hit the mainstream
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <AlertBadge variant="success">
            {filteredProjects.length} projects discovered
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
                placeholder="Search projects by name, description, or tags..."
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

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredProjects.map((project, index) => (
          <div key={project.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <ProjectCard 
              project={project} 
              variant="detailed"
              isWatched={watchlist.has(project.id)}
              onToggleWatchlist={() => toggleWatchlist(project.id)}
            />
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <Card className="text-center py-12">
          <div className="text-text-secondary">
            <Radar className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No projects found</p>
            <p>Try adjusting your search terms or filters</p>
          </div>
        </Card>
      )}
    </div>
  )
}