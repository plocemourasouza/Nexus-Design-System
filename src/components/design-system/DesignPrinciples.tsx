'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Eye, Layers, Zap, Shield, Brain, Target, Sparkles, Gauge, Layout } from 'lucide-react'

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

const principles = [
  {
    title: 'Clarity Over Decoration',
    icon: Eye,
    description: 'Every element must have a purpose. Remove anything that doesn\'t serve the user\'s goals.',
    color: 'emerald'
  },
  {
    title: 'Data-First Hierarchy',
    icon: Target,
    description: 'In enterprise dashboards, data is the hero. Design decisions optimize for data comprehension.',
    color: 'cyan'
  },
  {
    title: 'Modular Intelligence',
    icon: Layers,
    description: 'Build with reusable, composable components that scale.',
    color: 'purple'
  },
  {
    title: 'Enterprise Trust',
    icon: Shield,
    description: 'Design for confidence and reliability in high-stakes environments.',
    color: 'blue'
  },
  {
    title: 'Calm Complexity',
    icon: Brain,
    description: 'Manage information density without overwhelming the user.',
    color: 'pink'
  },
  {
    title: 'AI-Native Patterns',
    icon: Sparkles,
    description: 'Design for AI-augmented workflows that anticipate user needs.',
    color: 'orange'
  },
  {
    title: 'Performance Perception',
    icon: Gauge,
    description: 'Design for perceived performance. Interfaces should feel instant.',
    color: 'emerald'
  },
  {
    title: 'Inclusive by Default',
    icon: Layout,
    description: 'Accessibility is not optional. Every interaction must be possible via multiple inputs.',
    color: 'cyan'
  }
]

export default function DesignPrinciples() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Design Principles</h1>
        <p className="text-muted-foreground mt-2">Princípios fundamentais que guiam o Nexus Design System.</p>
      </motion.div>

      <div className="grid gap-4">
        {principles.map((principle, index) => (
          <motion.div
            key={principle.title}
            variants={itemVariants}
          >
            <Card className="border-primary/10 overflow-hidden group hover:border-primary/30 transition-colors">
              <CardContent className="p-4 flex items-start gap-4">
                <div className={`p-3 rounded-xl bg-${principle.color}-500/10 border border-${principle.color}-500/20`}>
                  <principle.icon className={`w-6 h-6 text-${principle.color}-500`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{principle.title}</h3>
                    <Badge variant="outline" className="text-xs">{index + 1}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{principle.description}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
