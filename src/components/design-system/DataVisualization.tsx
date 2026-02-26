'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, 
  ComposedChart, RadialBarChart, RadialBar, ZAxis, LabelList, ReferenceLine
} from 'recharts'
import { 
  Sparkles, LineChartIcon, AreaChartIcon, BarChart3, PieChartIcon, RadarIcon, Grid3X3,
  ScatterChartIcon, CircleDot, Activity, Layers, Gauge, TrendingUp, TrendingDown,
  Zap, Shield, Users, DollarSign, ArrowUpRight, ArrowDownRight, Target, Clock,
  BarChartHorizontal
} from 'lucide-react'
import { useState } from 'react'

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

// Chart type definitions with colors - Expanded
const chartTypes = [
  { id: 'line', label: 'Line', icon: LineChartIcon, color: '#10B981', description: 'Tendências temporais, séries de dados' },
  { id: 'area', label: 'Area', icon: AreaChartIcon, color: '#06B6D4', description: 'Volume, métricas cumulativas' },
  { id: 'bar', label: 'Bar', icon: BarChart3, color: '#8B5CF6', description: 'Comparação entre categorias' },
  { id: 'stacked', label: 'Stacked', icon: Layers, color: '#A855F7', description: 'Partes de um todo, composição' },
  { id: 'pie', label: 'Pie', icon: PieChartIcon, color: '#EC4899', description: 'Distribuição proporcional' },
  { id: 'donut', label: 'Donut', icon: CircleDot, color: '#F472B6', description: 'Proporções com destaque central' },
  { id: 'radar', label: 'Radar', icon: RadarIcon, color: '#3B82F6', description: 'Comparação multivariada' },
  { id: 'scatter', label: 'Scatter', icon: ScatterChartIcon, color: '#14B8A6', description: 'Correlação entre variáveis' },
  { id: 'composed', label: 'Composed', icon: Activity, color: '#F97316', description: 'Múltiplas métricas combinadas' },
  { id: 'radial', label: 'Radial', icon: Gauge, color: '#EF4444', description: 'Progresso, metas e KPIs' },
  { id: 'heatmap', label: 'Grid', icon: Grid3X3, color: '#F59E0B', description: 'Densidade, padrões temporais' },
  { id: 'sparkline', label: 'Spark', icon: TrendingUp, color: '#22C55E', description: 'Tendência minimalista' },
]

// Professional Neon Chart Colors
const neonChartColors = {
  emerald: '#10B981',
  emeraldLight: '#34D399',
  emeraldGlow: 'rgba(16, 185, 129, 0.25)',
  cyan: '#06B6D4',
  cyanLight: '#22D3EE',
  cyanGlow: 'rgba(6, 182, 212, 0.25)',
  purple: '#8B5CF6',
  purpleLight: '#A78BFA',
  purpleGlow: 'rgba(139, 92, 246, 0.25)',
  blue: '#3B82F6',
  blueLight: '#60A5FA',
  blueGlow: 'rgba(59, 130, 246, 0.25)',
  pink: '#EC4899',
  pinkLight: '#F472B6',
  pinkGlow: 'rgba(236, 72, 153, 0.25)',
  orange: '#F97316',
  orangeLight: '#FB923C',
  orangeGlow: 'rgba(249, 115, 22, 0.25)',
  red: '#EF4444',
  redLight: '#F87171',
  redGlow: 'rgba(239, 68, 68, 0.25)',
  teal: '#14B8A6',
  tealLight: '#2DD4BF',
  tealGlow: 'rgba(20, 184, 166, 0.25)',
  amber: '#F59E0B',
  amberLight: '#FBBF24',
  amberGlow: 'rgba(245, 158, 11, 0.25)',
}

const colorPalettes = {
  neon: [neonChartColors.emerald, neonChartColors.cyan, neonChartColors.purple, neonChartColors.blue, neonChartColors.pink, neonChartColors.orange, neonChartColors.red, neonChartColors.teal],
  neonLight: [neonChartColors.emeraldLight, neonChartColors.cyanLight, neonChartColors.purpleLight, neonChartColors.blueLight, neonChartColors.pinkLight, neonChartColors.orangeLight, neonChartColors.redLight, neonChartColors.tealLight],
  neonGlow: [neonChartColors.emeraldGlow, neonChartColors.cyanGlow, neonChartColors.purpleGlow, neonChartColors.blueGlow, neonChartColors.pinkGlow, neonChartColors.orangeGlow, neonChartColors.redGlow, neonChartColors.tealGlow]
}

