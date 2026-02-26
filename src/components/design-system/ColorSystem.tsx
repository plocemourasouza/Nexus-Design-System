'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check, Copy, Sparkles, Zap } from 'lucide-react'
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

// Color swatch transition variants
const swatchVariants = {
  initial: { 
    opacity: 0, 
    scale: 0.9,
    filter: "blur(4px)"
  },
  animate: { 
    opacity: 1, 
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 250,
      damping: 22,
      mass: 0.5
    }
  },
  exit: { 
    opacity: 0, 
    scale: 0.9,
    filter: "blur(4px)",
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
      duration: 0.15
    }
  }
}

// Neon Color Tokens - Sci-Fi Enhanced
const neonColors: Record<string, {
  name: string
  glow: string
  textShadow: string
  shades: Record<string, string>
}> = {
  emerald: {
    name: 'Neon Emerald',
    glow: '0 0 20px rgba(16, 185, 129, 0.5), 0 0 40px rgba(16, 185, 129, 0.3)',
    textShadow: '0 0 10px rgba(16, 185, 129, 0.8)',
    shades: {
      50: '#E6FFF5',
      100: '#B3FFE2',
      200: '#80FFCF',
      300: '#4DFFBC',
      400: '#1AFFA9',
      500: '#10B981',
      600: '#0D9668',
      700: '#0A7A55',
      800: '#065E41',
      900: '#03412C',
    }
  },
  cyan: {
    name: 'Neon Cyan',
    glow: '0 0 20px rgba(6, 182, 212, 0.5), 0 0 40px rgba(6, 182, 212, 0.3)',
    textShadow: '0 0 10px rgba(6, 182, 212, 0.8)',
    shades: {
      50: '#E0FFFF',
      100: '#B3FEFE',
      200: '#80FEFE',
      300: '#4DFEFE',
      400: '#1AFEFE',
      500: '#06B6D4',
      600: '#0596A8',
      700: '#047B8B',
      800: '#03606E',
      900: '#024051',
    }
  },
  purple: {
    name: 'Neon Purple',
    glow: '0 0 20px rgba(139, 92, 246, 0.5), 0 0 40px rgba(139, 92, 246, 0.3)',
    textShadow: '0 0 10px rgba(139, 92, 246, 0.8)',
    shades: {
      50: '#F3E8FF',
      100: '#E9D5FF',
      200: '#D8B4FE',
      300: '#C084FC',
      400: '#A855F7',
      500: '#8B5CF6',
      600: '#7C3AED',
      700: '#6D28D9',
      800: '#5B21B6',
      900: '#4C1D95',
    }
  },
  orange: {
    name: 'Neon Orange',
    glow: '0 0 20px rgba(249, 115, 22, 0.5), 0 0 40px rgba(249, 115, 22, 0.3)',
    textShadow: '0 0 10px rgba(249, 115, 22, 0.8)',
    shades: {
      50: '#FFF7ED',
      100: '#FFEDD5',
      200: '#FED7AA',
      300: '#FDBA74',
      400: '#FB923C',
      500: '#F97316',
      600: '#EA580C',
      700: '#C2410C',
      800: '#9A3412',
      900: '#7C2D12',
    }
  },
  pink: {
    name: 'Neon Pink',
    glow: '0 0 20px rgba(236, 72, 153, 0.5), 0 0 40px rgba(236, 72, 153, 0.3)',
    textShadow: '0 0 10px rgba(236, 72, 153, 0.8)',
    shades: {
      50: '#FDF2F8',
      100: '#FCE7F3',
      200: '#FBCFE8',
      300: '#F9A8D4',
      400: '#F472B6',
      500: '#EC4899',
      600: '#DB2777',
      700: '#BE185D',
      800: '#9D174D',
      900: '#831843',
    }
  },
  blue: {
    name: 'Neon Blue',
    glow: '0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3)',
    textShadow: '0 0 10px rgba(59, 130, 246, 0.8)',
    shades: {
      50: '#EFF6FF',
      100: '#DBEAFE',
      200: '#BFDBFE',
      300: '#93C5FD',
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#2563EB',
      700: '#1D4ED8',
      800: '#1E40AF',
      900: '#1E3A8A',
    }
  }
}

const semanticColors = [
  { name: 'Success', color: '#10B981', glow: 'emerald', description: 'Confirmações, estados positivos' },
  { name: 'Warning', color: '#F59E0B', glow: 'orange', description: 'Alertas, atenção' },
  { name: 'Error', color: '#EF4444', glow: 'rgba(239, 68, 68, 0.5)', description: 'Erros, estados críticos' },
  { name: 'Info', color: '#3B82F6', glow: 'blue', description: 'Informações, dicas' },
]

