'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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

const radiusScale = [
  { name: 'SM', value: '4px', usage: 'Badges' },
  { name: 'MD', value: '6px', usage: 'Buttons' },
  { name: 'LG', value: '8px', usage: 'Cards' },
  { name: 'XL', value: '12px', usage: 'Modals' },
  { name: '2XL', value: '16px', usage: 'Large containers' },
  { name: 'Full', value: '9999px', usage: 'Pills, Avatars' },
]

export default function BorderSystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Border Radius System</h1>
        <p className="text-muted-foreground mt-2">Sistema de border radius consistente.</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Radius Scale</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-6">
              {radiusScale.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="text-center"
                >
                  <div 
                    className="w-full aspect-square bg-primary/20 border-2 border-primary/40 mb-3 transition-all hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                    style={{ borderRadius: item.value }}
                  />
                  <p className="font-medium">{item.name}</p>
                  <Badge variant="outline" className="mt-1">{item.value}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{item.usage}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Border Examples</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              <Button className="border-glow-emerald">Emerald Glow</Button>
              <Button variant="outline" className="border-primary/50 hover:border-primary hover:shadow-[0_0_15px_rgba(16,185,129,0.3)]">Outline Glow</Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
