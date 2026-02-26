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
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, Mail, Phone, MapPin, Building, Briefcase, 
  Camera, Save, X, Plus, Trash2, Globe, Linkedin,
  Github, Twitter, Lock, Bell, Shield, Eye, EyeOff,
  Upload, FileText, Award, Link2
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

export default function ProfileEditPage() {
  const [showPassword, setShowPassword] = useState(false)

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
          <h1 className="text-3xl font-bold text-foreground">Editar Perfil</h1>
          <p className="text-muted-foreground mt-1">Atualize suas informações pessoais e profissionais</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20 hover:border-primary/40">
            <X className="w-4 h-4 mr-2" />
            Cancelar
          </Button>
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Salvar Alterações
          </Button>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="bg-muted/30 border border-border/50 p-1">
            <TabsTrigger value="personal" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <User className="w-4 h-4 mr-2" />
              Pessoal
            </TabsTrigger>
            <TabsTrigger value="professional" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Briefcase className="w-4 h-4 mr-2" />
              Profissional
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Lock className="w-4 h-4 mr-2" />
              Segurança
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
              <Bell className="w-4 h-4 mr-2" />
              Notificações
            </TabsTrigger>
          </TabsList>

          {/* Personal Tab */}
          <TabsContent value="personal" className="space-y-6">
            {/* Avatar Section */}
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Foto de Perfil</CardTitle>
                <CardDescription>Esta foto será exibida em seu perfil e nas comunicações</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <Avatar className="w-24 h-24 border-4 border-primary/20 shadow-xl">
                      <AvatarImage src="https://github.com/shadcn.png" />
                      <AvatarFallback className="text-2xl bg-gradient-to-br from-primary to-cyan-500 text-white">
                        AC
                      </AvatarFallback>
                    </Avatar>
                    <Button 
                      size="icon" 
                      className="absolute bottom-0 right-0 rounded-full h-8 w-8 shadow-lg"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="border-primary/20">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-500/10">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remover
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      JPG, PNG ou GIF. Máximo de 2MB.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Informações Pessoais</CardTitle>
                <CardDescription>Seus dados básicos de identificação</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nome</label>
                    <Input 
                      placeholder="Seu nome" 
                      defaultValue="Alexandra"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Sobrenome</label>
                    <Input 
                      placeholder="Seu sobrenome" 
                      defaultValue="Chen"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        type="email" 
                        placeholder="seu@email.com" 
                        defaultValue="alexandra.chen@company.com"
                        className="pl-9 bg-muted/30 border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Telefone</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="+1 (555) 000-0000" 
                        defaultValue="+1 (555) 123-4567"
                        className="pl-9 bg-muted/30 border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Data de Nascimento</label>
                    <Input 
                      type="date" 
                      defaultValue="1992-05-15"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Gênero</label>
                    <Select defaultValue="female">
                      <SelectTrigger className="bg-muted/30 border-primary/20 focus:border-primary">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Masculino</SelectItem>
                        <SelectItem value="female">Feminino</SelectItem>
                        <SelectItem value="other">Outro</SelectItem>
                        <SelectItem value="prefer-not">Prefiro não informar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Bio</label>
                  <textarea 
                    className="w-full min-h-[100px] rounded-lg border border-primary/20 bg-muted/30 p-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    placeholder="Conte um pouco sobre você..."
                    defaultValue="Passionate about creating intuitive and beautiful user experiences. With over 8 years of experience in product design."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Localização</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Cidade, Estado, País" 
                      defaultValue="San Francisco, CA, USA"
                      className="pl-9 bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Redes Sociais</CardTitle>
                <CardDescription>Conecte suas redes e portfólio</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Linkedin className="w-4 h-4 text-blue-500" />
                      LinkedIn
                    </label>
                    <Input 
                      placeholder="https://linkedin.com/in/seu-perfil" 
                      defaultValue="https://linkedin.com/in/alexandrachen"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Github className="w-4 h-4" />
                      GitHub
                    </label>
                    <Input 
                      placeholder="https://github.com/seu-usuario" 
                      defaultValue="https://github.com/alexandrachen"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Twitter className="w-4 h-4 text-cyan-500" />
                      Twitter
                    </label>
                    <Input 
                      placeholder="https://twitter.com/seu-usuario" 
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      Website
                    </label>
                    <Input 
                      placeholder="https://seusite.com" 
                      defaultValue="https://alexandrachen.design"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Professional Tab */}
          <TabsContent value="professional" className="space-y-6">
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Informações Profissionais</CardTitle>
                <CardDescription>Seus dados de trabalho e carreira</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Cargo</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Seu cargo" 
                        defaultValue="Senior Product Designer"
                        className="pl-9 bg-muted/30 border-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Departamento</label>
                    <Select defaultValue="design">
                      <SelectTrigger className="bg-muted/30 border-primary/20 focus:border-primary">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="design">Design & UX</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                        <SelectItem value="product">Product</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="hr">Human Resources</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Gestor</label>
                    <Select defaultValue="michael">
                      <SelectTrigger className="bg-muted/30 border-primary/20 focus:border-primary">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="michael">Michael Thompson</SelectItem>
                        <SelectItem value="sarah">Sarah Williams</SelectItem>
                        <SelectItem value="david">David Miller</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Data de Admissão</label>
                    <Input 
                      type="date" 
                      defaultValue="2021-03-15"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="border-primary/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Habilidades</CardTitle>
                  <CardDescription>Suas competências técnicas e soft skills</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {['UI/UX Design', 'Design Systems', 'Figma', 'User Research', 'Prototyping', 'Motion Design', 'Team Leadership', 'Agile'].map((skill) => (
                    <Badge 
                      key={skill} 
                      variant="outline" 
                      className="py-1.5 px-3 border-primary/30 text-foreground hover:bg-primary/10 cursor-pointer"
                    >
                      {skill}
                      <X className="w-3 h-3 ml-2 opacity-50 hover:opacity-100" />
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Certifications */}
            <Card className="border-primary/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Certificações</CardTitle>
                  <CardDescription>Seus certificados e conquistas</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="border-primary/20">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar
                </Button>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: 'Google UX Design Professional Certificate', issuer: 'Google', date: '2023' },
                  { name: 'Certified Scrum Product Owner', issuer: 'Scrum Alliance', date: '2022' },
                ].map((cert, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-muted/20">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Award className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{cert.name}</p>
                        <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600 hover:bg-red-500/10">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Alterar Senha</CardTitle>
                <CardDescription>Mantenha sua conta segura com uma senha forte</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Senha Atual</label>
                  <div className="relative">
                    <Input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="••••••••"
                      className="bg-muted/30 border-primary/20 focus:border-primary pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Nova Senha</label>
                    <Input 
                      type="password" 
                      placeholder="••••••••"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Confirmar Nova Senha</label>
                    <Input 
                      type="password" 
                      placeholder="••••••••"
                      className="bg-muted/30 border-primary/20 focus:border-primary"
                    />
                  </div>
                </div>
                <Button>Atualizar Senha</Button>
              </CardContent>
            </Card>

            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Autenticação de Dois Fatores</CardTitle>
                <CardDescription>Adicione uma camada extra de segurança</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Autenticação via App</p>
                      <p className="text-sm text-muted-foreground">Use um app autenticador para gerar códigos</p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Preferências de Notificação</CardTitle>
                <CardDescription>Escolha como deseja receber atualizações</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { title: 'Atualizações de Projetos', description: 'Notificações sobre mudanças em projetos que você participa', email: true, push: true },
                  { title: 'Comentários e Menções', description: 'Quando alguém mencionar você ou comentar em seu trabalho', email: true, push: true },
                  { title: 'Tasks e Prazos', description: 'Lembretes sobre tasks pendentes e prazos próximos', email: true, push: false },
                  { title: 'Novos Membros da Equipe', description: 'Quando novos membros entrarem na sua equipe', email: false, push: false },
                  { title: 'Relatórios Semanais', description: 'Resumo semanal das atividades e progresso', email: true, push: false },
                ].map((notification, i) => (
                  <div key={i} className="flex items-center justify-between py-4 border-b border-border/30 last:border-0">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{notification.title}</p>
                      <p className="text-sm text-muted-foreground">{notification.description}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <Switch defaultChecked={notification.email} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-muted-foreground" />
                        <Switch defaultChecked={notification.push} />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}