// Professional Sample Data - More realistic and comprehensive
const lineData = [
  { name: 'Jan', revenue: 4200, users: 2400, sessions: 3200 },
  { name: 'Feb', revenue: 3800, users: 2890, sessions: 3100 },
  { name: 'Mar', revenue: 5100, users: 3200, sessions: 4100 },
  { name: 'Apr', revenue: 4600, users: 3108, sessions: 3900 },
  { name: 'May', revenue: 5400, users: 3800, sessions: 4500 },
  { name: 'Jun', revenue: 4900, users: 3600, sessions: 4200 },
  { name: 'Jul', revenue: 6100, users: 4300, sessions: 5100 },
  { name: 'Aug', revenue: 5800, users: 4100, sessions: 4800 },
  { name: 'Sep', revenue: 6500, users: 4700, sessions: 5400 },
  { name: 'Oct', revenue: 7200, users: 5200, sessions: 6100 },
  { name: 'Nov', revenue: 7800, users: 5600, sessions: 6800 },
  { name: 'Dec', revenue: 8400, users: 6100, sessions: 7500 },
]

const barData = [
  { name: 'Mon', sales: 4200, orders: 240, returns: 12 },
  { name: 'Tue', sales: 3800, orders: 198, returns: 8 },
  { name: 'Wed', sales: 5100, orders: 312, returns: 15 },
  { name: 'Thu', sales: 4600, orders: 287, returns: 11 },
  { name: 'Fri', sales: 5800, orders: 356, returns: 18 },
  { name: 'Sat', sales: 6200, orders: 389, returns: 21 },
  { name: 'Sun', sales: 4500, orders: 267, returns: 9 },
]

const stackedData = [
  { month: 'Jan', desktop: 1860, mobile: 1280, tablet: 520, total: 3660 },
  { month: 'Feb', desktop: 2050, mobile: 1450, tablet: 610, total: 4110 },
  { month: 'Mar', desktop: 2370, mobile: 1680, tablet: 730, total: 4780 },
  { month: 'Apr', desktop: 2780, mobile: 1890, tablet: 850, total: 5520 },
  { month: 'May', desktop: 3090, mobile: 2150, tablet: 980, total: 6220 },
  { month: 'Jun', desktop: 3420, mobile: 2480, tablet: 1120, total: 7020 },
]

const pieData = [
  { name: 'Direct Sales', value: 4200, color: neonChartColors.emerald },
  { name: 'Referrals', value: 2800, color: neonChartColors.cyan },
  { name: 'Organic Search', value: 2100, color: neonChartColors.purple },
  { name: 'Social Media', value: 1400, color: neonChartColors.pink },
  { name: 'Paid Ads', value: 900, color: neonChartColors.orange },
]

const radarData = [
  { subject: 'Performance', A: 92, B: 78, fullMark: 100 },
  { subject: 'Reliability', A: 88, B: 85, fullMark: 100 },
  { subject: 'Security', A: 95, B: 72, fullMark: 100 },
  { subject: 'Scalability', A: 78, B: 90, fullMark: 100 },
  { subject: 'Usability', A: 85, B: 88, fullMark: 100 },
  { subject: 'Support', A: 90, B: 82, fullMark: 100 },
  { subject: 'Innovation', A: 88, B: 95, fullMark: 100 },
]

