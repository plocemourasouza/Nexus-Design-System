'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Bot, Cpu, Zap, Settings, Shield, Clock, 
  Edit, Trash2, Power, MessageSquare, Code,
  Image, FileText, Database, Globe, Terminal,
  TrendingUp, CheckCircle2, AlertCircle, Star,
  Send, Sparkles, Activity, Timer
} from 'lucide-react'

// Agent Data
const agentData = {
  name: 'Nexus Assistant',
  type: 'Conversational AI',
  status: 'active',
  model: 'GPT-4 Turbo',
  version: '2.4.1',
  avatar: 'NA',
  description: 'Advanced conversational AI agent specialized in customer support and technical assistance. Capable of understanding complex queries, providing detailed explanations, and executing multi-step tasks with high accuracy.',
  createdAt: '2024-01-15',
  lastActive: '2 minutes ago',
  totalConversations: 12847,
}

const capabilities = [
  { name: 'Text Generation', enabled: true, icon: MessageSquare },
  { name: 'Code Assistance', enabled: true, icon: Code },
  { name: 'Image Analysis', enabled: true, icon: Image },
  { name: 'Document Processing', enabled: false, icon: FileText },
  { name: 'Web Browsing', enabled: true, icon: Globe },
  { name: 'Function Calling', enabled: true, icon: Terminal },
]

const tools = [
  { name: 'Web Search', description: 'Search the web for real-time information', status: 'active' },
  { name: 'Code Interpreter', description: 'Execute and analyze code snippets', status: 'active' },
  { name: 'Knowledge Base', description: 'Access company documentation', status: 'active' },
  { name: 'Email Integration', description: 'Send and manage emails', status: 'inactive' },
  { name: 'Calendar API', description: 'Schedule and manage events', status: 'active' },
  { name: 'Database Query', description: 'Query internal databases', status: 'inactive' },
]

const performanceMetrics = [
  { label: 'Conversations Handled', value: '12,847', icon: MessageSquare, color: '#10b981', change: '+15%' },
  { label: 'Success Rate', value: '97.2%', icon: CheckCircle2, color: '#06b6d4', change: '+2.3%' },
  { label: 'Avg Response Time', value: '1.2s', icon: Timer, color: '#a855f7', change: '-0.3s' },
  { label: 'User Satisfaction', value: '4.8/5', icon: Star, color: '#f97316', change: '+0.2' },
]

const recentConversations = [
  { id: '1', user: 'john.doe@company.com', topic: 'Product pricing inquiry', status: 'resolved', time: '2 min ago', messages: 8 },
  { id: '2', user: 'sarah.smith@company.com', topic: 'Technical troubleshooting', status: 'resolved', time: '15 min ago', messages: 12 },
  { id: '3', user: 'mike.johnson@company.com', topic: 'Account settings help', status: 'pending', time: '32 min ago', messages: 5 },
  { id: '4', user: 'emma.wilson@company.com', topic: 'API integration support', status: 'resolved', time: '1 hour ago', messages: 15 },
  { id: '5', user: 'david.brown@company.com', topic: 'Billing question', status: 'escalated', time: '2 hours ago', messages: 7 },
]

const configSettings = [
  { label: 'Temperature', value: '0.7', description: 'Controls response creativity' },
  { label: 'Max Tokens', value: '4096', description: 'Maximum response length' },
  { label: 'Context Window', value: '128K', description: 'Conversation memory size' },
  { label: 'Response Format', value: 'JSON', description: 'Output structure type' },
]

const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
}

const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 20 }
  }
}

