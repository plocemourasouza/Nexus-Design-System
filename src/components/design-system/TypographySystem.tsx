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

const typeScale = [
  { name: 'Display 1', size: '4rem', px: 64, weight: 700, usage: 'Hero headlines, large metrics' },
  { name: 'Display 2', size: '3rem', px: 48, weight: 700, usage: 'Page titles' },
  { name: 'Heading 1', size: '2.25rem', px: 36, weight: 700, usage: 'Section headers' },
  { name: 'Heading 2', size: '1.5rem', px: 24, weight: 600, usage: 'Card titles' },
  { name: 'Body', size: '1rem', px: 16, weight: 400, usage: 'Default text' },
  { name: 'Caption', size: '0.75rem', px: 12, weight: 400, usage: 'Metadata, labels' },
]

export default function TypographySystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Typography System</h1>
        <p className="text-muted-foreground mt-2">
          Sistema tipográfico otimizado para dashboards densos com hierarquia clara.
        </p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Font Family</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-lg bg-gradient-to-br from-primary/5 to-transparent border border-primary/10">
                <p className="text-sm text-muted-foreground mb-2">Primary Font</p>
                <p className="text-3xl font-bold text-primary">Inter</p>
                <Badge className="mt-3 bg-primary/10 text-primary border-primary/20">Sans-serif</Badge>
              </div>
              <div className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/5 to-transparent border border-cyan-500/10">
                <p className="text-sm text-muted-foreground mb-2">Monospace Font</p>
                <p className="text-3xl font-bold text-cyan-500 font-mono">JetBrains</p>
                <Badge className="mt-3 bg-cyan-500/10 text-cyan-500 border-cyan-500/20">Monospace</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Type Scale</CardTitle>
            <CardDescription>Escala tipográfica com tamanhos e pesos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {typeScale.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/20 border border-primary/5 hover:border-primary/20 transition-colors"
                >
                  <div className="w-32 flex-shrink-0">
                    <p className="font-medium">{item.name}</p>
                    <Badge variant="outline" className="mt-1">{item.px}px</Badge>
                  </div>
                  <p style={{ fontSize: item.size, fontWeight: item.weight }} className="flex-1 text-primary">
                    The quick brown fox
                  </p>
                  <p className="text-sm text-muted-foreground w-48">{item.usage}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
