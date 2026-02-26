'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, CheckCircle } from 'lucide-react'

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

const contrastRequirements = [
  { type: 'Normal Text', ratio: '4.5:1' },
  { type: 'Large Text', ratio: '3:1' },
  { type: 'UI Components', ratio: '3:1' },
]

const checklist = [
  { category: 'Visual', items: ['Contraste mínimo 4.5:1', 'Focus states visíveis', 'Fonte mínimo 12px'] },
  { category: 'Interaction', items: ['Navegação por teclado', 'Focus trap em modais', 'Skip links'] },
]

export default function AccessibilitySystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Accessibility System</h1>
        <p className="text-muted-foreground mt-2">Diretrizes de acessibilidade WCAG AA.</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Contrast Requirements</CardTitle>
            <CardDescription>Requisitos mínimos de contraste</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              {contrastRequirements.map((item) => (
                <div key={item.type} className="p-4 rounded-lg bg-muted/20 border border-primary/10">
                  <p className="font-medium">{item.type}</p>
                  <Badge className="mt-2 bg-primary/10 text-primary border-primary/20">{item.ratio}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Accessibility Checklist</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {checklist.map((section) => (
                <div key={section.category} className="space-y-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_var(--neon-emerald)]" />
                    {section.category}
                  </h4>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        {item}
                      </li>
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
