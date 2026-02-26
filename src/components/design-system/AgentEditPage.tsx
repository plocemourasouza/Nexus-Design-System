'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Bot, Cpu, Zap, Settings, Shield, Clock, 
  Save, X, Plus, Trash2, Upload,
  MessageSquare, Code, Image, FileText, Database, Globe, Terminal,
  Sparkles, Send, Play, RefreshCw, Copy, Check, AlertCircle,
  Layers, BookOpen, Sliders
} from 'lucide-react'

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

const aiModels = [
  { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', provider: 'OpenAI', description: 'Most capable GPT-4 model' },
  { id: 'gpt-4', name: 'GPT-4', provider: 'OpenAI', description: 'Powerful reasoning model' },
  { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', provider: 'OpenAI', description: 'Fast and efficient' },
  { id: 'claude-3-opus', name: 'Claude 3 Opus', provider: 'Anthropic', description: 'Highest capability' },
  { id: 'claude-3-sonnet', name: 'Claude 3 Sonnet', provider: 'Anthropic', description: 'Balanced performance' },
  { id: 'claude-3-haiku', name: 'Claude 3 Haiku', provider: 'Anthropic', description: 'Fast responses' },
  { id: 'gemini-pro', name: 'Gemini Pro', provider: 'Google', description: 'Multimodal capabilities' },
]

const capabilities = [
  { id: 'text-generation', name: 'Text Generation', description: 'Generate human-like text responses', icon: MessageSquare },
  { id: 'code-assistance', name: 'Code Assistance', description: 'Help with code generation and debugging', icon: Code },
  { id: 'image-analysis', name: 'Image Analysis', description: 'Analyze and understand images', icon: Image },
  { id: 'document-processing', name: 'Document Processing', description: 'Extract and process document content', icon: FileText },
  { id: 'web-browsing', name: 'Web Browsing', description: 'Search and retrieve web information', icon: Globe },
  { id: 'function-calling', name: 'Function Calling', description: 'Execute structured function calls', icon: Terminal },
]

const knowledgeBases = [
  { id: 'kb-1', name: 'Product Documentation', documents: 247, lastUpdated: '2 hours ago' },
  { id: 'kb-2', name: 'Customer FAQs', documents: 156, lastUpdated: '1 day ago' },
  { id: 'kb-3', name: 'Technical Manuals', documents: 89, lastUpdated: '3 days ago' },
  { id: 'kb-4', name: 'Company Policies', documents: 45, lastUpdated: '1 week ago' },
]

const availableTools = [
  { id: 'web-search', name: 'Web Search', description: 'Search the web for real-time information' },
  { id: 'code-interpreter', name: 'Code Interpreter', description: 'Execute and analyze code snippets' },
  { id: 'email-sender', name: 'Email Integration', description: 'Send and manage emails' },
  { id: 'calendar', name: 'Calendar API', description: 'Schedule and manage events' },
  { id: 'database', name: 'Database Query', description: 'Query internal databases' },
  { id: 'api-connector', name: 'API Connector', description: 'Connect to external APIs' },
]

const sampleTestMessages = [
  { role: 'user', content: 'What are your business hours?' },
  { role: 'assistant', content: 'Our business hours are Monday through Friday, 9:00 AM to 6:00 PM EST. We\'re also available on Saturdays from 10:00 AM to 4:00 PM for urgent matters. How can I assist you today?' },
]

export default function AgentEditPage() {
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState([4096])
  const [topP, setTopP] = useState([0.9])
  const [selectedCapabilities, setSelectedCapabilities] = useState<string[]>(['text-generation', 'code-assistance'])
  const [selectedTools, setSelectedTools] = useState<string[]>(['web-search', 'code-interpreter'])
  const [selectedKnowledgeBases, setSelectedKnowledgeBases] = useState<string[]>(['kb-1', 'kb-2'])
  const [selectedModel, setSelectedModel] = useState('gpt-4-turbo')
  const [systemPrompt, setSystemPrompt] = useState(`You are a helpful AI assistant specialized in customer support. Your primary responsibilities are:

1. Answer customer questions accurately and concisely
2. Provide helpful suggestions and solutions
3. Escalate complex issues to human agents when necessary
4. Maintain a friendly and professional tone

Always prioritize customer satisfaction while following company guidelines.`)
  const [testInput, setTestInput] = useState('')
  const [testMessages, setTestMessages] = useState(sampleTestMessages)
  const [copied, setCopied] = useState(false)

  const toggleCapability = (id: string) => {
    setSelectedCapabilities(prev => 
      prev.includes(id) 
        ? prev.filter(c => c !== id) 
        : [...prev, id]
    )
  }

  const toggleTool = (id: string) => {
    setSelectedTools(prev => 
      prev.includes(id) 
        ? prev.filter(t => t !== id) 
        : [...prev, id]
    )
  }

  const toggleKnowledgeBase = (id: string) => {
    setSelectedKnowledgeBases(prev => 
      prev.includes(id) 
        ? prev.filter(k => k !== id) 
        : [...prev, id]
    )
  }

  const handleTest = () => {
    if (!testInput.trim()) return
    setTestMessages(prev => [
      ...prev,
      { role: 'user', content: testInput },
      { role: 'assistant', content: 'This is a simulated response. In a real environment, the AI would generate a contextual response based on the system prompt and conversation history.' }
    ])
    setTestInput('')
  }

  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Bot className="w-5 h-5 text-primary" />
            <Badge className="bg-primary/10 text-primary border-primary/20">New Agent</Badge>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Create AI Agent</h1>
          <p className="text-muted-foreground mt-1">Configure and deploy a new AI assistant</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20 hover:border-primary/40">
            <X className="w-4 h-4 mr-2" />
            Cancel
          </Button>
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Save Agent
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bot className="w-5 h-5 text-primary" />
                  Basic Information
                </CardTitle>
                <CardDescription>Configure your agent's identity and appearance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Upload */}
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-20 h-20 border-4 border-primary/20 shadow-xl">
                      <AvatarImage src="" />
                      <AvatarFallback className="text-xl bg-gradient-to-br from-primary to-cyan-500 text-white">
                        NA
                      </AvatarFallback>
                    </Avatar>
                    <Button 
                      size="icon" 
                      className="absolute bottom-0 right-0 rounded-full h-7 w-7 shadow-lg"
                    >
                      <Upload className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-sm font-medium text-foreground">Agent Avatar</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="border-primary/20">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Image
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-500/10">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Recommended: Square image, 512x512px, PNG or JPG
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Agent Name</label>
                    <Input 
                      placeholder="Enter agent name" 
                      defaultValue="Nexus Assistant"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Agent Type</label>
                    <Select defaultValue="conversational">
                      <SelectTrigger className="bg-muted/30 border-primary/20 focus:border-primary">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conversational">Conversational AI</SelectItem>
                        <SelectItem value="task-oriented">Task-Oriented</SelectItem>
                        <SelectItem value="analytical">Analytical</SelectItem>
                        <SelectItem value="creative">Creative</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <Textarea 
                    placeholder="Describe what this agent does..."
                    className="bg-muted/30 border-primary/20 focus:border-primary min-h-[80px]"
                    defaultValue="Advanced conversational AI agent specialized in customer support and technical assistance."
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Model Selection */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="w-5 h-5 text-primary" />
                  Model Selection
                </CardTitle>
                <CardDescription>Choose the AI model that powers your agent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {aiModels.map((model) => (
                    <div 
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedModel === model.id 
                          ? 'border-primary bg-primary/5 shadow-[0_0_20px_rgba(16,185,129,0.15)]' 
                          : 'border-border/50 hover:border-primary/30 bg-muted/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-foreground">{model.name}</p>
                        {selectedModel === model.id && (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-xs border-primary/20">{model.provider}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{model.description}</p>
                    </div>
                  ))}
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
                <CardDescription>Select what your agent can do</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {capabilities.map((capability) => {
                    const Icon = capability.icon
                    const isSelected = selectedCapabilities.includes(capability.id)
                    return (
                      <div 
                        key={capability.id}
                        onClick={() => toggleCapability(capability.id)}
                        className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${
                          isSelected 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border/50 hover:border-primary/30 bg-muted/20'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          isSelected ? 'bg-primary/10' : 'bg-muted'
                        }`}>
                          <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{capability.name}</p>
                          <p className="text-xs text-muted-foreground">{capability.description}</p>
                        </div>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                          isSelected 
                            ? 'bg-primary border-primary' 
                            : 'border-muted-foreground/30'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tools Configuration */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-primary" />
                  Tools Configuration
                </CardTitle>
                <CardDescription>Enable external tools for your agent</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {availableTools.map((tool) => {
                    const isSelected = selectedTools.includes(tool.id)
                    return (
                      <div 
                        key={tool.id}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                          isSelected 
                            ? 'border-primary/30 bg-primary/5' 
                            : 'border-border/50 bg-muted/20'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            isSelected ? 'bg-primary/10' : 'bg-muted'
                          }`}>
                            <Database className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{tool.name}</p>
                            <p className="text-xs text-muted-foreground">{tool.description}</p>
                          </div>
                        </div>
                        <Switch 
                          checked={isSelected}
                          onCheckedChange={() => toggleTool(tool.id)}
                        />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* System Prompt */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  System Prompt
                </CardTitle>
                <CardDescription>Define your agent's behavior and instructions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Textarea 
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    placeholder="Enter system prompt..."
                    className="bg-muted/30 border-primary/20 focus:border-primary min-h-[200px] font-mono text-sm"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-8 w-8"
                    onClick={() => {
                      navigator.clipboard.writeText(systemPrompt)
                      setCopied(true)
                      setTimeout(() => setCopied(false), 2000)
                    }}
                  >
                    {copied ? <Check className="w-4 h-4 text-primary" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="border-primary/20">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset to Default
                  </Button>
                  <Button variant="outline" size="sm" className="border-primary/20">
                    <Sparkles className="w-4 h-4 mr-2" />
                    AI Optimize
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Parameters */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-primary" />
                  Model Parameters
                </CardTitle>
                <CardDescription>Fine-tune the AI model behavior</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Temperature */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Temperature</p>
                      <p className="text-xs text-muted-foreground">Controls randomness. Lower = more focused, Higher = more creative</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary min-w-[60px] justify-center">
                      {temperature[0].toFixed(1)}
                    </Badge>
                  </div>
                  <Slider
                    value={temperature}
                    onValueChange={setTemperature}
                    min={0}
                    max={2}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Precise (0)</span>
                    <span>Balanced (1)</span>
                    <span>Creative (2)</span>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                {/* Max Tokens */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Max Tokens</p>
                      <p className="text-xs text-muted-foreground">Maximum length of generated responses</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary min-w-[60px] justify-center">
                      {maxTokens[0]}
                    </Badge>
                  </div>
                  <Slider
                    value={maxTokens}
                    onValueChange={setMaxTokens}
                    min={256}
                    max={8192}
                    step={256}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>256</span>
                    <span>4096</span>
                    <span>8192</span>
                  </div>
                </div>

                <Separator className="bg-border/50" />

                {/* Top P */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Top P</p>
                      <p className="text-xs text-muted-foreground">Nucleus sampling threshold</p>
                    </div>
                    <Badge variant="outline" className="border-primary/30 text-primary min-w-[60px] justify-center">
                      {topP[0].toFixed(1)}
                    </Badge>
                  </div>
                  <Slider
                    value={topP}
                    onValueChange={setTopP}
                    min={0}
                    max={1}
                    step={0.1}
                    className="w-full"
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Knowledge Base */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Knowledge Base
                </CardTitle>
                <CardDescription>Connect knowledge sources for your agent</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {knowledgeBases.map((kb) => {
                    const isSelected = selectedKnowledgeBases.includes(kb.id)
                    return (
                      <div 
                        key={kb.id}
                        onClick={() => toggleKnowledgeBase(kb.id)}
                        className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${
                          isSelected 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border/50 hover:border-primary/30 bg-muted/20'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            isSelected ? 'bg-primary/10' : 'bg-muted'
                          }`}>
                            <Layers className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{kb.name}</p>
                            <p className="text-xs text-muted-foreground">{kb.documents} documents • Updated {kb.lastUpdated}</p>
                          </div>
                        </div>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                          isSelected 
                            ? 'bg-primary border-primary' 
                            : 'border-muted-foreground/30'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                    )
                  })}
                </div>
                <Button variant="outline" className="w-full mt-4 border-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Knowledge Base
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Test Panel */}
        <div className="space-y-6">
          <motion.div variants={itemVariants} className="lg:sticky lg:top-6">
            <Card className="border-primary/10 overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-primary/5 via-transparent to-primary/5">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Play className="w-5 h-5 text-primary" />
                  Test Agent
                </CardTitle>
                <CardDescription>Preview agent responses in real-time</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                {/* Chat Messages */}
                <div className="h-80 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-muted/20">
                  {testMessages.map((message, index) => (
                    <div 
                      key={index}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-[85%] rounded-xl p-3 ${
                        message.role === 'user' 
                          ? 'bg-primary text-white rounded-br-sm' 
                          : 'bg-card border border-border/50 rounded-bl-sm'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Input */}
                <div className="p-4 border-t border-border/50 bg-card">
                  <div className="flex gap-2">
                    <Input 
                      value={testInput}
                      onChange={(e) => setTestInput(e.target.value)}
                      placeholder="Type a test message..."
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                      onKeyDown={(e) => e.key === 'Enter' && handleTest()}
                    />
                    <Button size="icon" onClick={handleTest}>
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <AlertCircle className="w-3 h-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">
                      Responses are simulated in preview mode
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="border-primary/10 mt-4">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <p className="text-lg font-bold text-primary">{selectedCapabilities.length}</p>
                    <p className="text-xs text-muted-foreground">Capabilities</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-cyan-500/5 border border-cyan-500/10">
                    <p className="text-lg font-bold text-cyan-500">{selectedTools.length}</p>
                    <p className="text-xs text-muted-foreground">Tools</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
