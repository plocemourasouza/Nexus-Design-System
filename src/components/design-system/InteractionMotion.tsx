'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { 
  Sparkles, ArrowRight, ArrowLeft, Zap, Layers, 
  Move, RotateCw, Maximize2, Minimize2, Eye, EyeOff,
  ChevronRight, Play, RefreshCw, Copy, Check, Plus
} from 'lucide-react'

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

const motionTokens = {
  duration: { 
    instant: '50ms', 
    fast: '150ms', 
    normal: '200ms', 
    slow: '300ms',
    slower: '500ms'
  },
  easing: { 
    ease: 'ease-out', 
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
    smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)'
  }
}

// Page Transition Presets
const pageTransitions = {
  fade: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.3 }
  },
  slideRight: {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 100 },
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  slideUp: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  scale: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.05 },
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  },
  blur: {
    initial: { opacity: 0, filter: 'blur(10px)' },
    animate: { opacity: 1, filter: 'blur(0px)' },
    exit: { opacity: 0, filter: 'blur(10px)' },
    transition: { duration: 0.3 }
  },
  flip: {
    initial: { opacity: 0, rotateY: -90 },
    animate: { opacity: 1, rotateY: 0 },
    exit: { opacity: 0, rotateY: 90 },
    transition: { type: 'spring', stiffness: 300, damping: 30 }
  }
}

// Code snippet component
function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false)
  
  return (
    <div className="relative rounded-lg bg-muted/30 border border-border/50 overflow-hidden">
      {title && (
        <div className="px-3 py-2 border-b border-border/30 text-xs text-muted-foreground font-medium">
          {title}
        </div>
      )}
      <pre className="p-4 text-sm font-mono overflow-x-auto">
        <code>{code}</code>
      </pre>
      <Button
        variant="ghost"
        size="sm"
        className="absolute top-2 right-2 h-7 w-7 p-0"
        onClick={() => {
          navigator.clipboard.writeText(code)
          setCopied(true)
          setTimeout(() => setCopied(false), 2000)
        }}
      >
        {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
      </Button>
    </div>
  )
}