const gradientPresets = [
  { 
    name: 'Nexus Glow', 
    value: 'linear-gradient(135deg, #10B981 0%, #06B6D4 50%, #3B82F6 100%)',
    description: 'Primary brand gradient'
  },
  { 
    name: 'AI Neural', 
    value: 'linear-gradient(135deg, #8B5CF6 0%, #10B981 50%, #06B6D4 100%)',
    description: 'AI features & intelligence'
  },
  { 
    name: 'Energy Pulse', 
    value: 'linear-gradient(135deg, #F97316 0%, #EF4444 50%, #EC4899 100%)',
    description: 'High energy & alerts'
  },
  { 
    name: 'Deep Space', 
    value: 'linear-gradient(180deg, #1F2937 0%, #111827 50%, #0F172A 100%)',
    description: 'Dark backgrounds'
  },
  { 
    name: 'Cyber Grid', 
    value: 'linear-gradient(90deg, rgba(16,185,129,0.1) 0%, rgba(6,182,212,0.2) 50%, rgba(59,130,246,0.1) 100%)',
    description: 'Subtle overlays'
  },
  { 
    name: 'Hologram', 
    value: 'linear-gradient(135deg, rgba(139,92,246,0.3) 0%, rgba(6,182,212,0.3) 50%, rgba(16,185,129,0.3) 100%)',
    description: 'Glassmorphism overlays'
  }
]

const colorKeys = Object.keys(neonColors)

