'use client'

import { useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Palette, Type, Layout, Grid3X3, Layers, Eye, MousePointer, 
  Accessibility, BookOpen, FolderTree, ChevronsLeft, ChevronsRight,
  Moon, Sun, Search, Menu, X, Sparkles, LayoutDashboard, User, 
  UserPlus, Network, GitBranch, Bot
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { useTheme } from 'next-themes'

// Design System Sections
import ColorSystem from '@/components/design-system/ColorSystem'
import TypographySystem from '@/components/design-system/TypographySystem'
import SpacingSystem from '@/components/design-system/SpacingSystem'
import BorderSystem from '@/components/design-system/BorderSystem'
import ElevationSystem from '@/components/design-system/ElevationSystem'
import LayoutSystem from '@/components/design-system/LayoutSystem'
import ComponentLibrary from '@/components/design-system/ComponentLibrary'
import DataVisualization from '@/components/design-system/DataVisualization'
import InteractionMotion from '@/components/design-system/InteractionMotion'
import AccessibilitySystem from '@/components/design-system/AccessibilitySystem'
import DesignPrinciples from '@/components/design-system/DesignPrinciples'
import ApplicationGuide from '@/components/design-system/ApplicationGuide'

// Template Pages
import DashboardPage from '@/components/design-system/DashboardPage'
import ProfileDetailPage from '@/components/design-system/ProfileDetailPage'
import ProfileEditPage from '@/components/design-system/ProfileEditPage'
import OrgChartPage from '@/components/design-system/OrgChartPage'
import FlowOperationsPage from '@/components/design-system/FlowOperationsPage'
import AgentDetailPage from '@/components/design-system/AgentDetailPage'
import AgentEditPage from '@/components/design-system/AgentEditPage'

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  category: 'fundamentos' | 'layout' | 'components' | 'guidelines' | 'templates'
}

const navItems: NavItem[] = [
  // Fundamentos
  { id: 'colors', label: 'Color System', icon: <Palette className="w-4 h-4" />, category: 'fundamentos' },
  { id: 'typography', label: 'Typography', icon: <Type className="w-4 h-4" />, category: 'fundamentos' },
  { id: 'spacing', label: 'Spacing', icon: <Grid3X3 className="w-4 h-4" />, category: 'fundamentos' },
  { id: 'borders', label: 'Border Radius', icon: <Layout className="w-4 h-4" />, category: 'fundamentos' },
  { id: 'elevation', label: 'Elevation & Shadows', icon: <Layers className="w-4 h-4" />, category: 'fundamentos' },
  // Layout
  { id: 'layout', label: 'Layout System', icon: <Layout className="w-4 h-4" />, category: 'layout' },
  // Components
  { id: 'components', label: 'Component Library', icon: <FolderTree className="w-4 h-4" />, category: 'components' },
  { id: 'dataviz', label: 'Data Visualization', icon: <Eye className="w-4 h-4" />, category: 'components' },
  { id: 'interaction', label: 'Interaction & Motion', icon: <MousePointer className="w-4 h-4" />, category: 'components' },
  // Guidelines
  { id: 'accessibility', label: 'Accessibility', icon: <Accessibility className="w-4 h-4" />, category: 'guidelines' },
  { id: 'principles', label: 'Design Principles', icon: <BookOpen className="w-4 h-4" />, category: 'guidelines' },
  { id: 'application', label: 'Application Guide', icon: <BookOpen className="w-4 h-4" />, category: 'guidelines' },
  // Templates
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, category: 'templates' },
  { id: 'profile-detail', label: 'Perfil Detalhes', icon: <User className="w-4 h-4" />, category: 'templates' },
  { id: 'profile-edit', label: 'Perfil Edição', icon: <UserPlus className="w-4 h-4" />, category: 'templates' },
  { id: 'agent-detail', label: 'AI Agent Detalhes', icon: <Bot className="w-4 h-4" />, category: 'templates' },
  { id: 'agent-edit', label: 'AI Agent Edição', icon: <Bot className="w-4 h-4" />, category: 'templates' },
  { id: 'orgchart', label: 'Organograma', icon: <Network className="w-4 h-4" />, category: 'templates' },
  { id: 'flow', label: 'Fluxo Operações', icon: <GitBranch className="w-4 h-4" />, category: 'templates' },
]

const categoryLabels = {
  fundamentos: 'Fundamentos',
  layout: 'Layout',
  components: 'Componentes',
  guidelines: 'Guidelines',
  templates: 'Templates'
}

// Smooth Sci-Fi Entry Animation Variants
const pageVariants = {
  initial: { 
    opacity: 0, 
    y: 16,
    filter: "blur(4px)"
  },
  animate: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 25,
      mass: 0.8,
      duration: 0.5
    }
  },
  exit: { 
    opacity: 0, 
    y: -8,
    filter: "blur(2px)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30,
      duration: 0.25
    }
  }
}

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08
    }
  }
}

const itemVariants = {
  initial: { 
    opacity: 0, 
    x: -12, 
    filter: "blur(6px)" 
  },
  animate: { 
    opacity: 1, 
    x: 0, 
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 180,
      damping: 20,
      mass: 0.6
    }
  }
}

