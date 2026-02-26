'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  TrendingUp, TrendingDown, Users, FolderKanban, CheckCircle2, Clock, 
  AlertTriangle, DollarSign, Calendar, ArrowRight, Plus, MoreHorizontal,
  Briefcase, Target, Zap, Activity
} from 'lucide-react'
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

// KPI Data
const kpiData = [
  { 
    label: 'Projetos Ativos', 
    value: '24', 
    change: '+3', 
    trend: 'up',
    icon: FolderKanban,
    color: '#10b981'
  },
  { 
    label: 'Tasks Concluídas', 
    value: '156', 
    change: '+12%', 
    trend: 'up',
    icon: CheckCircle2,
    color: '#06b6d4'
  },
  { 
    label: 'Equipe Ativa', 
    value: '18', 
    change: '+2', 
    trend: 'up',
    icon: Users,
    color: '#a855f7'
  },
  { 
    label: 'Orçamento Total', 
    value: '$284K', 
    change: '+8.5%', 
    trend: 'up',
    icon: DollarSign,
    color: '#f97316'
  },
]

// Project Progress Chart
const projectProgressData = [
  { name: 'Jan', completed: 45, pending: 20, overdue: 5 },
  { name: 'Feb', completed: 52, pending: 18, overdue: 8 },
  { name: 'Mar', completed: 61, pending: 15, overdue: 4 },
  { name: 'Apr', completed: 48, pending: 25, overdue: 12 },
  { name: 'May', completed: 72, pending: 12, overdue: 6 },
  { name: 'Jun', completed: 85, pending: 10, overdue: 3 },
]

// Budget Distribution
const budgetData = [
  { name: 'Development', value: 45, fill: '#10b981' },
  { name: 'Design', value: 25, fill: '#06b6d4' },
  { name: 'Marketing', value: 18, fill: '#a855f7' },
  { name: 'Operations', value: 12, fill: '#f97316' },
]

// Team Performance
const teamPerformance = [
  { name: 'Development', value: 92 },
  { name: 'Design', value: 88 },
  { name: 'QA', value: 95 },
  { name: 'DevOps', value: 85 },
]

// Active Projects
const activeProjects = [
  { 
    id: 1, 
    name: 'E-commerce Platform Redesign', 
    progress: 75, 
    status: 'on-track',
    deadline: '2024-02-15',
    team: ['AC', 'SM', 'JW'],
    budget: '$45,000',
    tasks: { completed: 34, total: 45 }
  },
  { 
    id: 2, 
    name: 'Mobile App v2.0', 
    progress: 45, 
    status: 'at-risk',
    deadline: '2024-02-28',
    team: ['ED', 'RK', 'LM', 'PB'],
    budget: '$68,000',
    tasks: { completed: 18, total: 40 }
  },
  { 
    id: 3, 
    name: 'API Integration Hub', 
    progress: 90, 
    status: 'on-track',
    deadline: '2024-01-30',
    team: ['MJ', 'SW'],
    budget: '$32,000',
    tasks: { completed: 27, total: 30 }
  },
  { 
    id: 4, 
    name: 'Analytics Dashboard', 
    progress: 30, 
    status: 'delayed',
    deadline: '2024-03-10',
    team: ['KR', 'AT', 'DP'],
    budget: '$28,000',
    tasks: { completed: 9, total: 30 }
  },
]

// Recent Activities
const recentActivities = [
  { id: 1, user: 'Alex Chen', action: 'completed task', target: 'User Authentication Module', time: '5 min ago', type: 'success' },
  { id: 2, user: 'Sarah Miller', action: 'commented on', target: 'API Documentation', time: '12 min ago', type: 'info' },
  { id: 3, user: 'James Wilson', action: 'created project', target: 'Mobile App v2.0', time: '1 hour ago', type: 'create' },
  { id: 4, user: 'Emma Davis', action: 'marked as blocked', target: 'Payment Gateway Integration', time: '2 hours ago', type: 'warning' },
  { id: 5, user: 'Michael Brown', action: 'assigned', target: 'Database Migration', time: '3 hours ago', type: 'info' },
  { id: 6, user: 'Lisa Anderson', action: 'completed milestone', target: 'Sprint 5 Goals', time: '4 hours ago', type: 'success' },
]

// Upcoming Deadlines
const upcomingDeadlines = [
  { project: 'API Integration Hub', task: 'Final Testing', date: 'Jan 28', priority: 'high' },
  { project: 'E-commerce Redesign', task: 'UI Review', date: 'Jan 30', priority: 'medium' },
  { project: 'Mobile App v2.0', task: 'Beta Release', date: 'Feb 5', priority: 'high' },
  { project: 'Analytics Dashboard', task: 'MVP Delivery', date: 'Feb 10', priority: 'medium' },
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

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
    'on-track': { bg: 'bg-emerald-500/10', text: 'text-emerald-500', icon: <CheckCircle2 className="w-3 h-3" /> },
    'at-risk': { bg: 'bg-amber-500/10', text: 'text-amber-500', icon: <AlertTriangle className="w-3 h-3" /> },
    'delayed': { bg: 'bg-red-500/10', text: 'text-red-500', icon: <Clock className="w-3 h-3" /> },
  }
  const style = styles[status] || styles['on-track']
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
      {style.icon}
      <span className="capitalize">{status.replace('-', ' ')}</span>
    </span>
  )
}

