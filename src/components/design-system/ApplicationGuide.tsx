'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bot, Shield, FolderKanban, BarChart3, Landmark, Sparkles, CheckCircle, AlertTriangle, Palette, Type, Layout } from 'lucide-react'
import { useState } from 'react'

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05
    }
  }
}

const itemVariants = {
  initial: { 
    opacity: 0, 
    y: 12,
    filter: "blur(4px)" 
  },
  animate: { 
    opacity: 1, 
    y: 0, 
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 22,
      mass: 0.6
    }
  }
}

// Content transition variants
const contentVariants = {
  initial: { 
    opacity: 0, 
    scale: 0.98,
    filter: "blur(4px)" 
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 22,
      mass: 0.5
    }
  }
}

const domains = [
  {
    id: 'ai-saas',
    title: 'AI SaaS',
    icon: Bot,
    description: 'Aplicações de inteligência artificial',
    primaryColor: '#8B5CF6',
    colors: ['#8B5CF6', '#10B981', '#3B82F6'],
    patterns: ['Chat interfaces', 'Confidence indicators', 'Real-time processing'],
    do: ['Use gradientes para AI', 'Feedback visual durante processamento'],
    dont: ['Não oculte conteúdo AI-generated', 'Não use animações excessivas']
  },
  {
    id: 'fintech',
    title: 'Fintech',
    icon: Landmark,
    description: 'Plataformas financeiras',
    primaryColor: '#1E40AF',
    colors: ['#1E40AF', '#10B981', '#6B7280'],
    patterns: ['KPI cards', 'Tabelas de transações', 'Gráficos de performance'],
    do: ['Cores semânticas para ganhos/perdas', 'Timestamps em timezone local'],
    dont: ['Não use cores confusas', 'Não oculte taxas ou custos']
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: Shield,
    description: 'Dashboards de segurança',
    primaryColor: '#EF4444',
    colors: ['#1F2937', '#EF4444', '#10B981'],
    patterns: ['Dark theme padrão', 'Alertas hierárquicos', 'Real-time events'],
    do: ['Dark mode para reduzir eye strain', 'Destaque alertas críticos'],
    dont: ['Não sature com muitos alertas', 'Não dificulte acesso a detalhes']
  },
  {
    id: 'project-management',
    title: 'Project Mgmt',
    icon: FolderKanban,
    description: 'Gestão de projetos',
    primaryColor: '#F97316',
    colors: ['#F97316', '#10B981', '#3B82F6'],
    patterns: ['Kanban boards', 'Timeline views', 'Progress tracking'],
    do: ['Cores para categorização', 'Múltiplas visualizações'],
    dont: ['Não sobrecarregue com informações', 'Não force único workflow']
  },
  {
    id: 'analytics',
    title: 'Analytics',
    icon: BarChart3,
    description: 'Business intelligence',
    primaryColor: '#10B981',
    colors: ['#10B981', '#8B5CF6', '#F97316', '#3B82F6', '#EC4899'],
    patterns: ['Dashboard widgets', 'Filtros avançados', 'Real-time updates'],
    do: ['Paleta consistente para gráficos', 'Múltiplos formatos de export'],
    dont: ['Não use muitos tipos de gráficos', 'Não dificulte drill-down']
  }
]