const scatterData = [
  { x: 65, y: 280, z: 180, category: 'A' },
  { x: 72, y: 320, z: 240, category: 'A' },
  { x: 85, y: 450, z: 320, category: 'B' },
  { x: 55, y: 220, z: 150, category: 'A' },
  { x: 92, y: 520, z: 400, category: 'B' },
  { x: 78, y: 380, z: 280, category: 'A' },
  { x: 68, y: 310, z: 220, category: 'A' },
  { x: 88, y: 480, z: 360, category: 'B' },
  { x: 48, y: 180, z: 120, category: 'C' },
  { x: 95, y: 560, z: 450, category: 'B' },
  { x: 58, y: 250, z: 170, category: 'C' },
  { x: 82, y: 420, z: 300, category: 'A' },
  { x: 75, y: 350, z: 260, category: 'A' },
  { x: 90, y: 500, z: 380, category: 'B' },
  { x: 52, y: 200, z: 140, category: 'C' },
]

const radialData = [
  { name: 'Revenue Target', value: 87, fill: neonChartColors.emerald, target: 100 },
  { name: 'User Growth', value: 72, fill: neonChartColors.cyan, target: 100 },
  { name: 'Engagement', value: 91, fill: neonChartColors.purple, target: 100 },
  { name: 'Retention', value: 68, fill: neonChartColors.pink, target: 100 },
]

const sparklineData = [
  { value: 10 }, { value: 25 }, { value: 18 }, { value: 32 }, 
  { value: 28 }, { value: 45 }, { value: 38 }, { value: 52 },
  { value: 48 }, { value: 62 }, { value: 55 }, { value: 70 },
  { value: 65 }, { value: 78 }, { value: 72 }, { value: 85 },
]

