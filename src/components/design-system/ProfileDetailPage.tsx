'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { 
  Mail, Phone, MapPin, Calendar, Building, Briefcase, 
  Edit, Settings, Shield, Award, Star, Clock, 
  CheckCircle2, FolderKanban, Users, TrendingUp,
  Github, Linkedin, Globe, Twitter
} from 'lucide-react'

// Profile Data
const profileData = {
  name: 'Alexandra Chen',
  title: 'Senior Product Designer',
  department: 'Design & UX',
  location: 'San Francisco, CA',
  email: 'alexandra.chen@company.com',
  phone: '+1 (555) 123-4567',
  joinDate: 'March 2021',
  avatar: 'AC',
  bio: 'Passionate about creating intuitive and beautiful user experiences. With over 8 years of experience in product design, I specialize in design systems, user research, and interface design for complex enterprise applications.',
  status: 'available',
  manager: 'Michael Thompson',
  team: 'Product Design',
  directReports: 4,
}

const skills = [
  { name: 'UI/UX Design', level: 95 },
  { name: 'Design Systems', level: 90 },
  { name: 'User Research', level: 85 },
  { name: 'Prototyping', level: 88 },
  { name: 'Figma', level: 92 },
  { name: 'Motion Design', level: 78 },
]

const stats = [
  { label: 'Projetos Concluídos', value: '47', icon: FolderKanban, color: '#10b981' },
  { label: 'Tasks Entregues', value: '234', icon: CheckCircle2, color: '#06b6d4' },
  { label: 'Equipe', value: '8', icon: Users, color: '#a855f7' },
  { label: 'Avaliação', value: '4.9', icon: Star, color: '#f97316' },
]

const achievements = [
  { title: 'Design Excellence Award', date: 'Dec 2023', icon: Award },
  { title: 'Top Contributor Q3', date: 'Oct 2023', icon: Star },
  { title: 'Mentor of the Month', date: 'Jul 2023', icon: Users },
  { title: 'Innovation Leader', date: 'Apr 2023', icon: TrendingUp },
]

const recentProjects = [
  { name: 'E-commerce Redesign', role: 'Lead Designer', status: 'completed' },
  { name: 'Mobile App v2.0', role: 'UI Designer', status: 'in-progress' },
  { name: 'Design System 3.0', role: 'System Architect', status: 'completed' },
  { name: 'Analytics Dashboard', role: 'UX Designer', status: 'in-progress' },
]

const activityTimeline = [
  { action: 'Completed design review for', target: 'Mobile App v2.0', time: '2 hours ago' },
  { action: 'Created new component', target: 'Data Table Widget', time: '5 hours ago' },
  { action: 'Mentored', target: 'Junior Design Team', time: 'Yesterday' },
  { action: 'Submitted proposal for', target: 'Q1 Design Roadmap', time: '2 days ago' },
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

export default function ProfileDetailPage() {
  return (
    <motion.div 
      className="space-y-6"
      variants={containerVariants}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Perfil</h1>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20 hover:border-primary/40">
            <Settings className="w-4 h-4 mr-2" />
            Configurações
          </Button>
          <Button>
            <Edit className="w-4 h-4 mr-2" />
            Editar Perfil
          </Button>
        </div>
      </motion.div>

      {/* Profile Header Card */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10 overflow-hidden">
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-primary/20 via-cyan-500/20 to-purple-500/20 relative">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />
          </div>
          
          <CardContent className="pt-0 relative">
            <div className="flex flex-col md:flex-row gap-6 -mt-12">
              {/* Avatar */}
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-background shadow-xl">
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-cyan-500 text-white">
                    {profileData.avatar}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-background shadow-[0_0_10px_rgba(16,185,129,0.6)]" />
              </div>
              
              {/* Info */}
              <div className="flex-1 pt-4 md:pt-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-bold text-foreground">{profileData.name}</h2>
                      <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/30">
                        Disponível
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-1">{profileData.title}</p>
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Building className="w-4 h-4 text-primary" />
                        {profileData.department}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary" />
                        {profileData.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-primary" />
                        Joined {profileData.joinDate}
                      </span>
                    </div>
                  </div>
                  
                  {/* Social Links */}
                  <div className="flex gap-2">
                    {[Github, Linkedin, Globe, Twitter].map((Icon, i) => (
                      <Button key={i} variant="outline" size="icon" className="rounded-full border-primary/20 hover:border-primary/40 hover:bg-primary/10">
                        <Icon className="w-4 h-4" />
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bio */}
            <p className="text-muted-foreground mt-6 max-w-3xl">
              {profileData.bio}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02, y: -4 }}
              className="p-5 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ 
                    backgroundColor: `${stat.color}15`,
                    boxShadow: `0 0 20px ${stat.color}30`
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Informações de Contato</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm text-foreground">{profileData.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-cyan-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Telefone</p>
                    <p className="text-sm text-foreground">{profileData.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Gestor</p>
                    <p className="text-sm text-foreground">{profileData.manager}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skills */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Habilidades</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">{skill.name}</span>
                      <span className="text-primary font-medium">{skill.level}%</span>
                    </div>
                    <Progress value={skill.level} className="h-1.5" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Conquistas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement, i) => {
                  const Icon = achievement.icon
                  return (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                      <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-amber-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">{achievement.title}</p>
                        <p className="text-xs text-muted-foreground">{achievement.date}</p>
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column - 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Projects */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Projetos Recentes
                </CardTitle>
                <CardDescription>Projetos em que participou recentemente</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentProjects.map((project, i) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-4 rounded-xl border border-border/50 hover:bg-muted/20 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center">
                          <FolderKanban className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{project.name}</p>
                          <p className="text-sm text-muted-foreground">{project.role}</p>
                        </div>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={project.status === 'completed' 
                          ? 'border-emerald-500/30 text-emerald-500' 
                          : 'border-amber-500/30 text-amber-500'
                        }
                      >
                        {project.status === 'completed' ? 'Concluído' : 'Em progresso'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Activity Timeline */}
          <motion.div variants={itemVariants}>
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Atividade Recente
                </CardTitle>
                <CardDescription>Últimas ações e atualizações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <div className="absolute left-4 top-2 bottom-2 w-px bg-border/50" />
                  <div className="space-y-4">
                    {activityTimeline.map((activity, i) => (
                      <div key={i} className="flex gap-4 relative">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center z-10">
                          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-sm">
                            <span className="text-muted-foreground">{activity.action}</span>
                            <span className="font-medium text-foreground"> {activity.target}</span>
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                        </div>
                      </div>
                    ))}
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
