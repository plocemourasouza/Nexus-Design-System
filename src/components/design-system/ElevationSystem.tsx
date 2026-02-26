'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles } from 'lucide-react'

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

const elevationLevels = [
  { level: 0, shadow: 'none', usage: 'Flat' },
  { level: 1, shadow: '0 1px 2px rgba(0,0,0,0.05)', usage: 'Cards' },
  { level: 2, shadow: '0 4px 6px rgba(0,0,0,0.07)', usage: 'Dropdowns' },
  { level: 3, shadow: '0 10px 15px rgba(0,0,0,0.1)', usage: 'Modals' },
  { level: 4, shadow: '0 20px 25px rgba(0,0,0,0.15)', usage: 'Full-screen' },
]

export default function ElevationSystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Elevation & Shadows</h1>
        <p className="text-muted-foreground mt-2">Sistema de elevação com efeitos neon.</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Elevation Scale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {elevationLevels.map((item, index) => (
                <motion.div
                  key={item.level}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4"
                >
                  <Badge variant="outline">Level {item.level}</Badge>
                  <div 
                    className="flex-1 p-6 rounded-lg bg-card border border-primary/10"
                    style={{ boxShadow: item.shadow }}
                  >
                    <p className="font-mono text-xs text-muted-foreground">{item.shadow}</p>
                    <p className="text-sm mt-1">{item.usage}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Glow Elevation</CardTitle>
            <CardDescription>Efeitos de glow para dark mode</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              {['emerald', 'cyan', 'purple'].map((color, i) => (
                <motion.div
                  key={color}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-6 rounded-lg bg-${color}-500/10 border border-${color}-500/30`}
                  style={{ boxShadow: `0 0 30px var(--neon-${color})` }}
                >
                  <p className="text-sm font-medium capitalize">{color} Glow</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