// Page Transition Demo
function PageTransitionDemo() {
  const [currentPage, setCurrentPage] = useState(0)
  const [transitionType, setTransitionType] = useState<keyof typeof pageTransitions>('fade')
  const [direction, setDirection] = useState(1)
  
  const pages = [
    { id: 0, title: 'Página Inicial', color: 'from-primary/20 to-cyan-500/20', content: 'Bem-vindo ao sistema' },
    { id: 1, title: 'Dashboard', color: 'from-purple-500/20 to-pink-500/20', content: 'Visualize seus dados' },
    { id: 2, title: 'Configurações', color: 'from-amber-500/20 to-orange-500/20', content: 'Personalize sua experiência' },
  ]
  
  const goToPage = (newPage: number, dir: number) => {
    setDirection(dir)
    setCurrentPage(newPage)
  }
  
  const variants = pageTransitions[transitionType]
  
  return (
    <div className="space-y-4">
      {/* Transition Type Selector */}
      <div className="flex flex-wrap gap-2">
        {Object.keys(pageTransitions).map((type) => (
          <Button
            key={type}
            variant={transitionType === type ? 'default' : 'outline'}
            size="sm"
            onClick={() => setTransitionType(type as keyof typeof pageTransitions)}
            className="capitalize"
          >
            {type}
          </Button>
        ))}
      </div>
      
      {/* Page Container */}
      <div className="relative h-64 overflow-hidden rounded-xl border border-border/50 bg-muted/10">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            transition={variants.transition}
            className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${pages[currentPage].color}`}
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground">{pages[currentPage].title}</h3>
              <p className="text-muted-foreground mt-2">{pages[currentPage].content}</p>
              <Badge variant="outline" className="mt-4">
                Página {currentPage + 1} de {pages.length}
              </Badge>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Navigation */}
      <div className="flex justify-center gap-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => goToPage(Math.max(0, currentPage - 1), -1)}
          disabled={currentPage === 0}
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Anterior
        </Button>
        <Button
          size="sm"
          onClick={() => goToPage(Math.min(pages.length - 1, currentPage + 1), 1)}
          disabled={currentPage === pages.length - 1}
        >
          Próxima
          <ArrowRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    </div>
  )
}

// Fade Effects Demo
function FadeEffectsDemo() {
  const [showElements, setShowElements] = useState([true, true, true, true])
  
  const fadeVariants = [
    { name: 'Fade Simple', initial: { opacity: 0 }, animate: { opacity: 1 } },
    { name: 'Fade Up', initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } },
    { name: 'Fade Scale', initial: { opacity: 0, scale: 0.8 }, animate: { opacity: 1, scale: 1 } },
    { name: 'Fade Blur', initial: { opacity: 0, filter: 'blur(8px)' }, animate: { opacity: 1, filter: 'blur(0px)' } },
  ]
  
  const toggleElement = (index: number) => {
    setShowElements(prev => prev.map((v, i) => i === index ? !v : v))
  }
  
  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap">
        {fadeVariants.map((_, index) => (
          <Button
            key={index}
            variant={showElements[index] ? 'default' : 'outline'}
            size="sm"
            onClick={() => toggleElement(index)}
          >
            {showElements[index] ? <Eye className="w-4 h-4 mr-1" /> : <EyeOff className="w-4 h-4 mr-1" />}
            Elemento {index + 1}
          </Button>
        ))}
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {fadeVariants.map((variant, index) => (
          <AnimatePresence key={index} mode="wait">
            {showElements[index] && (
              <motion.div
                initial={variant.initial}
                animate={variant.animate}
                exit={variant.initial}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-cyan-500/10 border border-primary/20 text-center"
              >
                <p className="font-medium text-foreground">{variant.name}</p>
                <p className="text-xs text-muted-foreground mt-1">Click button to toggle</p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  )
}

// Stagger Animation Demo
function StaggerDemo() {
  const [key, setKey] = useState(0)
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }
  
  const staggerItem = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 300, damping: 24 }
    }
  }
  
  return (
    <div className="space-y-4">
      <Button variant="outline" size="sm" onClick={() => setKey(k => k + 1)}>
        <RefreshCw className="w-4 h-4 mr-2" />
        Replay Animation
      </Button>
      
      <motion.div
        key={key}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-6 gap-3"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            variants={staggerItem}
            className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-cyan-500/20 border border-primary/20 flex items-center justify-center"
          >
            <span className="text-sm font-medium">{i + 1}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

// Interactive Hover States
function HoverStatesDemo() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <motion.div
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
        className="p-6 rounded-xl bg-muted/30 border border-border/50 text-center cursor-pointer hover:border-primary/30 transition-colors"
      >
        <Move className="w-6 h-6 mx-auto mb-2 text-primary" />
        <p className="font-medium text-sm">Lift</p>
      </motion.div>
      
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="p-6 rounded-xl bg-muted/30 border border-border/50 text-center cursor-pointer hover:border-primary/30 transition-colors"
      >
        <Maximize2 className="w-6 h-6 mx-auto mb-2 text-primary" />
        <p className="font-medium text-sm">Scale</p>
      </motion.div>
      
      <motion.div
        whileHover={{ rotate: 5 }}
        whileTap={{ rotate: -5 }}
        className="p-6 rounded-xl bg-muted/30 border border-border/50 text-center cursor-pointer hover:border-primary/30 transition-colors"
      >
        <RotateCw className="w-6 h-6 mx-auto mb-2 text-primary" />
        <p className="font-medium text-sm">Rotate</p>
      </motion.div>
      
      <motion.div
        whileHover={{ 
          boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)',
          borderColor: 'rgba(16, 185, 129, 0.5)'
        }}
        className="p-6 rounded-xl bg-muted/30 border border-border/50 text-center cursor-pointer transition-all"
      >
        <Zap className="w-6 h-6 mx-auto mb-2 text-primary" />
        <p className="font-medium text-sm">Glow</p>
      </motion.div>
    </div>
  )
}

// Loading Animations
function LoadingAnimationsDemo() {
  return (
    <div className="grid grid-cols-5 gap-4">
      <div className="text-center p-4 rounded-xl bg-muted/20 border border-border/50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-10 h-10 rounded-full border-3 border-primary/30 border-t-primary mx-auto"
          style={{ borderWidth: '3px' }}
        />
        <p className="text-xs text-muted-foreground mt-3">Spinner</p>
      </div>
      
      <div className="text-center p-4 rounded-xl bg-muted/20 border border-border/50">
        <motion.div
          animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1, 0.9] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-10 h-10 rounded-full bg-primary mx-auto shadow-[0_0_15px_rgba(16,185,129,0.5)]"
        />
        <p className="text-xs text-muted-foreground mt-3">Pulse</p>
      </div>
      
      <div className="text-center p-4 rounded-xl bg-muted/20 border border-border/50">
        <div className="flex justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
              className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_8px_rgba(16,185,129,0.6)]"
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">Bounce</p>
      </div>
      
      <div className="text-center p-4 rounded-xl bg-muted/20 border border-border/50">
        <div className="w-10 h-10 mx-auto overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="w-full h-1/2 bg-gradient-to-b from-primary/50 to-primary"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-3">Shimmer</p>
      </div>
      
      <div className="text-center p-4 rounded-xl bg-muted/20 border border-border/50">
        <motion.div
          animate={{ width: ['0%', '100%', '0%'] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-2 bg-primary rounded mx-auto shadow-[0_0_10px_rgba(16,185,129,0.5)]"
          style={{ minWidth: '40px' }}
        />
        <p className="text-xs text-muted-foreground mt-3">Progress</p>
      </div>
    </div>
  )
}

// AI Thinking Patterns
function AIPatternsDemo() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20">
        <motion.div
          animate={{ 
            boxShadow: [
              '0 0 0 0 rgba(139, 92, 246, 0.4)',
              '0 0 0 25px rgba(139, 92, 246, 0)',
            ]
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 mx-auto flex items-center justify-center"
        >
          <span className="text-white text-lg font-bold">AI</span>
        </motion.div>
        <p className="text-sm text-muted-foreground mt-3">Thinking Pulse</p>
      </div>
      
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-cyan-500/10 to-primary/10 border border-cyan-500/20">
        <div className="flex justify-center gap-1.5 h-10 items-end">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
              className="w-2 h-8 rounded-full bg-gradient-to-t from-cyan-500 to-primary"
              style={{ originY: 1 }}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-3">Data Stream</p>
      </div>
      
      <div className="text-center p-6 rounded-xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20">
        <motion.div
          animate={{ 
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-14 h-14 mx-auto flex items-center justify-center"
        >
          <div className="w-4 h-4 rounded-full bg-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
          <div className="absolute w-14 h-14 rounded-full border-2 border-dashed border-amber-500/50" />
        </motion.div>
        <p className="text-sm text-muted-foreground mt-3">Processing</p>
      </div>
    </div>
  )
}

// List Animation Demo
function ListAnimationDemo() {
  const [items, setItems] = useState(['Item 1', 'Item 2', 'Item 3', 'Item 4'])
  const [key, setKey] = useState(0)
  
  const addItem = () => {
    setItems(prev => [...prev, `Item ${prev.length + 1}`])
  }
  
  const removeItem = (index: number) => {
    setItems(prev => prev.filter((_, i) => i !== index))
  }
  
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={addItem}>
          <Plus className="w-4 h-4 mr-1" />
          Add Item
        </Button>
        <Button variant="outline" size="sm" onClick={() => setKey(k => k + 1)}>
          <RefreshCw className="w-4 h-4 mr-1" />
          Replay
        </Button>
      </div>
      
      <motion.div
        key={key}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
          }
        }}
        className="space-y-2"
      >
        <AnimatePresence>
          {items.map((item, index) => (
            <motion.div
              key={item}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0 }
              }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50"
            >
              <div className="flex items-center gap-2">
                <ChevronRight className="w-4 h-4 text-primary" />
                <span>{item}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 text-muted-foreground hover:text-red-500"
                onClick={() => removeItem(index)}
              >
                ×
              </Button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

// Entrance Animations
function EntranceDemo() {
  const [show, setShow] = useState(true)
  
  const entrances = [
    { 
      name: 'Slide In', 
      initial: { opacity: 0, x: -50 }, 
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 50 }
    },
    { 
      name: 'Fade Up', 
      initial: { opacity: 0, y: 30 }, 
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -30 }
    },
    { 
      name: 'Scale In', 
      initial: { opacity: 0, scale: 0 }, 
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0 }
    },
    { 
      name: 'Blur In', 
      initial: { opacity: 0, filter: 'blur(10px)' }, 
      animate: { opacity: 1, filter: 'blur(0px)' },
      exit: { opacity: 0, filter: 'blur(10px)' }
    },
  ]
  
  return (
    <div className="space-y-4">
      <Button variant="outline" size="sm" onClick={() => setShow(s => !s)}>
        {show ? <EyeOff className="w-4 h-4 mr-1" /> : <Eye className="w-4 h-4 mr-1" />}
        Toggle Elements
      </Button>
      
      <div className="grid grid-cols-4 gap-4">
        {entrances.map((entrance, index) => (
          <AnimatePresence key={index} mode="wait">
            {show && (
              <motion.div
                initial={entrance.initial}
                animate={entrance.animate}
                exit={entrance.exit}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-cyan-500/10 border border-primary/20 text-center"
              >
                <p className="font-medium text-foreground">{entrance.name}</p>
              </motion.div>
            )}
          </AnimatePresence>
        ))}
      </div>
    </div>
  )
}

export default function InteractionMotion() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Motion System</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Interaction & Motion</h1>
        <p className="text-muted-foreground mt-2">
          Sistema completo de animações e transições com efeitos neon e sci-fi.
        </p>
      </motion.div>

      {/* Motion Tokens */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Motion Tokens
            </CardTitle>
            <CardDescription>Valores base para consistência de animações</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">Duration</h4>
                <div className="space-y-2">
                  {Object.entries(motionTokens.duration).map(([name, value]) => (
                    <div key={name} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border/30">
                      <code className="text-sm font-mono">{name}</code>
                      <Badge variant="outline" className="font-mono">{value}</Badge>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-foreground">Easing Functions</h4>
                <div className="space-y-2">
                  {Object.entries(motionTokens.easing).map(([name, value]) => (
                    <div key={name} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border/30">
                      <code className="text-sm font-mono">{name}</code>
                      <Badge variant="outline" className="font-mono text-xs">{value}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Page Transitions */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Page Transitions
            </CardTitle>
            <CardDescription>
              Transições entre telas com diferentes efeitos visuais
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PageTransitionDemo />
          </CardContent>
        </Card>
      </motion.div>

      {/* Fade Effects */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" />
              Fade Effects
            </CardTitle>
            <CardDescription>
              Variações de fade para entradas e saídas de elementos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FadeEffectsDemo />
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Animation Tabs */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Animation Patterns</CardTitle>
            <CardDescription>Padrões de animação prontos para uso</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="hover" className="w-full">
              <TabsList className="bg-muted/30 grid grid-cols-6 w-full">
                <TabsTrigger value="hover">Hover</TabsTrigger>
                <TabsTrigger value="loading">Loading</TabsTrigger>
                <TabsTrigger value="ai">AI Patterns</TabsTrigger>
                <TabsTrigger value="stagger">Stagger</TabsTrigger>
                <TabsTrigger value="list">List</TabsTrigger>
                <TabsTrigger value="entrance">Entrance</TabsTrigger>
              </TabsList>

              <TabsContent value="hover" className="mt-6">
                <HoverStatesDemo />
              </TabsContent>

              <TabsContent value="loading" className="mt-6">
                <LoadingAnimationsDemo />
              </TabsContent>

              <TabsContent value="ai" className="mt-6">
                <AIPatternsDemo />
              </TabsContent>
              
              <TabsContent value="stagger" className="mt-6">
                <StaggerDemo />
              </TabsContent>
              
              <TabsContent value="list" className="mt-6">
                <ListAnimationDemo />
              </TabsContent>
              
              <TabsContent value="entrance" className="mt-6">
                <EntranceDemo />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>

      {/* Code Examples */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="w-5 h-5 text-primary" />
              Code Examples
            </CardTitle>
            <CardDescription>Exemplos de código para implementar animações</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Page Transition Code */}
            <div>
              <h4 className="text-sm font-medium mb-3">Page Transition</h4>
              <CodeBlock 
                title="page-transition.tsx"
                code={`// Page transition with AnimatePresence
import { motion, AnimatePresence } from 'framer-motion'

const pageVariants = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 100 }
}

function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageId}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {/* Page content */}
      </motion.div>
    </AnimatePresence>
  )
}`}
              />
            </div>
            
            {/* Fade Effect Code */}
            <div>
              <h4 className="text-sm font-medium mb-3">Fade with Blur</h4>
              <CodeBlock 
                title="fade-blur.tsx"
                code={`// Fade with blur effect
const fadeBlurVariants = {
  initial: { 
    opacity: 0, 
    filter: 'blur(10px)' 
  },
  animate: { 
    opacity: 1, 
    filter: 'blur(0px)',
    transition: { duration: 0.4, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    filter: 'blur(10px)',
    transition: { duration: 0.2 }
  }
}

// Usage
<motion.div variants={fadeBlurVariants} />
`}
              />
            </div>
            
            {/* Stagger Code */}
            <div>
              <h4 className="text-sm font-medium mb-3">Stagger Animation</h4>
              <CodeBlock 
                title="stagger.tsx"
                code={`// Stagger children animation
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', stiffness: 300 }
  }
}

// Usage
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map(item => (
    <motion.div key={item.id} variants={itemVariants} />
  ))}
</motion.div>`}
              />
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
