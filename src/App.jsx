import React, { useState, useEffect } from 'react'
import { Dashboard } from './components/Dashboard'
import { NewsFeeds } from './components/NewsFeeds'
import { ProjectRadar } from './components/ProjectRadar'
import { Education } from './components/Education'
import { Sidebar } from './components/Sidebar'
import { Header } from './components/Header'
import { OnboardingModal } from './components/OnboardingModal'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is new (no data in localStorage)
    const userData = localStorage.getItem('cryptoCatalyst_user')
    if (!userData) {
      setShowOnboarding(true)
    } else {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleOnboardingComplete = (userData) => {
    setUser(userData)
    localStorage.setItem('cryptoCatalyst_user', JSON.stringify(userData))
    setShowOnboarding(false)
  }

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard user={user} />
      case 'news':
        return <NewsFeeds user={user} />
      case 'discover':
        return <ProjectRadar user={user} />
      case 'education':
        return <Education user={user} />
      default:
        return <Dashboard user={user} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar 
          activeSection={activeSection} 
          onSectionChange={setActiveSection}
          user={user}
        />
        
        {/* Main Content */}
        <div className="flex-1 ml-0 lg:ml-64">
          <Header user={user} />
          <main className="p-4 lg:p-6">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal onComplete={handleOnboardingComplete} />
      )}
    </div>
  )
}

export default App