function NeonColorSwatch({ 
  shade, 
  hex, 
  index
}: { 
  shade: string
  hex: string
  index: number
}) {
  const [copied, setCopied] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  
  const isNeonShade = ['400', '500', '600'].includes(shade)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(hex)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      key={shade + hex}
      variants={swatchVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ delay: index * 0.02 }}
      whileHover={{ scale: 1.05, y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group cursor-pointer relative"
      onClick={copyToClipboard}
    >
      {/* Glow Effect Behind */}
      {isNeonShade && (
        <motion.div 
          className="absolute inset-0 rounded-lg blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300"
          style={{ 
            backgroundColor: hex,
            boxShadow: `0 0 30px ${hex}`
          }}
        />
      )}
      
      <div 
        className="relative w-full aspect-square rounded-lg mb-2 overflow-hidden border border-white/10 transition-all duration-300"
        style={{ 
          backgroundColor: hex,
          boxShadow: isHovered && isNeonShade ? `0 0 20px ${hex}, 0 0 40px ${hex}` : undefined
        }}
      >
        {/* Scan Line Effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-all backdrop-blur-[2px]">
          {copied ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1 text-white"
            >
              <Check className="w-4 h-4" />
              <span className="text-xs font-medium">Copied!</span>
            </motion.div>
          ) : (
            <Copy className="w-4 h-4 text-white" />
          )}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium truncate">{shade}</p>
        <p className="text-xs text-muted-foreground font-mono">{hex}</p>
      </div>
    </motion.div>
  )
}

export default function ColorSystem() {
  const [activeTab, setActiveTab] = useState('emerald')
  const currentColor = neonColors[activeTab]

  return (
    <motion.div 
      className="space-y-8"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
          Color System
        </h1>
        <p className="text-muted-foreground mt-2">
          Paleta de cores neon sci-fi derivada da análise de 12 referências de UI SaaS premium. 
          Otimizada para dashboards futuristas com efeitos de glow.
        </p>
      </motion.div>

      {/* Design Rationale */}
      <motion.div variants={itemVariants}>
        <Card className="relative overflow-hidden border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-cyan-500/5 to-primary/5" />
          <CardHeader className="relative">
            <CardTitle className="text-lg flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Por que Neon Emerald como Primary?
            </CardTitle>
          </CardHeader>
          <CardContent className="relative text-sm text-muted-foreground">
            <p>
              A análise revelou que <strong className="text-primary">tons neon (#10B981)</strong> são 
              predominantes em interfaces enterprise modernas com aspecto sci-fi:
            </p>
            <ul className="list-none mt-3 space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--neon-emerald)]" />
                <span><strong className="text-foreground">Confiança tecnológica</strong> - Perfeito para AI e cybersecurity</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_var(--neon-cyan)]" />
                <span><strong className="text-foreground">Alta visibilidade</strong> - Se destaca em dark mode</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_var(--neon-purple)]" />
                <span><strong className="text-foreground">Estética futurista</strong> - Glow effects naturais</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* Neon Color Palettes with Sliding Indicator */}
      <motion.div variants={itemVariants}>
        <div className="w-full">
          {/* Custom Tab Navigation with Sliding Indicator using layoutId */}
          <div className="grid w-full grid-cols-6 gap-1 h-auto p-1.5 bg-muted/30 backdrop-blur-sm rounded-lg">
            {colorKeys.map((key) => {
              const color = neonColors[key]
              const isActive = activeTab === key
              
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className="relative flex items-center justify-center gap-2 px-3 py-2 rounded-md transition-colors duration-200"
                >
                  {/* Sliding Active Background - uses layoutId for smooth animation */}
                  {isActive && (
                    <motion.div
                      layoutId="colorTabIndicator"
                      className="absolute inset-0 rounded-md pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${color.shades[500]}15, ${color.shades[500]}10)`,
                        border: `1px solid ${color.shades[500]}40`,
                        boxShadow: `0 0 20px ${color.shades[500]}20, inset 0 0 15px ${color.shades[500]}10`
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
                  
                  <motion.div 
                    className="w-3 h-3 rounded-full relative z-10"
                    style={{ 
                      backgroundColor: color.shades[500],
                      boxShadow: isActive 
                        ? `0 0 12px ${color.shades[500]}, 0 0 24px ${color.shades[500]}50` 
                        : `0 0 6px ${color.shades[500]}40`
                    }}
                    animate={{ 
                      scale: isActive ? 1.3 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  />
                  <span className={`hidden sm:inline capitalize relative z-10 transition-colors duration-200 ${
                    isActive ? 'text-foreground font-medium' : 'text-muted-foreground'
                  }`}>
                    {key}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Color Content Card - Stays in place, only content transforms */}
          <Card className="border-primary/10 overflow-hidden mt-6">
            <CardHeader className="bg-gradient-to-r from-transparent via-primary/5 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <motion.span
                      key={activeTab + '-name'}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                      {currentColor.name}
                    </motion.span>
                    <Badge 
                      variant="outline" 
                      className="border-primary/30 text-primary"
                      style={{ boxShadow: `0 0 10px ${currentColor.shades[500]}40` }}
                    >
                      Primary
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Cor neon com efeito de glow para interfaces sci-fi
                  </CardDescription>
                </div>
                <motion.div 
                  key={activeTab + '-preview'}
                  className="w-16 h-16 rounded-xl"
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 250, damping: 20 }}
                  style={{ 
                    backgroundColor: currentColor.shades[500],
                    boxShadow: currentColor.glow
                  }}
                />
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Swatches Grid with Crossfade */}
              <motion.div 
                className="grid grid-cols-5 sm:grid-cols-10 gap-4"
                layout
              >
                {Object.entries(currentColor.shades).map(([shade, hex], index) => (
                  <NeonColorSwatch
                    key={activeTab + '-' + shade}
                    shade={shade}
                    hex={hex}
                    index={index}
                  />
                ))}
              </motion.div>
              
              {/* Glow CSS */}
              <motion.div 
                key={activeTab + '-css'}
                className="mt-6 p-4 rounded-lg bg-muted/30 border border-primary/10 font-mono text-xs"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-muted-foreground mb-2">Glow Effect CSS:</p>
                <code className="text-primary">box-shadow: {currentColor.glow};</code>
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Semantic Colors with Neon Glow */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Semantic Neon States</CardTitle>
            <CardDescription>
              Cores semânticas com efeitos de glow para feedback visual impactante
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {semanticColors.map((item) => (
                <motion.div
                  key={item.name}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group relative"
                >
                  <div 
                    className="p-4 rounded-lg border border-white/10 bg-card relative overflow-hidden"
                    style={{
                      boxShadow: `0 0 20px ${item.color}30`
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                    <div className="relative flex items-center gap-4">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold"
                        style={{ 
                          backgroundColor: item.color,
                          boxShadow: `0 0 20px ${item.color}, 0 0 40px ${item.color}50`
                        }}
                      >
                        {item.name[0]}
                      </div>
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground font-mono">{item.color}</p>
                        <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Gradient Presets */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Gradient Presets</CardTitle>
            <CardDescription>
              Gradientes pré-definidos para backgrounds, borders e efeitos visuais sci-fi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {gradientPresets.map((gradient) => (
                <motion.div
                  key={gradient.name}
                  whileHover={{ scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <div 
                    className="h-24 rounded-lg mb-2 relative overflow-hidden border border-white/10"
                    style={{ 
                      background: gradient.value,
                      boxShadow: '0 0 30px rgba(16, 185, 129, 0.2)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <p className="font-medium text-sm">{gradient.name}</p>
                  <p className="text-xs text-muted-foreground">{gradient.description}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Usage Guidelines */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Usage Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--neon-emerald)]" />
                  Distribuição de Cores
                </h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex justify-between p-2 rounded bg-muted/30">
                    <span>60% Dark/Neutral</span>
                    <Badge variant="outline">Backgrounds</Badge>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-muted/30">
                    <span>30% Secondary</span>
                    <Badge variant="outline">UI Elements</Badge>
                  </div>
                  <div className="flex justify-between p-2 rounded bg-primary/10 border border-primary/20">
                    <span className="text-primary">10% Neon Accent</span>
                    <Badge className="bg-primary/20 text-primary">CTAs & Focus</Badge>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_var(--neon-cyan)]" />
                  Glow Intensity Guide
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 p-2 rounded bg-muted/30">
                    <div className="w-4 h-4 rounded bg-primary/50" />
                    <span>Low: Static elements, borders</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded bg-muted/30">
                    <div className="w-4 h-4 rounded bg-primary shadow-[0_0_10px_var(--neon-emerald)]" />
                    <span>Medium: Interactive elements</span>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded bg-muted/30">
                    <div className="w-4 h-4 rounded bg-primary shadow-[0_0_20px_var(--neon-emerald),0_0_40px_var(--neon-emerald)]" />
                    <span>High: CTAs, Active states</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