const ActivityIcon = ({ type }: { type: string }) => {
  const icons: Record<string, { icon: React.ReactNode; color: string }> = {
    success: { icon: <CheckCircle2 className="w-4 h-4" />, color: 'text-emerald-500' },
    info: { icon: <Activity className="w-4 h-4" />, color: 'text-blue-500' },
    warning: { icon: <AlertTriangle className="w-4 h-4" />, color: 'text-amber-500' },
    create: { icon: <Plus className="w-4 h-4" />, color: 'text-purple-500' },
  }
  const style = icons[type] || icons['info']
  return <span className={style.color}>{style.icon}</span>
}

export default function DashboardPage() {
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
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Visão geral dos projetos e atividades da equipe</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20 hover:border-primary/40">
            <Calendar className="w-4 h-4 mr-2" />
            Este Mês
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novo Projeto
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon
          return (
            <motion.div
              key={kpi.label}
              whileHover={{ scale: 1.02, y: -4 }}
              className="p-5 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm relative overflow-hidden group"
            >
              <div 
                className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ background: `linear-gradient(135deg, ${kpi.color}, transparent)` }}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                  <div 
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ 
                      backgroundColor: `${kpi.color}15`,
                      boxShadow: `0 0 20px ${kpi.color}30`
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: kpi.color }} />
                  </div>
                  <div className={`flex items-center gap-1 text-sm font-medium ${kpi.trend === 'up' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {kpi.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {kpi.change}
                  </div>
                </div>
                <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{kpi.label}</p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Progress Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Progresso de Tasks
              </CardTitle>
              <CardDescription>Tarefas concluídas, pendentes e atrasadas por mês</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={projectProgressData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="4 4" stroke="hsl(var(--border))" opacity={0.4} />
                    <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg p-3 shadow-xl">
                              <p className="font-medium text-foreground mb-2">{label}</p>
                              {payload.map((entry, index) => (
                                <div key={index} className="flex items-center gap-2 text-sm">
                                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                                  <span className="text-muted-foreground capitalize">{entry.name}:</span>
                                  <span className="font-medium text-foreground">{entry.value}</span>
                                </div>
                              ))}
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} name="Concluídas" />
                    <Bar dataKey="pending" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Pendentes" />
                    <Bar dataKey="overdue" fill="#ef4444" radius={[4, 4, 0, 0]} name="Atrasadas" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Budget Distribution */}
        <motion.div variants={itemVariants}>
          <Card className="border-primary/10 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Distribuição Orçamento
              </CardTitle>
              <CardDescription>Por departamento</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={budgetData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {budgetData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} stroke="transparent" />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {budgetData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: item.fill }} />
                    <span className="text-xs text-muted-foreground">{item.name}</span>
                    <span className="text-xs font-medium ml-auto">{item.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Active Projects & Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Projects */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card className="border-primary/10">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Projetos Ativos
                </CardTitle>
                <CardDescription>Acompanhe o progresso dos projetos em andamento</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                Ver todos <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeProjects.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ scale: 1.01 }}
                  className="p-4 rounded-xl border border-border/50 bg-muted/20 hover:bg-muted/30 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{project.name}</h4>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {project.deadline}
                        </span>
                        <span>{project.budget}</span>
                      </div>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="text-muted-foreground">Progresso</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress 
                        value={project.progress} 
                        className="h-2 [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-cyan-500"
                      />
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {project.team.slice(0, 3).map((member, i) => (
                          <Avatar key={i} className="w-7 h-7 border-2 border-background">
                            <AvatarFallback className="text-xs bg-primary/20">{member}</AvatarFallback>
                          </Avatar>
                        ))}
                        {project.team.length > 3 && (
                          <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs border-2 border-background">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {project.tasks.completed}/{project.tasks.total} tasks
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div variants={itemVariants}>
          <Card className="border-primary/10 h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Atividades Recentes
              </CardTitle>
              <CardDescription>Últimas ações da equipe</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                    <ActivityIcon type={activity.type} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium text-foreground">{activity.user}</span>
                        <span className="text-muted-foreground"> {activity.action} </span>
                        <span className="font-medium text-primary">{activity.target}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Performance */}
        <motion.div variants={itemVariants}>
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Performance da Equipe
              </CardTitle>
              <CardDescription>Índice de produtividade por área</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {teamPerformance.map((team) => (
                <div key={team.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground font-medium">{team.name}</span>
                    <span className="text-primary font-semibold">{team.value}%</span>
                  </div>
                  <Progress 
                    value={team.value} 
                    className="h-2"
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Upcoming Deadlines */}
        <motion.div variants={itemVariants}>
          <Card className="border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Próximos Prazos
              </CardTitle>
              <CardDescription>Entregas e marcos importantes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingDeadlines.map((deadline, i) => (
                  <div 
                    key={i}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/20 hover:bg-muted/30 transition-colors"
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      deadline.priority === 'high' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]' : 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{deadline.task}</p>
                      <p className="text-xs text-muted-foreground">{deadline.project}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {deadline.date}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
