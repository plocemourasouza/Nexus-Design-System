'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from '@/components/ui/select'
import { Sparkles, Plus, Edit, Trash2, Search, Mail, Lock, MessageSquare, ChevronRight, Loader2, MoreHorizontal, ArrowUpDown, Filter, Download, Users, Shield, Clock, CheckCircle2, XCircle, AlertCircle, Globe, Layers, Zap } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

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

export default function ComponentLibrary() {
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
        <h1 className="text-3xl font-bold tracking-tight">Component Library</h1>
        <p className="text-muted-foreground mt-2">
          Biblioteca de componentes UI com visual sci-fi, glassmorphism e efeitos neon.
        </p>
      </motion.div>

      {/* Buttons */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />
          <CardHeader>
            <CardTitle>Neon Buttons</CardTitle>
            <CardDescription>
              Botões com efeitos de glow e estados interativos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Primary Buttons */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-muted-foreground">Primary Variants</h4>
              <div className="flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="relative overflow-hidden group">
                    <span className="relative z-10">Primary Glow</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-emerald-400 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)' }} />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="secondary" className="border border-primary/20 hover:border-primary/40 hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    Secondary
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="border-primary/30 hover:bg-primary/10 hover:border-primary hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    Outline Glow
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="ghost" className="hover:bg-primary/10 hover:text-primary">
                    Ghost
                  </Button>
                </motion.div>
              </div>
            </div>

            {/* Semantic Buttons */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-muted-foreground">Semantic States</h4>
              <div className="flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                    <Plus className="w-4 h-4 mr-2" /> Create
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="outline" className="border-cyan-500/30 text-cyan-500 hover:bg-cyan-500/10 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                    <Edit className="w-4 h-4 mr-2" /> Edit
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button variant="destructive" className="shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                  </Button>
                </motion.div>
              </div>
            </div>

            {/* Icon Buttons */}
            <div>
              <h4 className="text-sm font-medium mb-3 text-muted-foreground">Icon Buttons</h4>
              <div className="flex gap-3">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button size="icon" className="rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
                    <Plus className="w-4 h-4" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button size="icon" variant="outline" className="rounded-full border-primary/30 hover:border-primary hover:bg-primary/10">
                    <Edit className="w-4 h-4" />
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/10 hover:text-primary">
                    <Search className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Input Fields */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Glassmorphism Inputs</CardTitle>
            <CardDescription>
              Campos de entrada com efeito glass e focus neon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Default Input</label>
                  <Input 
                    placeholder="Enter text..." 
                    className="bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/30 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Search with Icon</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
                    <Input 
                      placeholder="Search..." 
                      className="pl-9 bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/30 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Email Input</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-500" />
                    <Input 
                      type="email" 
                      placeholder="email@example.com" 
                      className="pl-9 bg-muted/30 border-cyan-500/20 focus:border-cyan-500 focus:ring-cyan-500/30 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Password Input</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-500" />
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-9 bg-muted/30 border-purple-500/20 focus:border-purple-500 focus:ring-purple-500/30 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Error State</label>
                  <Input 
                    placeholder="Invalid input" 
                    className="bg-red-500/5 border-red-500/50 focus:border-red-500 focus:ring-red-500/30 focus:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                  />
                  <div className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                    This field is required
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Disabled</label>
                  <Input 
                    placeholder="Disabled input" 
                    disabled 
                    className="bg-muted/20"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Select Inputs */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-primary" />
              Neon Select Inputs
            </CardTitle>
            <CardDescription>
              Seletores com visual sci-fi e efeitos neon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Default Select */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Default Select</label>
                <Select>
                  <SelectTrigger className="w-full bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/30 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    <SelectValue placeholder="Select an option" />
                  </SelectTrigger>
                  <SelectContent className="border-primary/20 bg-popover/95 backdrop-blur-sm">
                    <SelectItem value="option1">Option One</SelectItem>
                    <SelectItem value="option2">Option Two</SelectItem>
                    <SelectItem value="option3">Option Three</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* With Icons */}
              <div className="space-y-3">
                <label className="text-sm font-medium">With Icons</label>
                <Select>
                  <SelectTrigger className="w-full bg-muted/30 border-cyan-500/20 focus:border-cyan-500 focus:ring-cyan-500/30 focus:shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent className="border-cyan-500/20 bg-popover/95 backdrop-blur-sm">
                    <SelectItem value="us">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-cyan-500" />
                        United States
                      </div>
                    </SelectItem>
                    <SelectItem value="eu">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-emerald-500" />
                        Europe
                      </div>
                    </SelectItem>
                    <SelectItem value="asia">
                      <div className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-purple-500" />
                        Asia Pacific
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status Select */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Status Filter</label>
                <Select defaultValue="all">
                  <SelectTrigger className="w-full bg-muted/30 border-primary/20 focus:border-primary focus:ring-primary/30 focus:shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-primary/20 bg-popover/95 backdrop-blur-sm">
                    <SelectItem value="all">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                        All Status
                      </div>
                    </SelectItem>
                    <SelectItem value="active">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                        Active
                      </div>
                    </SelectItem>
                    <SelectItem value="pending">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
                        Pending
                      </div>
                    </SelectItem>
                    <SelectItem value="inactive">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                        Inactive
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Grouped Select */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Grouped Options</label>
                <Select>
                  <SelectTrigger className="w-full bg-muted/30 border-purple-500/20 focus:border-purple-500 focus:ring-purple-500/30 focus:shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent className="border-purple-500/20 bg-popover/95 backdrop-blur-sm">
                    <SelectGroup>
                      <SelectLabel className="text-muted-foreground">Active Projects</SelectLabel>
                      <SelectItem value="proj1">Project Alpha</SelectItem>
                      <SelectItem value="proj2">Project Beta</SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                      <SelectLabel className="text-muted-foreground">Archived</SelectLabel>
                      <SelectItem value="proj3">Project Legacy</SelectItem>
                      <SelectItem value="proj4">Project Old</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              {/* Size Select */}
              <div className="space-y-3">
                <label className="text-sm font-medium">Size Variant</label>
                <Select>
                  <SelectTrigger size="sm" className="w-full bg-muted/30 border-primary/20 focus:border-primary">
                    <SelectValue placeholder="Small size" />
                  </SelectTrigger>
                  <SelectContent className="border-primary/20 bg-popover/95 backdrop-blur-sm">
                    <SelectItem value="xs">Extra Small</SelectItem>
                    <SelectItem value="sm">Small</SelectItem>
                    <SelectItem value="md">Medium</SelectItem>
                    <SelectItem value="lg">Large</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* AI Model Select */}
              <div className="space-y-3">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-500" />
                  AI Model
                </label>
                <Select defaultValue="gpt4">
                  <SelectTrigger className="w-full bg-gradient-to-r from-amber-500/5 to-orange-500/5 border-amber-500/30 focus:border-amber-500 focus:ring-amber-500/30 focus:shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-amber-500/20 bg-popover/95 backdrop-blur-sm">
                    <SelectItem value="gpt4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                        GPT-4 Turbo
                      </div>
                    </SelectItem>
                    <SelectItem value="gpt35">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                        GPT-3.5
                      </div>
                    </SelectItem>
                    <SelectItem value="claude">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                        Claude 3
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Selection Controls */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Selection Controls</CardTitle>
            <CardDescription>
              Controles com estados neon
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Checkboxes</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <Checkbox id="check1" className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    <label htmlFor="check1" className="text-sm cursor-pointer">Unchecked option</label>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <Checkbox id="check2" defaultChecked className="border-primary/30 data-[state=checked]:bg-primary data-[state=checked]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    <label htmlFor="check2" className="text-sm cursor-pointer">Checked option</label>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-sm font-medium">Switches</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <Switch id="switch1" className="data-[state=checked]:bg-primary data-[state=checked]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    <label htmlFor="switch1" className="text-sm cursor-pointer">Toggle feature</label>
                  </div>
                  <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <Switch id="switch2" defaultChecked className="data-[state=checked]:bg-primary data-[state=checked]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    <label htmlFor="switch2" className="text-sm cursor-pointer">Enabled feature</label>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Progress & Badges */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Progress & Status Badges</CardTitle>
            <CardDescription>
              Indicadores com efeito neon
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-sm font-medium">Progress Bars</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Processing</span>
                    <span className="text-primary">25%</span>
                  </div>
                  <Progress value={25} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-cyan-500 [&>div]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Completed</span>
                    <span className="text-emerald-500">75%</span>
                  </div>
                  <Progress value={75} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-emerald-500 [&>div]:to-primary [&>div]:shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Warning</span>
                    <span className="text-amber-500">60%</span>
                  </div>
                  <Progress value={60} className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-amber-500 [&>div]:to-orange-500 [&>div]:shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium">Status Badges</h4>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                  Active
                </Badge>
                <Badge className="bg-cyan-500/10 text-cyan-500 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mr-1.5 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                  Processing
                </Badge>
                <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
                  Pending
                </Badge>
                <Badge className="bg-red-500/10 text-red-500 border border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                  Error
                </Badge>
                <Badge className="bg-purple-500/10 text-purple-500 border border-purple-500/30 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mr-1.5 shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                  AI
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* KPI Widgets */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon KPI Widgets</CardTitle>
            <CardDescription>
              Cards de métricas com visual sci-fi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Revenue', value: '$24,780', change: '+12.5%', color: 'emerald' },
                { label: 'Users', value: '1,234', change: '+5.2%', color: 'cyan' },
                { label: 'Tasks', value: '89', change: '-2.1%', color: 'amber' },
                { label: 'Projects', value: '24', change: '+3', color: 'purple' },
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className={`p-4 rounded-lg border relative overflow-hidden bg-gradient-to-br from-${metric.color}-500/5 to-transparent border-${metric.color}-500/20`}
                  style={{
                    boxShadow: `0 0 20px rgba(${metric.color === 'emerald' ? '16, 185, 129' : metric.color === 'cyan' ? '6, 182, 212' : metric.color === 'amber' ? '245, 158, 11' : '139, 92, 246'}, 0.1)`
                  }}
                >
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-transparent to-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <div className="relative">
                    <span className="text-sm text-muted-foreground">{metric.label}</span>
                    <div className="text-2xl font-bold mt-1">{metric.value}</div>
                    <Badge 
                      variant="outline" 
                      className={`mt-2 border-${metric.color}-500/30 text-${metric.color}-500`}
                    >
                      {metric.change}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* AI Chat Interface */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>AI Chat Interface</CardTitle>
            <CardDescription>
              Interface de chat com visual sci-fi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border border-primary/10 rounded-xl overflow-hidden bg-gradient-to-b from-muted/20 to-transparent">
              {/* Header */}
              <div className="p-3 border-b border-primary/10 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <MessageSquare className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium">AI Assistant</p>
                  <p className="text-xs text-muted-foreground">Always ready to help</p>
                </div>
                <motion.div 
                  className="ml-auto w-2 h-2 rounded-full bg-emerald-500"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ boxShadow: '0 0 10px rgba(16, 185, 129, 0.8)' }}
                />
              </div>

              {/* Messages */}
              <div className="p-4 space-y-4 min-h-[150px]">
                {/* User Message */}
                <div className="flex justify-end">
                  <div className="max-w-[70%] bg-primary text-primary-foreground rounded-2xl rounded-br-md px-4 py-2 text-sm shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    How can I analyze my sales data?
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.3)]">
                    <MessageSquare className="w-3 h-3 text-white" />
                  </div>
                  <div className="max-w-[70%] bg-muted/50 backdrop-blur-sm rounded-2xl rounded-bl-md px-4 py-2 text-sm border border-primary/10">
                    I can help you analyze your sales data. You can view trends, compare periods, or generate custom reports.
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-3 border-t border-primary/10">
                <div className="relative">
                  <Input 
                    placeholder="Type your message..." 
                    className="pr-12 bg-muted/30 border-primary/20 focus:border-primary focus:shadow-[0_0_15px_rgba(16,185,129,0.2)]"
                  />
                  <Button 
                    size="icon" 
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-primary shadow-[0_0_10px_rgba(16,185,129,0.4)]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tables */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Neon Data Tables
                </CardTitle>
                <CardDescription>
                  Tabelas com visual sci-fi e elementos interativos
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="border-primary/20 hover:border-primary/40">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" size="sm" className="border-primary/20 hover:border-primary/40">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Users Table */}
            <div className="rounded-lg border border-primary/10 overflow-hidden bg-gradient-to-b from-muted/10 to-transparent">
              <Table>
                <TableHeader>
                  <TableRow className="border-primary/10 hover:bg-muted/20">
                    <TableHead className="w-12">
                      <Checkbox className="border-primary/30" />
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      <div className="flex items-center gap-1 cursor-pointer hover:text-foreground">
                        User <ArrowUpDown className="w-3 h-3" />
                      </div>
                    </TableHead>
                    <TableHead className="text-muted-foreground">Role</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Last Active</TableHead>
                    <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { name: 'Alex Chen', email: 'alex@nexus.io', role: 'Admin', status: 'active', time: '2 min ago', initials: 'AC' },
                    { name: 'Sarah Miller', email: 'sarah@nexus.io', role: 'Developer', status: 'active', time: '15 min ago', initials: 'SM' },
                    { name: 'James Wilson', email: 'james@nexus.io', role: 'Designer', status: 'away', time: '1 hour ago', initials: 'JW' },
                    { name: 'Emma Davis', email: 'emma@nexus.io', role: 'Developer', status: 'offline', time: '3 hours ago', initials: 'ED' },
                  ].map((user, i) => (
                    <TableRow key={i} className="border-primary/10 hover:bg-primary/5 transition-colors">
                      <TableCell>
                        <Checkbox className="border-primary/30" />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 border border-primary/20">
                            <AvatarFallback className="bg-gradient-to-br from-primary/20 to-cyan-500/20 text-xs">
                              {user.initials}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-xs text-muted-foreground">{user.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="border-primary/20 text-muted-foreground">
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            user.status === 'active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]' :
                            user.status === 'away' ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)]' :
                            'bg-muted-foreground/50'
                          }`} />
                          <span className="text-sm capitalize">{user.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{user.time}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-primary/10">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="border-primary/20">
                            <DropdownMenuItem className="cursor-pointer">
                              <Edit className="w-4 h-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500">
                              <Trash2 className="w-4 h-4 mr-2" /> Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Transactions Table */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Transaction Table
            </CardTitle>
            <CardDescription>
              Tabela de transações com indicadores visuais
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-primary/10 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-primary/10 hover:bg-muted/20">
                    <TableHead className="text-muted-foreground">Transaction ID</TableHead>
                    <TableHead className="text-muted-foreground">Type</TableHead>
                    <TableHead className="text-muted-foreground">Amount</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-muted-foreground">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 'TXN-001', type: 'Deposit', amount: '+$2,450.00', status: 'completed', date: '2024-01-15' },
                    { id: 'TXN-002', type: 'Withdrawal', amount: '-$850.00', status: 'pending', date: '2024-01-14' },
                    { id: 'TXN-003', type: 'Transfer', amount: '$1,200.00', status: 'completed', date: '2024-01-14' },
                    { id: 'TXN-004', type: 'Deposit', amount: '+$5,000.00', status: 'failed', date: '2024-01-13' },
                  ].map((tx, i) => (
                    <TableRow key={i} className="border-primary/10 hover:bg-primary/5 transition-colors">
                      <TableCell className="font-mono text-sm text-primary">{tx.id}</TableCell>
                      <TableCell>
                        <Badge 
                          variant="outline" 
                          className={`
                            ${tx.type === 'Deposit' ? 'border-emerald-500/30 text-emerald-500' : 
                              tx.type === 'Withdrawal' ? 'border-red-500/30 text-red-500' : 
                              'border-cyan-500/30 text-cyan-500'}
                          `}
                        >
                          {tx.type}
                        </Badge>
                      </TableCell>
                      <TableCell className={`font-medium ${
                        tx.amount.startsWith('+') ? 'text-emerald-500' : 
                        tx.amount.startsWith('-') ? 'text-red-500' : 
                        'text-foreground'
                      }`}>
                        {tx.amount}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {tx.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
                          {tx.status === 'pending' && <Clock className="w-4 h-4 text-amber-500" />}
                          {tx.status === 'failed' && <XCircle className="w-4 h-4 text-red-500" />}
                          <span className={`text-sm capitalize ${
                            tx.status === 'completed' ? 'text-emerald-500' : 
                            tx.status === 'pending' ? 'text-amber-500' : 
                            'text-red-500'
                          }`}>
                            {tx.status}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">{tx.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* System Logs Table */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              System Logs
            </CardTitle>
            <CardDescription>
              Tabela de logs com timestamps e níveis de severidade
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-primary/10 overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-primary/10 hover:bg-muted/20">
                    <TableHead className="text-muted-foreground w-28">Level</TableHead>
                    <TableHead className="text-muted-foreground">Message</TableHead>
                    <TableHead className="text-muted-foreground w-40">Source</TableHead>
                    <TableHead className="text-muted-foreground w-44">Timestamp</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { level: 'info', message: 'User authentication successful', source: 'auth-service', time: '2024-01-15 14:32:15' },
                    { level: 'warning', message: 'High memory usage detected (85%)', source: 'monitor-agent', time: '2024-01-15 14:30:00' },
                    { level: 'error', message: 'Database connection timeout', source: 'db-connector', time: '2024-01-15 14:28:45' },
                    { level: 'info', message: 'Backup completed successfully', source: 'backup-service', time: '2024-01-15 14:00:00' },
                    { level: 'debug', message: 'Cache invalidated for user sessions', source: 'cache-manager', time: '2024-01-15 13:55:30' },
                  ].map((log, i) => (
                    <TableRow key={i} className="border-primary/10 hover:bg-primary/5 transition-colors">
                      <TableCell>
                        <div className={`flex items-center gap-2 text-xs font-medium px-2 py-1 rounded-full w-fit ${
                          log.level === 'info' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' :
                          log.level === 'warning' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                          log.level === 'error' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                          'bg-muted/50 text-muted-foreground border border-muted-foreground/20'
                        }`}>
                          {log.level === 'info' && <CheckCircle2 className="w-3 h-3" />}
                          {log.level === 'warning' && <AlertCircle className="w-3 h-3" />}
                          {log.level === 'error' && <XCircle className="w-3 h-3" />}
                          {log.level === 'debug' && <div className="w-3 h-3 rounded-full bg-current opacity-50" />}
                          {log.level.toUpperCase()}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{log.message}</TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted/50 px-2 py-1 rounded border border-primary/10">
                          {log.source}
                        </code>
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs font-mono">{log.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Loading States */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Loading States</CardTitle>
            <CardDescription>
              Indicadores de carregamento com visual sci-fi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-4 gap-6">
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-primary/10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary mx-auto shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                />
                <p className="text-sm text-muted-foreground mt-3">Spinner</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-primary/10">
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-8 h-8 rounded-full bg-primary mx-auto shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                />
                <p className="text-sm text-muted-foreground mt-3">Pulse</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-primary/10">
                <div className="flex justify-center gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                      className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-3">Dots</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/30 border border-primary/10">
                <Loader2 className="w-8 h-8 mx-auto text-primary animate-spin" />
                <p className="text-sm text-muted-foreground mt-3">Icon</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
