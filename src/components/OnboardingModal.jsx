import React, { useState } from 'react'
import { X, ArrowRight, ArrowLeft } from 'lucide-react'
import { Card } from './ui/Card'

export function OnboardingModal({ onComplete }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    email: '',
    subscriptionTier: 'Free',
    portfolioHoldings: [],
    interests: []
  })

  const cryptoOptions = [
    'Bitcoin', 'Ethereum', 'Solana', 'Cardano', 'Polygon', 'Arbitrum',
    'Optimism', 'Avalanche', 'Chainlink', 'Uniswap', 'AAVE', 'Compound'
  ]

  const interestOptions = [
    'DeFi', 'NFTs', 'Layer 2', 'AI/ML', 'Gaming', 'Metaverse',
    'DePIN', 'ReFi', 'DAOs', 'Regulatory News', 'Technical Analysis', 'Fundamental Analysis'
  ]

  const subscriptionTiers = [
    {
      id: 'Free',
      name: 'Free',
      price: '$0',
      features: ['Basic news alerts', 'Limited project discovery', 'Basic portfolio tracking']
    },
    {
      id: 'Pro',
      name: 'Pro',
      price: '$15/mo',
      features: ['Enhanced AI insights', 'Custom alerts', 'Early project access', 'Advanced analytics']
    },
    {
      id: 'Premium',
      name: 'Premium',
      price: '$49/mo',
      features: ['All Pro features', 'Priority support', 'Exclusive research', 'API access']
    }
  ]

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      onComplete(formData)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const toggleSelection = (array, item) => {
    if (array.includes(item)) {
      return array.filter(i => i !== item)
    } else {
      return [...array, item]
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Welcome to Crypto Catalyst! 🚀
              </h2>
              <p className="text-text-secondary">
                Your AI-powered DeFi intelligence and portfolio guardian. Let's personalize your experience.
              </p>
            </div>
            
            <div className="space-y-4">
              <input
                type="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Choose Your Plan
              </h2>
              <p className="text-text-secondary">
                Select the subscription tier that best fits your needs
              </p>
            </div>

            <div className="grid gap-4">
              {subscriptionTiers.map(tier => (
                <div
                  key={tier.id}
                  onClick={() => setFormData({...formData, subscriptionTier: tier.id})}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    formData.subscriptionTier === tier.id
                      ? 'border-primary bg-primary bg-opacity-10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-text-primary">{tier.name}</h3>
                    <span className="font-bold text-primary">{tier.price}</span>
                  </div>
                  <ul className="text-sm text-text-secondary space-y-1">
                    {tier.features.map(feature => (
                      <li key={feature}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Your Crypto Holdings
              </h2>
              <p className="text-text-secondary">
                Select the cryptocurrencies you currently hold or are interested in tracking
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {cryptoOptions.map(crypto => (
                <button
                  key={crypto}
                  onClick={() => setFormData({
                    ...formData,
                    portfolioHoldings: toggleSelection(formData.portfolioHoldings, crypto)
                  })}
                  className={`p-3 text-sm rounded-md transition-colors ${
                    formData.portfolioHoldings.includes(crypto)
                      ? 'bg-primary text-white'
                      : 'bg-surface text-text-secondary hover:text-text-primary border border-gray-700'
                  }`}
                >
                  {crypto}
                </button>
              ))}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                Your Interests
              </h2>
              <p className="text-text-secondary">
                Choose topics you'd like to receive personalized news and alerts about
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {interestOptions.map(interest => (
                <button
                  key={interest}
                  onClick={() => setFormData({
                    ...formData,
                    interests: toggleSelection(formData.interests, interest)
                  })}
                  className={`p-3 text-sm rounded-md transition-colors ${
                    formData.interests.includes(interest)
                      ? 'bg-primary text-white'
                      : 'bg-surface text-text-secondary hover:text-text-primary border border-gray-700'
                  }`}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-secondary">Step {step} of 4</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i <= step ? 'bg-primary' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {renderStep()}

        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-700">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors ${
              step === 1
                ? 'text-gray-500 cursor-not-allowed'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={
              (step === 1 && !formData.email) ||
              (step === 3 && formData.portfolioHoldings.length === 0) ||
              (step === 4 && formData.interests.length === 0)
            }
            className="flex items-center gap-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 4 ? 'Get Started' : 'Next'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </Card>
    </div>
  )
}