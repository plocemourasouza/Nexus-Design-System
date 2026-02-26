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

const spacingScale = [
  { token: '--space-1', value: '4px', usage: 'Micro spacing' },
  { token: '--space-2', value: '8px', usage: 'Tight padding' },
  { token: '--space-4', value: '16px', usage: 'Standard padding' },
  { token: '--space-6', value: '24px', usage: 'Large padding' },
  { token: '--space-8', value: '32px', usage: 'Section margins' },
  { token: '--space-12', value: '48px', usage: 'Major sections' },
]

export default function SpacingSystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Spacing System</h1>
        <p className="text-muted-foreground mt-2">Sistema de espaçamento baseado em escala 4pt.</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Spacing Scale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {spacingScale.map((item, index) => (
                <motion.div
                  key={item.token}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/20 border border-primary/5"
                >
                  <code className="text-sm font-mono w-28">{item.token}</code>
                  <Badge variant="outline">{item.value}</Badge>
                  <div className="bg-primary/30 rounded h-3" style={{ width: item.value }} />
                  <span className="text-sm text-muted-foreground">{item.usage}</span>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Grid System</CardTitle>
            <CardDescription>Sistema de grid de 12 colunas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-12 gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.02 }}
                  className="h-16 bg-primary/20 rounded border border-primary/30 flex items-center justify-center text-sm font-mono shadow-[0_0_10px_rgba(16,185,129,0.1)]"
                >
                  {i + 1}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