export default function DesignSystemPage() {
  const [activeSection, setActiveSection] = useState('colors')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  
  // Use useSyncExternalStore to detect mounted state without useEffect
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'colors': return <ColorSystem />
      case 'typography': return <TypographySystem />
      case 'spacing': return <SpacingSystem />
      case 'borders': return <BorderSystem />
      case 'elevation': return <ElevationSystem />
      case 'layout': return <LayoutSystem />
      case 'components': return <ComponentLibrary />
      case 'dataviz': return <DataVisualization />
      case 'interaction': return <InteractionMotion />
      case 'accessibility': return <AccessibilitySystem />
      case 'principles': return <DesignPrinciples />
      case 'application': return <ApplicationGuide />
      // Templates
      case 'dashboard': return <DashboardPage />
      case 'profile-detail': return <ProfileDetailPage />
      case 'profile-edit': return <ProfileEditPage />
      case 'agent-detail': return <AgentDetailPage />
      case 'agent-edit': return <AgentEditPage />
      case 'orgchart': return <OrgChartPage />
      case 'flow': return <FlowOperationsPage />
      default: return <ColorSystem />
    }
  }

  return (
    <div className="h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-50" />
      
      {/* Ambient Glow Effects */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Top Header */}
      <header className="h-16 border-b border-border/50 glass-card flex-shrink-0 relative z-50">
        <div className="h-full px-4 lg:px-6 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden hover:bg-primary/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
            <motion.div 
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="relative group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center relative overflow-hidden">
                  <span className="text-white font-bold text-lg relative z-10">N</span>
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 blur-lg opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-foreground">
                  Nexus Design System
                  <Sparkles className="w-4 h-4 inline-block ml-1 text-primary" />
                </h1>
                <p className="text-xs text-muted-foreground">Enterprise-grade SaaS Design System</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            className="flex items-center gap-2 sm:gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="relative hidden md:block w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search design system..." 
                className="pl-9 h-9 bg-muted/50 border-0 focus:border-primary/50 focus:ring-primary/20 transition-all"
              />
            </div>
            <Badge variant="outline" className="hidden sm:flex border-primary/30 text-primary">
              v1.0.0
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="hover:bg-primary/10 hover:text-primary"
            >
              {mounted && (theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />)}
            </Button>
          </motion.div>
        </div>
      </header>

      {/* Main Layout - flex-1 to take remaining height */}
      <div className="flex flex-1 min-h-0 relative">
        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}
        </AnimatePresence>

        {/* Sidebar - Full Height */}
        <motion.aside
          initial={false}
          animate={{ 
            width: sidebarOpen ? 280 : 72,
            x: mobileMenuOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth < 1024 ? -280 : 0)
          }}
          className={`
            ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            fixed lg:static left-0 z-40 lg:z-0
            h-full flex-shrink-0
            border-r border-border/50
            flex flex-col
            glass-card
          `}
        >
          {/* Collapse Button at Top */}
          <div className="flex-shrink-0 p-3 border-b border-border/30">
            <Button
              variant="ghost"
              size="sm"
              className={`w-full hover:bg-primary/10 hover:text-primary ${!sidebarOpen ? 'justify-center' : 'justify-start'}`}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <>
                  <ChevronsLeft className="w-4 h-4 mr-2" />
                  <span>Collapse</span>
                </>
              ) : (
                <ChevronsRight className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Navigation */}
          <ScrollArea className="flex-1 py-4">
            <motion.nav 
              className="px-3 space-y-6"
              variants={containerVariants}
              initial="initial"
              animate="animate"
            >
              {(['fundamentos', 'layout', 'components', 'guidelines', 'templates'] as const).map((category, catIndex) => (
                <motion.div 
                  key={category}
                  variants={itemVariants}
                  custom={catIndex}
                >
                  {sidebarOpen && (
                    <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                      <div className="w-8 h-px bg-gradient-to-r from-primary/50 to-transparent" />
                      {categoryLabels[category]}
                    </h3>
                  )}
                  <div className="space-y-1">
                    {navItems
                      .filter(item => item.category === category)
                      .map((item) => (
                        <motion.div
                          key={item.id}
                          variants={itemVariants}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Button
                            variant={activeSection === item.id ? 'secondary' : 'ghost'}
                            className={`w-full ${sidebarOpen ? 'justify-start' : 'justify-center'} gap-3 group relative ${
                              activeSection === item.id 
                                ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                                : 'hover:bg-primary/5 hover:text-primary'
                            }`}
                            onClick={() => {
                              setActiveSection(item.id)
                              setMobileMenuOpen(false)
                            }}
                          >
                            <span className={`relative ${activeSection === item.id ? 'text-primary' : 'group-hover:text-primary'}`}>
                              {item.icon}
                              {activeSection === item.id && (
                                <motion.div
                                  layoutId="activeGlow"
                                  className="absolute inset-0 bg-primary/20 rounded blur-sm"
                                  initial={false}
                                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                              )}
                            </span>
                            {sidebarOpen && <span className="truncate relative z-10">{item.label}</span>}
                            {activeSection === item.id && sidebarOpen && (
                              <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--neon-emerald)]" />
                            )}
                          </Button>
                        </motion.div>
                      ))}
                  </div>
                </motion.div>
              ))}
            </motion.nav>
          </ScrollArea>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 overflow-y-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="p-6 lg:p-8 max-w-7xl mx-auto"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