export default function ApplicationGuide() {
  const [activeDomain, setActiveDomain] = useState('ai-saas')
  const currentDomain = domains.find(d => d.id === activeDomain) || domains[0]

  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Application Guide</h1>
        <p className="text-muted-foreground mt-2">Guia de aplicação para diferentes domínios SaaS.</p>
      </motion.div>

      {/* Domain Quick Navigation */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Domain Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {domains.map((domain) => (
                <Badge 
                  key={domain.id}
                  variant="outline"
                  className="cursor-pointer hover:bg-primary/10 px-3 py-1 transition-colors"
                  style={{
                    borderColor: activeDomain === domain.id ? `${domain.primaryColor}40` : undefined,
                    boxShadow: activeDomain === domain.id ? `0 0 10px ${domain.primaryColor}30` : undefined
                  }}
                >
                  <domain.icon className="w-3 h-3 mr-1" />
                  {domain.title}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Domain Tabs with Sliding Indicator */}
      <motion.div variants={itemVariants}>
        <div className="w-full">
          {/* Custom Tab Navigation with Sliding Indicator */}
          <div className="grid w-full grid-cols-5 gap-1 h-auto p-1.5 bg-muted/30 backdrop-blur-sm rounded-lg">
            {domains.map((domain) => {
              const isActive = activeDomain === domain.id
              const Icon = domain.icon
              
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain.id)}
                  className="relative flex items-center justify-center gap-2 px-2 py-2.5 rounded-md transition-colors duration-200"
                >
                  {/* Sliding Active Background */}
                  {isActive && (
                    <motion.div
                      layoutId="domainTabIndicator"
                      className="absolute inset-0 rounded-md pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${domain.primaryColor}15, ${domain.primaryColor}08)`,
                        border: `1px solid ${domain.primaryColor}30`,
                        boxShadow: `0 0 20px ${domain.primaryColor}15, inset 0 0 12px ${domain.primaryColor}08`
                      }}
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                        mass: 0.8
                      }}
                    />
                  )}
                  
                  <Icon 
                    className="w-4 h-4 relative z-10 transition-colors duration-200"
                    style={{ 
                      color: isActive ? domain.primaryColor : 'currentColor'
                    }}
                  />
                  <span className={`hidden sm:inline relative z-10 text-xs transition-colors duration-200 ${
                    isActive ? 'text-foreground font-medium' : 'text-muted-foreground'
                  }`}>
                    {domain.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Domain Content Card - Stays in place, content transforms */}
          <Card className="border-primary/10 overflow-hidden mt-6">
            <CardHeader>
              <div className="flex items-center gap-4">
                <motion.div 
                  key={activeDomain + '-icon'}
                  className="p-3 rounded-xl border"
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  style={{
                    backgroundColor: `${currentDomain.primaryColor}10`,
                    borderColor: `${currentDomain.primaryColor}20`,
                    boxShadow: `0 0 15px ${currentDomain.primaryColor}15`
                  }}
                >
                  <currentDomain.icon 
                    className="w-6 h-6"
                    style={{ color: currentDomain.primaryColor }}
                  />
                </motion.div>
                <div>
                  <CardTitle>
                    <motion.span
                      key={activeDomain + '-title'}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                      {currentDomain.title}
                    </motion.span>
                  </CardTitle>
                  <CardDescription>{currentDomain.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div 
                  key={activeDomain + '-colors'}
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                >
                  <h4 className="text-sm font-medium mb-3">Color Scheme</h4>
                  <div className="flex gap-2">
                    {currentDomain.colors.map((color, i) => (
                      <div key={i} className="flex-1">
                        <motion.div 
                          className="h-12 rounded-lg border border-white/10"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: i * 0.05 }}
                          style={{ 
                            backgroundColor: color, 
                            boxShadow: `0 0 15px ${color}40` 
                          }}
                        />
                        <code className="text-xs text-muted-foreground mt-1 block">{color}</code>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  key={activeDomain + '-patterns'}
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                >
                  <h4 className="text-sm font-medium mb-3">Key Patterns</h4>
                  <ul className="space-y-2">
                    {currentDomain.patterns.map((pattern, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-center gap-2 text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <Badge 
                          variant="outline" 
                          className="h-5 w-5 p-0 flex items-center justify-center"
                          style={{
                            borderColor: `${currentDomain.primaryColor}30`,
                            color: currentDomain.primaryColor
                          }}
                        >
                          {i+1}
                        </Badge>
                        {pattern}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </CardContent>
          </Card>

          {/* Do/Don't Cards - Also transform */}
          <motion.div 
            className="grid md:grid-cols-2 gap-6 mt-6"
            layout
          >
            <Card className="border-emerald-500/20 overflow-hidden">
              <CardHeader className="bg-emerald-500/5">
                <CardTitle className="text-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  Do
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <ul className="space-y-2">
                  {currentDomain.do.map((item, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-start gap-2 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-red-500/20 overflow-hidden">
              <CardHeader className="bg-red-500/5">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Don&apos;t
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <ul className="space-y-2">
                  {currentDomain.dont.map((item, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-start gap-2 text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                    >
                      <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>

      {/* Implementation Checklist */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Implementation Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { icon: Palette, title: 'Colors', items: ['Color tokens', 'Dark mode', 'Semantic colors'] },
                { icon: Type, title: 'Typography', items: ['Load fonts', 'Type scale', 'Responsive sizing'] },
                { icon: Layout, title: 'Layout', items: ['Sidebar', 'Header', 'Grid system'] },
                { icon: Sparkles, title: 'Components', items: ['Base components', 'Variants', 'Documentation'] },
              ].map((section) => (
                <div key={section.title} className="p-4 rounded-lg bg-muted/20 border border-primary/10">
                  <div className="flex items-center gap-2 mb-3">
                    <section.icon className="w-5 h-5 text-primary" />
                    <h4 className="font-medium">{section.title}</h4>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {section.items.map((item, i) => (
                      <li key={i}>☐ {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