// Professional Custom Tooltip
const NeonTooltip = ({ active, payload, label, formatter }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card/95 backdrop-blur-md border border-primary/30 rounded-lg p-3 shadow-xl" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.15), 0 0 30px rgba(16,185,129,0.1)' }}>
        <p className="text-sm font-semibold mb-2 text-foreground">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm py-0.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color, boxShadow: `0 0 6px ${entry.color}` }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-medium" style={{ color: entry.color }}>
              {formatter ? formatter(entry.value) : entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

// Professional Gradient Definitions
const GradientDefs = () => (
  <defs>
    {/* Line Gradients */}
    <linearGradient id="lineGradientPrimary" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={neonChartColors.emerald} />
      <stop offset="50%" stopColor={neonChartColors.teal} />
      <stop offset="100%" stopColor={neonChartColors.cyan} />
    </linearGradient>
    <linearGradient id="lineGradientSecondary" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={neonChartColors.purple} />
      <stop offset="100%" stopColor={neonChartColors.blue} />
    </linearGradient>
    
    {/* Area Gradients */}
    <linearGradient id="areaGradientPrimary" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={neonChartColors.emerald} stopOpacity={0.5}/>
      <stop offset="50%" stopColor={neonChartColors.teal} stopOpacity={0.2}/>
      <stop offset="100%" stopColor={neonChartColors.cyan} stopOpacity={0}/>
    </linearGradient>
    <linearGradient id="areaGradientSecondary" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={neonChartColors.purple} stopOpacity={0.4}/>
      <stop offset="100%" stopColor={neonChartColors.blue} stopOpacity={0}/>
    </linearGradient>
    
    {/* Bar Gradients */}
    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={neonChartColors.emeraldLight}/>
      <stop offset="50%" stopColor={neonChartColors.emerald}/>
      <stop offset="100%" stopColor={neonChartColors.teal}/>
    </linearGradient>
    <linearGradient id="barGradientPurple" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={neonChartColors.purpleLight}/>
      <stop offset="100%" stopColor={neonChartColors.purple}/>
    </linearGradient>
    
    {/* Radial Gradient */}
    <radialGradient id="radialGradient">
      <stop offset="0%" stopColor={neonChartColors.emerald} stopOpacity={0.8}/>
      <stop offset="100%" stopColor={neonChartColors.emerald} stopOpacity={0.3}/>
    </radialGradient>
  </defs>
)

// Professional Chart Components
function LineChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <GradientDefs />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" vertical={false} />
            <XAxis 
              dataKey="name" 
              stroke="#6B7280" 
              fontSize={11} 
              tickLine={false}
              axisLine={{ stroke: 'rgba(16,185,129,0.15)' }}
            />
            <YAxis 
              stroke="#6B7280" 
              fontSize={11} 
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${(value/1000).toFixed(1)}k`}
            />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend 
              wrapperStyle={{ paddingTop: '15px' }}
              iconType="circle"
              iconSize={8}
            />
            <ReferenceLine y={5000} stroke={neonChartColors.amber} strokeDasharray="5 5" strokeOpacity={0.5} label={{ value: 'Target', fill: neonChartColors.amber, fontSize: 10 }} />
            <Line 
              type="monotone" 
              dataKey="revenue" 
              stroke="url(#lineGradientPrimary)"
              strokeWidth={3}
              dot={{ fill: neonChartColors.emerald, stroke: '#fff', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: neonChartColors.emerald, stroke: '#fff', strokeWidth: 2, style: { filter: `drop-shadow(0 0 8px ${neonChartColors.emerald})` } }}
              name="Revenue"
            />
            <Line 
              type="monotone" 
              dataKey="users" 
              stroke="url(#lineGradientSecondary)"
              strokeWidth={2.5}
              dot={{ fill: neonChartColors.purple, stroke: '#fff', strokeWidth: 2, r: 3 }}
              activeDot={{ r: 5, fill: neonChartColors.purple, stroke: '#fff', strokeWidth: 2 }}
              name="Users"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function AreaChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={lineData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <GradientDefs />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={{ stroke: 'rgba(16,185,129,0.15)' }} />
            <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value/1000).toFixed(1)}k`} />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke={neonChartColors.emerald}
              fill="url(#areaGradientPrimary)"
              strokeWidth={2.5}
              name="Revenue"
            />
            <Area 
              type="monotone" 
              dataKey="users" 
              stroke={neonChartColors.purple}
              fill="url(#areaGradientSecondary)"
              strokeWidth={2}
              name="Users"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function BarChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={barData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <GradientDefs />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={{ stroke: 'rgba(16,185,129,0.15)' }} />
            <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value/1000).toFixed(1)}k`} />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
            <Bar 
              dataKey="sales" 
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
              name="Sales"
              maxBarSize={50}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function StackedBarChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={stackedData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" vertical={false} />
            <XAxis dataKey="month" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={{ stroke: 'rgba(16,185,129,0.15)' }} />
            <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={<NeonTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
            <Bar dataKey="desktop" stackId="a" fill={neonChartColors.emerald} radius={[0, 0, 0, 0]} name="Desktop" />
            <Bar dataKey="mobile" stackId="a" fill={neonChartColors.cyan} radius={[0, 0, 0, 0]} name="Mobile" />
            <Bar dataKey="tablet" stackId="a" fill={neonChartColors.purple} radius={[6, 6, 0, 0]} name="Tablet" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function PieChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={40}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color} 
                  stroke="transparent"
                  style={{ filter: `drop-shadow(0 0 8px ${entry.color}40)` }}
                />
              ))}
            </Pie>
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function DonutChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={110}
              paddingAngle={2}
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color} 
                  stroke="transparent"
                  style={{ filter: `drop-shadow(0 0 8px ${entry.color}40)` }}
                />
              ))}
            </Pie>
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
          </PieChart>
        </ResponsiveContainer>
        {/* Center label */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none" style={{ marginTop: '-20px' }}>
          <div className="text-2xl font-bold">$11.4k</div>
          <div className="text-xs text-muted-foreground">Total Revenue</div>
        </div>
      </div>
    </motion.div>
  )
}

function RadarChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} margin={{ top: 20, right: 30, left: 30, bottom: 10 }}>
            <PolarGrid stroke="rgba(16,185,129,0.15)" />
            <PolarAngleAxis dataKey="subject" stroke="#6B7280" fontSize={11} tickLine={false} />
            <PolarRadiusAxis stroke="rgba(16,185,129,0.15)" fontSize={9} tickCount={5} />
            <Radar 
              name="Our Product" 
              dataKey="A" 
              stroke={neonChartColors.emerald}
              fill={neonChartColors.emerald}
              fillOpacity={0.25}
              strokeWidth={2}
            />
            <Radar 
              name="Competitor" 
              dataKey="B" 
              stroke={neonChartColors.purple}
              fill={neonChartColors.purple}
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `${v}%`} />} />
            <Legend wrapperStyle={{ paddingTop: '10px' }} iconType="circle" iconSize={8} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function ScatterChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" />
            <XAxis 
              dataKey="x" 
              type="number" 
              name="Performance" 
              stroke="#6B7280" 
              fontSize={11}
              tickLine={false}
              axisLine={{ stroke: 'rgba(16,185,129,0.15)' }}
              label={{ value: 'Performance Score', position: 'insideBottom', dy: 10, fill: '#6B7280', fontSize: 10 }}
            />
            <YAxis 
              dataKey="y" 
              type="number" 
              name="Value" 
              stroke="#6B7280" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Business Value', angle: -90, position: 'insideLeft', fill: '#6B7280', fontSize: 10 }}
            />
            <ZAxis dataKey="z" range={[80, 400]} name="Size" />
            <Tooltip cursor={{ strokeDasharray: '3 3', stroke: neonChartColors.emerald }} content={<NeonTooltip />} />
            <Legend wrapperStyle={{ paddingTop: '10px' }} iconType="circle" iconSize={8} />
            <Scatter name="Category A" data={scatterData.filter(d => d.category === 'A')} fill={neonChartColors.emerald} />
            <Scatter name="Category B" data={scatterData.filter(d => d.category === 'B')} fill={neonChartColors.purple} />
            <Scatter name="Category C" data={scatterData.filter(d => d.category === 'C')} fill={neonChartColors.cyan} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function ComposedChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={lineData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <GradientDefs />
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(16,185,129,0.08)" vertical={false} />
            <XAxis dataKey="name" stroke="#6B7280" fontSize={11} tickLine={false} axisLine={{ stroke: 'rgba(16,185,129,0.15)' }} />
            <YAxis stroke="#6B7280" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value/1000).toFixed(1)}k`} />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `$${v.toLocaleString()}`} />} />
            <Legend wrapperStyle={{ paddingTop: '15px' }} iconType="circle" iconSize={8} />
            <Bar dataKey="revenue" barSize={30} fill="url(#barGradientPurple)" radius={[4, 4, 0, 0]} name="Revenue" opacity={0.7} />
            <Line type="monotone" dataKey="users" stroke={neonChartColors.emerald} strokeWidth={3} dot={{ fill: neonChartColors.emerald, stroke: '#fff', strokeWidth: 2, r: 4 }} name="Users" />
            <Area type="monotone" dataKey="sessions" fill="url(#areaGradientPrimary)" stroke={neonChartColors.teal} strokeWidth={2} name="Sessions" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function RadialBarChartContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="h-[350px] p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="50%" 
            cy="50%" 
            innerRadius="25%" 
            outerRadius="85%" 
            data={radialData} 
            startAngle={90} 
            endAngle={-270}
            margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
          >
            <RadialBar
              background
              dataKey="value"
              cornerRadius={8}
            />
            <Legend 
              iconSize={10} 
              layout="horizontal" 
              verticalAlign="bottom" 
              align="center"
              wrapperStyle={{ paddingTop: '20px' }}
            />
            <Tooltip content={<NeonTooltip formatter={(v: number) => `${v}%`} />} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}

