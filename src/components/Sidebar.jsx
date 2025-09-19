import React from 'react'
import { 
  LayoutDashboard, 
  Newspaper, 
  Radar, 
  GraduationCap, 
  Menu,
  X
} from 'lucide-react'

export function Sidebar({ activeSection, onSectionChange, user }) {
  const [isOpen, setIsOpen] = React.useState(false)

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'news', label: 'News & Alerts', icon: Newspaper },
    { id: 'discover', label: 'Project Radar', icon: Radar },
    { id: 'education', label: 'Learn', icon: GraduationCap },
  ]

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">CC</span>
          </div>
          <span className="font-bold text-lg">Catalyst</span>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSectionChange(item.id)
                  setIsOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Subscription Status */}
      <div className="mt-auto p-6">
        <div className="bg-surface rounded-lg p-4 border border-gray-700">
          <h3 className="font-medium text-text-primary mb-2">
            {user?.subscriptionTier || 'Free'} Plan
          </h3>
          <p className="text-sm text-text-secondary mb-3">
            {user?.subscriptionTier === 'Premium' 
              ? 'All features unlocked'
              : 'Upgrade for advanced features'
            }
          </p>
          {user?.subscriptionTier !== 'Premium' && (
            <button className="w-full btn-primary text-sm py-1">
              Upgrade
            </button>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-surface rounded-md text-text-primary"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-surface border-r border-gray-800 fixed h-full">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsOpen(false)} />
          <aside className="relative w-64 bg-surface h-full">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  )
}