export default function AgentDetailPage() {
  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          <Badge className="bg-primary/10 text-primary border-primary/20">AI Agent</Badge>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20 hover:border-primary/40">
            <Send className="w-4 h-4 mr-2" />
            Test Agent
          </Button>
          <Button variant="outline" className="border-amber-500/30 text-amber-500 hover:bg-amber-500/10">
            <Power className="w-4 h-4 mr-2" />
            Deactivate
          </Button>
          <Button variant="outline" className="border-red-500/30 text-red-500 hover:bg-red-500/10">
            <Trash2 className="w-4 h-4 mr-2" />
            Delete
          </Button>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Edit Agent
          </Button>
        </div>
      </motion.div>

      {/* Agent Header Card */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10 overflow-hidden">
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-primary/20 via-cyan-500/20 to-purple-500/20 relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
            {/* Animated circuit lines */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-pulse" />
            </div>
          </div>
          
          <CardContent className="pt-0 relative">
            <div className="flex flex-col md:flex-row gap-6 -mt-12">
              {/* Avatar */}
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
                  <AvatarImage src="" />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-cyan-500 text-white">
                    {agentData.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 border-background shadow-[0_0_10px_rgba(16,185,129,0.6)] ${agentData.status === 'active' ? 'bg-emerald-500' : 'bg-gray-500'}`} />
              </div>
              
              {/* Info */}
              <div className="flex-1 pt-4 md:pt-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-bold text-foreground">{agentData.name}</h2>
                      <Badge className={`${
                        agentData.status === 'active' 
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' 
                          : 'bg-gray-500/10 text-gray-500 border-gray-500/30'
                      }`}>
                        {agentData.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                      <Badge variant="outline" className="border-cyan-500/30 text-cyan-500">
                        {agentData.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-1">Version {agentData.version}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-primary" />
                        {agentData.model}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-primary" />
                        Created {agentData.createdAt}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Activity className="w-4 h-4 text-primary" />
                        Last active {agentData.lastActive}
                      </span>
                    </div>
                  </div>
                  
                  {/* Quick Stats */}
                  <div className="flex gap-4">
                    <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <p className="text-2xl font-bold text-primary">{agentData.totalConversations.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">Conversations</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bio */}
            <p className="text-muted-foreground mt-6 max-w-3xl">
              {agentData.description}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Performance Metrics */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics.map((metric) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.label}
              whileHover={{ scale: 1.02, y: -4 }}
              className="p-5 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${metric.color}15`,
                    boxShadow: `0 0 20px ${metric.color}30`
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: metric.color }} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <p className="text-xs text-muted-foreground">{metric.label}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-emerald-500" />
                <span className="text-xs text-emerald-500">{metric.change}</span>
                <span className="text-xs text-muted-foreground ml-1">vs last month</span>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Model Info */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  Model Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm text-muted-foreground">Model</span>
                  <Badge className="bg-primary/10 text-primary border-primary/20">{agentData.model}</Badge>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm text-muted-foreground">Version</span>
                  <span className="text-sm font-medium">{agentData.version}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm text-muted-foreground">Provider</span>
                  <span className="text-sm font-medium">OpenAI</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Capabilities */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {capabilities.map((capability) => {
                  const Icon = capability.icon
                  return (
                    <div 
                      key={capability.name}
                      className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                        capability.enabled 
                          ? 'bg-primary/5 border border-primary/10' 
                          : 'bg-muted/30 opacity-50'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        capability.enabled ? 'bg-primary/10' : 'bg-muted'
                      }`}>
                        <Icon className={`w-4 h-4 ${capability.enabled ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <span className={`text-sm ${capability.enabled ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {capability.name}
                      </span>
                      {capability.enabled && (
                        <CheckCircle2 className="w-4 h-4 text-primary ml-auto" />
                      )}
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </motion.div>

          {/* Configuration Preview */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-5 h-5 text-primary" />
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {configSettings.map((config) => (
                  <div key={config.label} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">{config.label}</p>
                      <p className="text-xs text-muted-foreground">{config.description}</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary">
                      {config.value}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tools Available */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" />
                  Available Tools
                </CardTitle>
                <CardDescription>External integrations and capabilities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {tools.map((tool) => (
                    <div 
                      key={tool.name}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${
                        tool.status === 'active' 
                          ? 'border-primary/20 bg-primary/5 hover:bg-primary/10' 
                          : 'border-border/50 bg-muted/20 opacity-60'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        tool.status === 'active' 
                          ? 'bg-primary/10' 
                          : 'bg-muted'
                      }`}>
                        <Database className={`w-5 h-5 ${tool.status === 'active' ? 'text-primary' : 'text-muted-foreground'}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{tool.name}</p>
                        <p className="text-xs text-muted-foreground">{tool.description}</p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={tool.status === 'active' 
                          ? 'border-emerald-500/30 text-emerald-500' 
                          : 'border-gray-500/30 text-gray-500'
                        }
                      >
                        {tool.status === 'active' ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Conversations */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Recent Conversations
                </CardTitle>
                <CardDescription>Latest interactions handled by this agent</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {recentConversations.map((conversation) => (
                    <div 
                      key={conversation.id}
                      className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/20 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{conversation.topic}</p>
                          <p className="text-sm text-muted-foreground">{conversation.user}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">{conversation.messages} messages</p>
                          <p className="text-xs text-muted-foreground">{conversation.time}</p>
                        </div>
                        <Badge 
                          variant="outline" 
                          className={
                            conversation.status === 'resolved' 
                              ? 'border-emerald-500/30 text-emerald-500' 
                              : conversation.status === 'pending'
                                ? 'border-amber-500/30 text-amber-500'
                                : 'border-red-500/30 text-red-500'
                          }
                        >
                          {conversation.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