function HeatmapContent() {
  const weeks = 12
  const daysPerWeek = 7
  const totalCells = weeks * daysPerWeek
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="p-4 rounded-lg bg-gradient-to-b from-muted/20 to-transparent border border-primary/10">
        <div className="flex justify-between mb-2 px-1">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <div key={day} className="text-[9px] text-muted-foreground w-[calc(100%/7)] text-center">{day}</div>
          ))}
        </div>
        <div className="flex gap-1">
          {Array.from({ length: weeks }).map((_, weekIndex) => (
            <div key={weekIndex} className="flex flex-col gap-1 flex-1">
              {Array.from({ length: daysPerWeek }).map((_, dayIndex) => {
                const i = weekIndex * daysPerWeek + dayIndex
                const intensity = Math.sin(i * 0.3) * 0.3 + Math.random() * 0.5 + 0.2
                const hue = 160 + (intensity * 15)
                return (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.002 }}
                    whileHover={{ scale: 1.3, zIndex: 10 }}
                    className="aspect-square rounded-sm transition-all duration-200 cursor-pointer"
                    style={{
                      backgroundColor: `hsl(${hue}, 65%, ${30 + intensity * 30}%)`,
                      boxShadow: intensity > 0.7 ? `0 0 8px hsl(${hue}, 70%, 50%)` : 'none'
                    }}
                    title={`${Math.round(intensity * 100)}% activity`}
                  />
                )
              })}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end gap-2 mt-3">
          <span className="text-[10px] text-muted-foreground">Less</span>
          {[0.1, 0.3, 0.5, 0.7, 0.9].map((level, i) => (
            <div 
              key={i}
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: `hsl(165, 65%, ${30 + level * 30}%)` }}
            />
          ))}
          <span className="text-[10px] text-muted-foreground">More</span>
        </div>
      </div>
    </motion.div>
  )
}

