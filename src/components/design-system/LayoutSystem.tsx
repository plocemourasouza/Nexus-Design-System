'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sparkles, Home, FolderOpen, Calendar, CheckSquare, MessageSquare } from 'lucide-react'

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

const breakpoints = [
  { name: 'sm', value: '640px', usage: 'Mobile' },
  { name: 'md', value: '768px', usage: 'Tablet' },
  { name: 'lg', value: '1024px', usage: 'Desktop' },
  { name: 'xl', value: '1280px', usage: 'Large Desktop' },
  { name: '2xl', value: '1536px', usage: 'Extra Large' },
]

export default function LayoutSystem() {
  return (
    <motion.div className="space-y-8" variants={containerVariants} initial="initial" animate="animate">
      <motion.div variants={itemVariants}>
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">Neon Enhanced</Badge>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Layout System</h1>
        <p className="text-muted-foreground mt-2">Sistema de layout para dashboards SaaS sci-fi.</p>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Dashboard Anatomy</CardTitle>
            <CardDescription>Estrutura padrão de dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-muted/20 rounded-lg border border-primary/10 overflow-hidden">
              <div className="flex h-full">
                <div className="w-[15%] bg-gradient-to-b from-primary/5 to-transparent border-r border-primary/10 p-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 shadow-[0_0_10px_rgba(16,185,129,0.2)] mb-4" />
                  {[Home, FolderOpen, Calendar, CheckSquare, MessageSquare].map((Icon, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.05 }}
                      className={`p-2 rounded-lg mb-2 ${i === 0 ? 'bg-primary/10 border border-primary/20' : 'hover:bg-muted/30'}`}
                    >
                      <Icon className="w-4 h-4 text-primary" />
                    </motion.div>
                  ))}
                </div>
                <div className="flex-1 flex flex-col">
                  <div className="h-[12%] border-b border-primary/10 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 flex items-center justify-between px-4">
                    <div className="h-4 w-24 bg-primary/20 rounded" />
                    <div className="flex gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10" />
                      <div className="w-6 h-6 rounded-full bg-cyan-500/10" />
                    </div>
                  </div>
                  <div className="flex-1 p-4 space-y-3">
                    <div className="grid grid-cols-4 gap-2 h-[20%]">
                      {[1,2,3,4].map(i => (
                        <motion.div 
                          key={i} 
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.6 + i * 0.05 }}
                          className="bg-card rounded-lg border border-primary/10 p-2"
                        />
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-2 h-[60%]">
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                        className="col-span-2 bg-card rounded-lg border border-primary/10 p-2"
                      />
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.85 }}
                        className="bg-card rounded-lg border border-primary/10 p-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Breakpoints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {breakpoints.map((bp, i) => (
                <motion.div
                  key={bp.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-4 rounded-lg bg-muted/20 border border-primary/10"
                >
                  <code className="text-lg font-bold text-primary">{bp.name}</code>
                  <Badge variant="outline" className="mt-2">{bp.value}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{bp.usage}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
