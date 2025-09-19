import React, { useState, useEffect } from 'react'
import { GraduationCap, BookOpen, Video, FileText, Clock, Star } from 'lucide-react'
import { Card } from './ui/Card'
import { AlertBadge } from './ui/AlertBadge'

export function Education({ user }) {
  const [concepts, setConcepts] = useState([])
  const [completedConcepts, setCompletedConcepts] = useState(new Set())
  const [selectedConcept, setSelectedConcept] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadEducationContent()
    loadProgress()
  }, [user])

  const loadEducationContent = async () => {
    setLoading(true)
    
    // Simulate API call with mock educational content
    setTimeout(() => {
      const mockConcepts = [
        {
          id: 1,
          title: "DeFi Yield Farming Fundamentals",
          category: "DeFi",
          difficulty: "Beginner",
          estimatedTime: "10 min",
          type: "article",
          description: "Learn the basics of yield farming, liquidity pools, and how to maximize returns while managing risks in DeFi protocols.",
          content: `
# DeFi Yield Farming Fundamentals

## What is Yield Farming?

Yield farming, also known as liquidity mining, is a DeFi practice where users provide liquidity to decentralized protocols in exchange for rewards. These rewards typically come in the form of tokens from the protocol.

## Key Concepts

### Liquidity Pools
Liquidity pools are smart contracts that hold funds for trading, lending, or other DeFi activities. Users deposit tokens into these pools and receive LP (Liquidity Provider) tokens in return.

### APY vs APR
- **APY (Annual Percentage Yield)**: Includes compound interest
- **APR (Annual Percentage Rate)**: Simple interest rate

### Impermanent Loss
A temporary loss of funds experienced by liquidity providers due to price volatility between token pairs.

## Popular Platforms
- Uniswap: Leading DEX for token swapping
- Compound: Lending and borrowing protocol
- Curve: Stablecoin-focused exchange
- Aave: Multi-collateral lending platform

## Risk Management
1. Start with established protocols
2. Understand impermanent loss
3. Diversify across multiple pools
4. Monitor gas fees and rewards
          `,
          tags: ["DeFi", "Liquidity", "Yield", "Farming"],
          rating: 4.8
        },
        {
          id: 2,
          title: "Layer 2 Scaling Solutions Explained",
          category: "Technology",
          difficulty: "Intermediate",
          estimatedTime: "15 min",
          type: "video",
          description: "Understand how Layer 2 solutions like Arbitrum, Optimism, and Polygon solve Ethereum's scalability challenges.",
          content: `
# Layer 2 Scaling Solutions

## The Scalability Problem

Ethereum's main network can only process about 15 transactions per second, leading to high fees and slow confirmation times during peak usage.

## What are Layer 2 Solutions?

Layer 2 solutions are protocols built on top of Ethereum (Layer 1) that increase transaction throughput while maintaining security guarantees.

## Types of Layer 2

### Optimistic Rollups
- Examples: Arbitrum, Optimism
- Assume transactions are valid by default
- Use fraud proofs for security

### ZK Rollups
- Examples: zkSync, Polygon zkEVM
- Use zero-knowledge proofs
- Instant finality

### Sidechains
- Examples: Polygon PoS, xDai
- Separate blockchain with own consensus
- Bridge assets to/from Ethereum

## Benefits
- Lower transaction fees
- Faster confirmation times
- Maintains Ethereum security
- Improved user experience

## Trade-offs
- Additional complexity
- Withdrawal delays (for some solutions)
- Liquidity fragmentation
          `,
          tags: ["Ethereum", "Scaling", "Layer2", "Technology"],
          rating: 4.9
        },
        {
          id: 3,
          title: "NFT Utility Beyond Art",
          category: "NFTs",
          difficulty: "Beginner",
          estimatedTime: "8 min",
          type: "infographic",
          description: "Explore real-world utility cases for NFTs including gaming, identity, memberships, and digital rights management.",
          content: `
# NFT Utility Beyond Art

## What Makes NFTs Valuable?

While NFT art gets the most attention, the technology has numerous practical applications beyond collectibles.

## Real-World Utility Cases

### Gaming & Metaverse
- In-game assets and characters
- Land ownership in virtual worlds
- Cross-game item compatibility
- Play-to-earn mechanics

### Digital Identity
- Decentralized identity verification
- Professional credentials
- Educational certificates
- Medical records

### Memberships & Access
- Exclusive community access
- Event tickets
- Subscription services
- Loyalty programs

### Intellectual Property
- Patent protection
- Copyright management
- Royalty distribution
- License tracking

## Future Applications
- Supply chain tracking
- Real estate deeds
- Domain names
- Carbon credits

## Technology Stack
- ERC-721: Standard NFT protocol
- ERC-1155: Multi-token standard
- IPFS: Decentralized storage
- Metadata standards
          `,
          tags: ["NFTs", "Utility", "Gaming", "Identity"],
          rating: 4.6
        },
        {
          id: 4,
          title: "DePIN: Decentralized Physical Infrastructure",
          category: "Infrastructure",
          difficulty: "Advanced",
          estimatedTime: "20 min",
          type: "article",
          description: "Deep dive into how blockchain technology is being used to incentivize and coordinate physical infrastructure networks.",
          content: `
# DePIN: Decentralized Physical Infrastructure Networks

## Introduction

DePIN represents a new paradigm where blockchain protocols coordinate and incentivize physical infrastructure deployment through token rewards.

## Core Concept

Traditional infrastructure requires massive capital expenditure from centralized entities. DePIN distributes this burden across many participants who are incentivized with tokens.

## Major Categories

### Wireless Networks
- Helium: IoT and 5G connectivity
- Pollen Mobile: Mobile network coverage
- WiFi Map: Decentralized WiFi access

### Computing Resources
- Render Network: GPU rendering
- Livepeer: Video transcoding
- Akash Network: Cloud computing

### Storage Networks
- Filecoin: Distributed file storage
- Arweave: Permanent data storage
- Storj: Decentralized cloud storage

### Sensor Networks
- WeatherXM: Weather data collection
- Hivemapper: Street-level mapping
- DIMO: Vehicle data networks

## Economic Model

### Supply Side
- Hardware providers earn tokens
- Bootstraps network coverage
- Aligns incentives with usage

### Demand Side
- Users pay for services in tokens
- Often cheaper than centralized alternatives
- Decentralized and censorship-resistant

## Challenges
- Hardware standardization
- Quality assurance
- Regulatory compliance
- Token economics sustainability

## Investment Thesis
- Massive addressable market
- Network effects
- Lower operational costs
- Crypto-native business models
          `,
          tags: ["DePIN", "Infrastructure", "IoT", "Tokenomics"],
          rating: 4.7
        }
      ]
      
      setConcepts(mockConcepts)
      setLoading(false)
    }, 800)
  }

  const loadProgress = () => {
    const saved = localStorage.getItem('cryptoCatalyst_education_progress')
    if (saved) {
      setCompletedConcepts(new Set(JSON.parse(saved)))
    }
  }

  const markCompleted = (conceptId) => {
    const newCompleted = new Set(completedConcepts)
    newCompleted.add(conceptId)
    setCompletedConcepts(newCompleted)
    localStorage.setItem('cryptoCatalyst_education_progress', JSON.stringify([...newCompleted]))
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return Video
      case 'infographic': return FileText
      default: return BookOpen
    }
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-green-400'
      case 'Intermediate': return 'text-yellow-400'
      case 'Advanced': return 'text-red-400'
      default: return 'text-text-secondary'
    }
  }

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="bg-surface h-16 rounded-lg"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-surface h-48 rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  if (selectedConcept) {
    return (
      <div className="space-y-6 animate-fade-in">
        {/* Back Button */}
        <button
          onClick={() => setSelectedConcept(null)}
          className="flex items-center gap-2 text-primary hover:text-blue-400 transition-colors"
        >
          ← Back to Learning Hub
        </button>

        {/* Content */}
        <Card className="max-w-4xl mx-auto">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-2">
                <AlertBadge variant="info">{selectedConcept.category}</AlertBadge>
                <AlertBadge variant={selectedConcept.difficulty === 'Beginner' ? 'success' : selectedConcept.difficulty === 'Intermediate' ? 'warning' : 'danger'}>
                  {selectedConcept.difficulty}
                </AlertBadge>
              </div>
              <div className="flex items-center gap-1 text-text-secondary">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{selectedConcept.estimatedTime}</span>
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              {selectedConcept.title}
            </h1>
            <p className="text-text-secondary">{selectedConcept.description}</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div dangerouslySetInnerHTML={{ 
              __html: selectedConcept.content.split('\n').map(line => {
                if (line.startsWith('# ')) {
                  return `<h1 class="text-2xl font-bold text-text-primary mt-6 mb-4">${line.slice(2)}</h1>`
                }
                if (line.startsWith('## ')) {
                  return `<h2 class="text-xl font-semibold text-text-primary mt-5 mb-3">${line.slice(3)}</h2>`
                }
                if (line.startsWith('### ')) {
                  return `<h3 class="text-lg font-medium text-text-primary mt-4 mb-2">${line.slice(4)}</h3>`
                }
                if (line.startsWith('- ')) {
                  return `<li class="text-text-secondary ml-4">${line.slice(2)}</li>`
                }
                if (line.startsWith('**') && line.endsWith('**')) {
                  return `<p class="font-semibold text-text-primary">${line.slice(2, -2)}</p>`
                }
                if (line.trim()) {
                  return `<p class="text-text-secondary mb-3">${line}</p>`
                }
                return '<br>'
              }).join('')
            }} />
          </div>

          <div className="mt-8 pt-6 border-t border-gray-700">
            <button
              onClick={() => markCompleted(selectedConcept.id)}
              className={`btn-primary ${completedConcepts.has(selectedConcept.id) ? 'opacity-50' : ''}`}
              disabled={completedConcepts.has(selectedConcept.id)}
            >
              {completedConcepts.has(selectedConcept.id) ? 'Completed ✓' : 'Mark as Complete'}
            </button>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-text-primary flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-accent" />
            Crypto Learning Hub
          </h2>
          <p className="text-text-secondary mt-1">
            Master complex crypto concepts with bite-sized, easy-to-understand content
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <AlertBadge variant="success">
            {completedConcepts.size}/{concepts.length} completed
          </AlertBadge>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="animate-slide-up">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Your Learning Progress</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{completedConcepts.size}</div>
            <div className="text-sm text-text-secondary">Concepts Mastered</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">{concepts.length - completedConcepts.size}</div>
            <div className="text-sm text-text-secondary">Remaining</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {Math.round((completedConcepts.size / concepts.length) * 100)}%
            </div>
            <div className="text-sm text-text-secondary">Progress</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">4.7</div>
            <div className="text-sm text-text-secondary">Avg Rating</div>
          </div>
        </div>
      </Card>

      {/* Learning Materials */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {concepts.map((concept, index) => {
          const TypeIcon = getTypeIcon(concept.type)
          const isCompleted = completedConcepts.has(concept.id)
          
          return (
            <Card 
              key={concept.id} 
              className={`cursor-pointer transition-all hover:scale-105 animate-slide-up ${
                isCompleted ? 'ring-2 ring-success' : ''
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setSelectedConcept(concept)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <TypeIcon className="w-5 h-5 text-primary" />
                  <AlertBadge variant="info">{concept.category}</AlertBadge>
                </div>
                {isCompleted && (
                  <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>

              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {concept.title}
              </h3>
              
              <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                {concept.description}
              </p>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <span className={`font-medium ${getDifficultyColor(concept.difficulty)}`}>
                    {concept.difficulty}
                  </span>
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Clock className="w-3 h-3" />
                    {concept.estimatedTime}
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-text-secondary">{concept.rating}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mt-3">
                {concept.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-surface rounded text-xs text-text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}