function SparklineContent() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2">
        {[
          { label: 'Monthly Revenue', value: '$84,254', change: '+18.2%', up: true, color: neonChartColors.emerald, data: sparklineData },
          { label: 'Active Users', value: '12,847', change: '+12.5%', up: true, color: neonChartColors.cyan, data: sparklineData.slice().reverse() },
          { label: 'Conversion Rate', value: '3.24%', change: '+5.8%', up: true, color: neonChartColors.purple, data: sparklineData.map(d => ({ value: d.value * 0.8 })) },
          { label: 'Avg. Session', value: '4m 32s', change: '-2.1%', up: false, color: neonChartColors.orange, data: sparklineData.map(d => ({ value: d.value * 0.6 })) },
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02, y: -2 }}
            className="p-4 rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 border border-primary/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-24 h-24 opacity-20" style={{ background: `radial-gradient(circle, ${item.color} 0%, transparent 70%)` }} />
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-muted-foreground">{item.label}</span>
              <span className={`text-xs font-medium flex items-center gap-0.5 ${item.up ? 'text-emerald-500' : 'text-red-500'}`}>
                {item.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {item.change}
              </span>
            </div>
            <div className="text-2xl font-bold mb-2">{item.value}</div>
            <div className="h-12">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={item.data}>
                  <defs>
                    <linearGradient id={`spark-${i}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={item.color} stopOpacity={0.4}/>
                      <stop offset="100%" stopColor={item.color} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke={item.color} fill={`url(#spark-${i})`} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

// KPI Card Component
function KPICard({ title, value, change, icon: Icon, color, trend }: {
  title: string
  value: string
  change: string
  icon: any
  color: string
  trend: 'up' | 'down' | 'neutral'
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className="p-5 rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 border border-primary/10 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 opacity-15" style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }} />
      <div className="flex items-start justify-between mb-3">
        <div className="p-2.5 rounded-xl" style={{ backgroundColor: `${color}15`, boxShadow: `0 0 20px ${color}25` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div className={`text-sm font-medium flex items-center gap-1 ${trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-muted-foreground'}`}>
          {trend === 'up' && <TrendingUp className="w-4 h-4" />}
          {trend === 'down' && <TrendingDown className="w-4 h-4" />}
          {change}
        </div>
      </div>
      <div className="mt-2">
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-sm text-muted-foreground mt-1">{title}</div>
      </div>
    </motion.div>
  )
}

export default function DataVisualization() {
  const [activeChart, setActiveChart] = useState('line')
  const currentChartType = chartTypes.find(c => c.id === activeChart) || chartTypes[0]

  const renderChart = () => {
    switch (activeChart) {
      case 'line': return <LineChartContent />
      case 'area': return <AreaChartContent />
      case 'bar': return <BarChartContent />
      case 'stacked': return <StackedBarChartContent />
      case 'pie': return <PieChartContent />
      case 'donut': return <DonutChartContent />
      case 'radar': return <RadarChartContent />
      case 'scatter': return <ScatterChartContent />
      case 'composed': return <ComposedChartContent />
      case 'radial': return <RadialBarChartContent />
      case 'heatmap': return <HeatmapContent />
      case 'sparkline': return <SparklineContent />
      default: return <LineChartContent />
    }
  }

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
        <h1 className="text-3xl font-bold tracking-tight">Data Visualization</h1>
        <p className="text-muted-foreground mt-2">
          Sistema de visualização de dados com estilo neon sci-fi. 
          Gráficos profissionais com efeitos de glow para dashboards futuristas.
        </p>
      </motion.div>

      {/* Neon Color Palette */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-transparent via-primary/5 to-transparent">
            <CardTitle>Neon Chart Palette</CardTitle>
            <CardDescription>
              Cores otimizadas para visualização com efeito neon profissional
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
              {colorPalettes.neon.map((color, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.1, y: -4 }}
                  className="text-center group"
                >
                  <div 
                    className="w-full aspect-square rounded-xl mb-2 border border-white/10 relative overflow-hidden"
                    style={{ 
                      backgroundColor: color,
                      boxShadow: `0 4px 20px ${color}40, 0 0 40px ${colorPalettes.neonGlow[i]}`
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
                  </div>
                  <p className="text-[10px] font-mono text-muted-foreground">{color}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Chart Types with Sliding Indicator */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Chart Types</CardTitle>
            <CardDescription>
              12 tipos de gráficos profissionais com estilo neon integrado
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Custom Tab Navigation with Sliding Indicator */}
            <div className="grid w-full grid-cols-6 sm:grid-cols-12 gap-1 h-auto p-1.5 bg-muted/30 backdrop-blur-sm rounded-lg">
              {chartTypes.map((chartType) => {
                const isActive = activeChart === chartType.id
                const Icon = chartType.icon
                
                return (
                  <button
                    key={chartType.id}
                    onClick={() => setActiveChart(chartType.id)}
                    className="relative flex flex-col items-center justify-center gap-1 px-1 py-2.5 rounded-md transition-colors duration-200"
                  >
                    {/* Sliding Active Background */}
                    {isActive && (
                      <motion.div
                        layoutId="chartTabIndicator"
                        className="absolute inset-0 rounded-md pointer-events-none"
                        style={{
                          background: `linear-gradient(135deg, ${chartType.color}15, ${chartType.color}08)`,
                          border: `1px solid ${chartType.color}30`,
                          boxShadow: `0 0 20px ${chartType.color}15, inset 0 0 12px ${chartType.color}08`
                        }}
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                          mass: 0.8
                        }}
                      />
                    )}
                    
                    <Icon 
                      className="w-4 h-4 relative z-10 transition-colors duration-200"
                      style={{ color: isActive ? chartType.color : 'currentColor' }}
                    />
                    <span className={`relative z-10 text-[10px] transition-colors duration-200 ${
                      isActive ? 'text-foreground font-medium' : 'text-muted-foreground'
                    }`}>
                      {chartType.label}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Chart Content */}
            <div className="mt-6">
              {renderChart()}
              <motion.p 
                key={activeChart + '-description'}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-muted-foreground mt-4"
              >
                <strong className="text-primary">Use para:</strong> {currentChartType.description}
              </motion.p>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* KPI Cards Section */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              KPI Cards
            </CardTitle>
            <CardDescription>
              Indicadores-chave com mini visualizações e métricas em tempo real
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <KPICard title="Total Revenue" value="$84,254" change="+18.2%" icon={DollarSign} color={neonChartColors.emerald} trend="up" />
              <KPICard title="Active Users" value="12,847" change="+12.5%" icon={Users} color={neonChartColors.cyan} trend="up" />
              <KPICard title="Threats Blocked" value="2,341" change="-15.8%" icon={Shield} color={neonChartColors.red} trend="up" />
              <KPICard title="Avg Response" value="124ms" change="-28%" icon={Zap} color={neonChartColors.purple} trend="up" />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Dashboard Examples */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Dashboard Patterns</CardTitle>
            <CardDescription>
              Padrões de visualização profissionais para dashboards sci-fi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* AI Dashboard */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_var(--neon-purple)]" />
                  AI Analytics
                </h4>
                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/5 via-card to-cyan-500/5 border border-primary/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Model Performance</span>
                    <Badge className="bg-emerald-500/15 text-emerald-500 border-emerald-500/25">Active</Badge>
                  </div>
                  <div className="h-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={lineData.slice(0, 8)}>
                        <defs>
                          <linearGradient id="aiPattern" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={neonChartColors.purple} stopOpacity={0.5}/>
                            <stop offset="100%" stopColor={neonChartColors.cyan} stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <Area type="monotone" dataKey="revenue" stroke={neonChartColors.purple} fill="url(#aiPattern)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-primary">94.2%</div>
                      <div className="text-[10px] text-muted-foreground">Accuracy</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-cyan-500">0.89</div>
                      <div className="text-[10px] text-muted-foreground">F1 Score</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-purple-500">1.2M</div>
                      <div className="text-[10px] text-muted-foreground">Predictions</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Dashboard */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_var(--neon-red)]" />
                  Security Monitor
                </h4>
                <div className="p-4 rounded-xl bg-gradient-to-br from-red-500/5 via-card to-orange-500/5 border border-primary/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Threat Detection</span>
                    <Badge className="bg-red-500/15 text-red-500 border-red-500/25">3 Alerts</Badge>
                  </div>
                  <div className="h-24">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData.slice(0, 5)}>
                        <Bar dataKey="returns" fill={neonChartColors.red} radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-red-500">847</div>
                      <div className="text-[10px] text-muted-foreground">Blocked</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-orange-500">23</div>
                      <div className="text-[10px] text-muted-foreground">Warnings</div>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/20">
                      <div className="text-lg font-bold text-emerald-500">99.7%</div>
                      <div className="text-[10px] text-muted-foreground">Uptime</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Financial Dashboard */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_var(--neon-emerald)]" />
                  Financial
                </h4>
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/5 via-card to-blue-500/5 border border-primary/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Portfolio</span>
                    <Badge variant="outline" className="border-primary/25">30d</Badge>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="text-2xl font-bold text-primary">$127,430</div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-emerald-500 font-medium">+$12,340</span>
                        <span className="text-[10px] text-muted-foreground">(+10.7%)</span>
                      </div>
                    </div>
                    <div className="w-16 h-16">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={pieData.slice(0, 4)} cx="50%" cy="50%" innerRadius={18} outerRadius={30} dataKey="value" paddingAngle={2}>
                            {pieData.slice(0, 4).map((entry, index) => (
                              <Cell key={index} fill={entry.color} stroke="transparent" />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {pieData.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ 
                              backgroundColor: item.color,
                              boxShadow: `0 0 8px ${item.color}`
                            }}
                          />
                          <span className="text-muted-foreground">{item.name}</span>
                        </div>
                        <span className="font-medium">${item.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Guidelines */}
      <motion.div variants={itemVariants}>
        <Card className="border-primary/10">
          <CardHeader>
            <CardTitle>Neon Visualization Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Best Practices</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--neon-emerald)]" />
                  Use gradientes para criar profundidade
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--neon-emerald)]" />
                  Mantenha contraste com background
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--neon-emerald)]" />
                  Use glow para destacar dados importantes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_var(--neon-emerald)]" />
                  Tooltips informativos com formatação
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Glow Intensity</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30">
                  <div className="w-3 h-3 rounded bg-primary/30" />
                  <span>Low: Backgrounds, grids</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30">
                  <div className="w-3 h-3 rounded bg-primary shadow-[0_0_8px_var(--neon-emerald)]" />
                  <span>Medium: Data points</span>
                </div>
                <div className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/30">
                  <div className="w-3 h-3 rounded bg-primary shadow-[0_0_16px_var(--neon-emerald),0_0_32px_var(--neon-emerald)]" />
                  <span>High: Key metrics</span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Chart Selection</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_6px_var(--neon-cyan)]" />
                  Line/Area: Tendências temporais
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_6px_var(--neon-purple)]" />
                  Bar/Stacked: Comparações
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-pink-500 shadow-[0_0_6px_var(--neon-pink)]" />
                  Pie/Donut: Proporções
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_var(--neon-blue)]" />
                  Radar/Scatter: Correlações
                </li>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
