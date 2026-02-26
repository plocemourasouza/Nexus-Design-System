'use client'

import { useCallback, useMemo, useState, useRef } from 'react'
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  MiniMap,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Position,
  Handle,
  NodeProps,
  Panel,
  MarkerType,
  useReactFlow,
  ReactFlowProvider,
} from '@xyflow/react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { Separator } from '@/components/ui/separator'
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Search,
  Users,
  Plus,
  Mail,
  Phone,
  Briefcase,
  UserPlus,
  Pencil,
  Trash2,
  Download,
  Network,
  GripVertical,
  Building2,
  User,
  Crown,
  Settings,
  Copy,
} from 'lucide-react'
import '@xyflow/react/dist/style.css'

// Types
interface OrgNodeData {
  name: string
  title: string
  department: string
  avatar: string
  color: string
  email?: string
  phone?: string
  subordinates?: number
  isNew?: boolean
}

// Node type config for palette
const nodeTypeConfig = {
  executive: { icon: Crown, label: 'Executivo', color: '#f97316', bgColor: 'bg-orange-500/5' },
  manager: { icon: Building2, label: 'Gerente', color: '#3b82f6', bgColor: 'bg-blue-500/5' },
  lead: { icon: Users, label: 'Líder', color: '#10b981', bgColor: 'bg-emerald-500/5' },
  employee: { icon: User, label: 'Colaborador', color: '#a855f7', bgColor: 'bg-purple-500/5' },
}

// Custom Org Node Component
function OrgNode({ id, data, type, selected }: NodeProps<Node<OrgNodeData>>) {
  const nodeData = data as OrgNodeData
  
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.02, y: -2 }}
          className={`
            relative min-w-[220px] p-4 rounded-xl border backdrop-blur-md
            transition-all duration-200 shadow-lg cursor-pointer
            ${selected 
              ? 'border-primary shadow-[0_0_30px_rgba(16,185,129,0.3)] ring-2 ring-primary/30' 
              : 'border-border/50 hover:border-primary/40 hover:shadow-xl'
            }
            ${nodeData.isNew ? 'animate-pulse' : ''}
            bg-card/90
          `}
        >
          {/* Target Handle (Top) - Para receber conexões de superiores */}
          <Handle 
            type="target" 
            position={Position.Top} 
            className="!w-4 !h-4 !bg-primary !border-2 !border-background !-top-2"
            style={{ borderRadius: '50%' }}
          />
          
          {/* Glow effect */}
          {selected && (
            <div
              className="absolute inset-0 rounded-xl pointer-events-none"
              style={{ boxShadow: `0 0 40px ${nodeData.color}30` }}
            />
          )}
          
          {/* Drag handle indicator */}
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </div>
          
          <div className="flex items-center gap-3">
            <Avatar className={`h-12 w-12 ${selected ? 'ring-2 ring-primary/50' : ''}`}>
              <AvatarFallback
                className="text-white font-semibold"
                style={{ backgroundColor: nodeData.color }}
              >
                {nodeData.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground truncate">{nodeData.name}</p>
              <p className="text-sm text-muted-foreground truncate">{nodeData.title}</p>
            </div>
          </div>
          
          <div className="mt-3 flex items-center justify-between">
            <Badge
              variant="outline"
              className="text-xs px-2 py-0.5"
              style={{ borderColor: `${nodeData.color}40`, color: nodeData.color }}
            >
              {nodeData.department}
            </Badge>
            {nodeData.subordinates !== undefined && nodeData.subordinates > 0 && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="w-3 h-3" />
                {nodeData.subordinates}
              </div>
            )}
          </div>
          
          {/* Source Handle (Bottom) - Para conectar a subordinados */}
          <Handle 
            type="source" 
            position={Position.Bottom} 
            className="!w-4 !h-4 !bg-primary !border-2 !border-background !-bottom-2"
            style={{ borderRadius: '50%' }}
          />
        </motion.div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem onClick={() => console.log('Add subordinate', id)}>
          <UserPlus className="w-4 h-4 mr-2" />
          Adicionar Subordinado
        </ContextMenuItem>
        <ContextMenuItem onClick={() => console.log('Edit', id)}>
          <Pencil className="w-4 h-4 mr-2" />
          Editar
        </ContextMenuItem>
        <ContextMenuItem onClick={() => console.log('Duplicate', id)}>
          <Copy className="w-4 h-4 mr-2" />
          Duplicar
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={() => console.log('Delete', id)} className="text-red-500 focus:text-red-500">
          <Trash2 className="w-4 h-4 mr-2" />
          Excluir
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

// Node Types
const nodeTypes = {
  executive: OrgNode,
  manager: OrgNode,
  lead: OrgNode,
  employee: OrgNode,
}

// Department colors
const departmentColors: Record<string, string> = {
  'Executive': '#f97316',
  'Technology': '#10b981',
  'Operations': '#3b82f6',
  'Marketing': '#a855f7',
  'Sales': '#10b981',
  'Engineering': '#06b6d4',
  'Quality': '#ec4899',
  'Infrastructure': '#06b6d4',
  'Human Resources': '#06b6d4',
  'Finance': '#14b8a6',
  'Design': '#f59e0b',
}

// Initial Organization Data
const initialOrgData = [
  // CEO
  { id: 'ceo', type: 'executive', name: 'Carlos Eduardo', title: 'CEO', department: 'Executive', avatar: 'CE', color: '#f97316', parentId: null },
  // C-Suite
  { id: 'cto', type: 'executive', name: 'Marina Santos', title: 'CTO', department: 'Technology', avatar: 'MS', color: '#10b981', parentId: 'ceo' },
  { id: 'coo', type: 'executive', name: 'Roberto Almeida', title: 'COO', department: 'Operations', avatar: 'RA', color: '#3b82f6', parentId: 'ceo' },
  { id: 'cmo', type: 'executive', name: 'Isabela Martins', title: 'CMO', department: 'Marketing', avatar: 'IM', color: '#a855f7', parentId: 'ceo' },
  { id: 'cso', type: 'executive', name: 'Marcos Pereira', title: 'CSO', department: 'Sales', avatar: 'MP', color: '#10b981', parentId: 'ceo' },
  // Tech Team
  { id: 'dev-lead', type: 'lead', name: 'Pedro Oliveira', title: 'Dev Lead', department: 'Engineering', avatar: 'PO', color: '#06b6d4', parentId: 'cto' },
  { id: 'qa-lead', type: 'lead', name: 'Fernanda Reis', title: 'QA Lead', department: 'Quality', avatar: 'FR', color: '#06b6d4', parentId: 'cto' },
  { id: 'devops', type: 'lead', name: 'Thiago Mendes', title: 'DevOps Engineer', department: 'Infrastructure', avatar: 'TM', color: '#06b6d4', parentId: 'cto' },
  // Dev Team
  { id: 'dev1', type: 'employee', name: 'Lucas Lima', title: 'Senior Developer', department: 'Engineering', avatar: 'LL', color: '#a855f7', parentId: 'dev-lead' },
  { id: 'dev2', type: 'employee', name: 'Ana Costa', title: 'Developer', department: 'Engineering', avatar: 'AC', color: '#a855f7', parentId: 'dev-lead' },
  { id: 'dev3', type: 'employee', name: 'Rafael Souza', title: 'Developer', department: 'Engineering', avatar: 'RS', color: '#a855f7', parentId: 'dev-lead' },
  // QA Team
  { id: 'qa1', type: 'employee', name: 'Bruno Alves', title: 'QA Engineer', department: 'Quality', avatar: 'BA', color: '#ec4899', parentId: 'qa-lead' },
  // Operations Team
  { id: 'hr-lead', type: 'lead', name: 'Camila Torres', title: 'HR Manager', department: 'Human Resources', avatar: 'CT', color: '#06b6d4', parentId: 'coo' },
  { id: 'finance-lead', type: 'lead', name: 'Diego Ferreira', title: 'Finance Manager', department: 'Finance', avatar: 'DF', color: '#06b6d4', parentId: 'coo' },
  { id: 'hr1', type: 'employee', name: 'Juliana Nunes', title: 'HR Analyst', department: 'Human Resources', avatar: 'JN', color: '#f59e0b', parentId: 'hr-lead' },
  { id: 'fin1', type: 'employee', name: 'Patricia Gomes', title: 'Financial Analyst', department: 'Finance', avatar: 'PG', color: '#14b8a6', parentId: 'finance-lead' },
  // Marketing Team
  { id: 'marketing-lead', type: 'lead', name: 'Gustavo Ribeiro', title: 'Marketing Lead', department: 'Marketing', avatar: 'GR', color: '#06b6d4', parentId: 'cmo' },
  { id: 'design-lead', type: 'lead', name: 'Alexandra Chen', title: 'Design Lead', department: 'Design', avatar: 'AX', color: '#06b6d4', parentId: 'cmo' },
  { id: 'mkt1', type: 'employee', name: 'Larissa Pinto', title: 'Content Manager', department: 'Marketing', avatar: 'LP', color: '#ec4899', parentId: 'marketing-lead' },
  { id: 'mkt2', type: 'employee', name: 'Eduardo Lopes', title: 'Social Media', department: 'Marketing', avatar: 'EL', color: '#ec4899', parentId: 'marketing-lead' },
  { id: 'design1', type: 'employee', name: 'Sarah Miller', title: 'UI Designer', department: 'Design', avatar: 'SM', color: '#f59e0b', parentId: 'design-lead' },
  // Sales Team
  { id: 'sales-lead', type: 'lead', name: 'Renata Campos', title: 'Sales Manager', department: 'Sales', avatar: 'RC', color: '#06b6d4', parentId: 'cso' },
  { id: 'sales1', type: 'employee', name: 'Felipe Santos', title: 'Sales Rep', department: 'Sales', avatar: 'FS', color: '#f59e0b', parentId: 'sales-lead' },
  { id: 'sales2', type: 'employee', name: 'Mariana Lima', title: 'Sales Rep', department: 'Sales', avatar: 'ML', color: '#f59e0b', parentId: 'sales-lead' },
]

// Calculate positions for tree layout
function calculateTreeLayout(data: typeof initialOrgData) {
  const nodes: Node<OrgNodeData>[] = []
  const edges: Edge[] = []
  
  // Build tree structure
  const nodeMap = new Map<string, typeof data[0] & { children: string[] }>()
  data.forEach(item => {
    nodeMap.set(item.id, { ...item, children: [] })
  })
  
  data.forEach(item => {
    if (item.parentId && nodeMap.has(item.parentId)) {
      nodeMap.get(item.parentId)!.children.push(item.id)
    }
  })
  
  // Calculate positions
  const positions = new Map<string, { x: number; y: number }>()
  const NODE_WIDTH = 240
  const NODE_HEIGHT = 110
  const HORIZONTAL_GAP = 50
  const VERTICAL_GAP = 100
  
  function getSubtreeWidth(nodeId: string): number {
    const node = nodeMap.get(nodeId)
    if (!node || node.children.length === 0) return NODE_WIDTH
    
    const childrenWidth = node.children.reduce((sum, childId) => {
      return sum + getSubtreeWidth(childId) + HORIZONTAL_GAP
    }, -HORIZONTAL_GAP)
    
    return Math.max(NODE_WIDTH, childrenWidth)
  }
  
  function positionNode(nodeId: string, x: number, y: number) {
    const node = nodeMap.get(nodeId)
    if (!node) return
    
    positions.set(nodeId, { x, y })
    
    if (node.children.length > 0) {
      const subtreeWidth = getSubtreeWidth(nodeId)
      let currentX = x - subtreeWidth / 2 + NODE_WIDTH / 2
      
      node.children.forEach(childId => {
        const childWidth = getSubtreeWidth(childId)
        positionNode(childId, currentX + childWidth / 2 - NODE_WIDTH / 2, y + NODE_HEIGHT + VERTICAL_GAP)
        currentX += childWidth + HORIZONTAL_GAP
      })
    }
  }
  
  // Start positioning from root
  const rootId = data.find(d => d.parentId === null)?.id
  if (rootId) {
    positionNode(rootId, 600, 50)
  }
  
  // Create nodes and edges
  data.forEach(item => {
    const pos = positions.get(item.id) || { x: 0, y: 0 }
    const node = nodeMap.get(item.id)!
    
    nodes.push({
      id: item.id,
      type: item.type,
      position: pos,
      data: {
        name: item.name,
        title: item.title,
        department: item.department,
        avatar: item.avatar,
        color: item.color,
        subordinates: node.children.length,
      },
    })
    
    if (item.parentId) {
      edges.push({
        id: `e-${item.parentId}-${item.id}`,
        source: item.parentId,
        target: item.id,
        type: 'smoothstep',
        style: { 
          stroke: 'hsl(var(--primary))', 
          strokeWidth: 2,
        },
        animated: false,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: 'hsl(var(--primary))',
        },
      })
    }
  })
  
  return { nodes, edges }
}

// Palette Item Component
interface PaletteItemProps {
  type: string
  icon: React.ElementType
  label: string
  color: string
  bgColor: string
}

function PaletteItem({ type, icon: Icon, label, color, bgColor }: PaletteItemProps) {
  const onDragStart = (event: React.DragEvent) => {
    event.dataTransfer.setData('application/reactflow', type)
    event.dataTransfer.effectAllowed = 'move'
  }
  
  return (
    <div
      draggable
      onDragStart={onDragStart}
      className={`
        flex items-center gap-3 p-3 rounded-lg cursor-grab
        ${bgColor} border-2 border-transparent
        hover:border-primary/30 hover:scale-[1.02] transition-all
        active:cursor-grabbing
      `}
    >
      <div 
        className="w-8 h-8 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <span className="font-medium text-foreground text-sm">{label}</span>
    </div>
  )
}

// Edit Dialog Form
interface EditFormProps {
  node: Node<OrgNodeData> | null
  mode: 'edit' | 'add'
  onSave: (data: Partial<OrgNodeData>, type?: string) => void
  onCancel: () => void
}

function EditForm({ node, mode, onSave, onCancel }: EditFormProps) {
  const [name, setName] = useState(node?.data?.name ?? '')
  const [title, setTitle] = useState(node?.data?.title ?? '')
  const [department, setDepartment] = useState(node?.data?.department ?? '')
  const [color, setColor] = useState(node?.data?.color ?? '#06b6d4')
  const [nodeType, setNodeType] = useState(node?.type ?? 'employee')
  
  const colorOptions = [
    { value: '#f97316', label: 'Orange' },
    { value: '#10b981', label: 'Green' },
    { value: '#3b82f6', label: 'Blue' },
    { value: '#a855f7', label: 'Purple' },
    { value: '#06b6d4', label: 'Cyan' },
    { value: '#ec4899', label: 'Pink' },
    { value: '#f59e0b', label: 'Amber' },
    { value: '#14b8a6', label: 'Teal' },
  ]
  
  const handleSave = () => {
    onSave(
      { 
        name, 
        title, 
        department, 
        color,
        avatar: name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'NN',
      },
      nodeType
    )
    onCancel()
  }
  
  return (
    <>
      <DialogHeader>
        <DialogTitle>{mode === 'edit' ? 'Editar Membro' : 'Adicionar Membro'}</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="name" className="text-right">Nome</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="col-span-3"
            placeholder="Nome completo"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="title" className="text-right">Cargo</Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="col-span-3"
            placeholder="Cargo na empresa"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="type" className="text-right">Tipo</Label>
          <Select value={nodeType} onValueChange={setNodeType}>
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Selecione o tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="executive">Executivo</SelectItem>
              <SelectItem value="manager">Gerente</SelectItem>
              <SelectItem value="lead">Líder</SelectItem>
              <SelectItem value="employee">Colaborador</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="department" className="text-right">Departamento</Label>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Executive">Executive</SelectItem>
              <SelectItem value="Technology">Technology</SelectItem>
              <SelectItem value="Operations">Operations</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
              <SelectItem value="Engineering">Engineering</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Human Resources">Human Resources</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="Quality">Quality</SelectItem>
              <SelectItem value="Infrastructure">Infrastructure</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label className="text-right">Cor</Label>
          <div className="col-span-3 flex gap-2 flex-wrap">
            {colorOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setColor(option.value)}
                className={`w-6 h-6 rounded-full transition-transform ${
                  color === option.value ? 'ring-2 ring-offset-2 ring-primary scale-110' : ''
                }`}
                style={{ backgroundColor: option.value }}
              />
            ))}
          </div>
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onCancel}>Cancelar</Button>
        <Button onClick={handleSave}>Salvar</Button>
      </DialogFooter>
    </>
  )
}

// Main Flow Component
function OrgChartCanvas() {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => calculateTreeLayout(initialOrgData), [])
  
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node<OrgNodeData> | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editMode, setEditMode] = useState<'edit' | 'add'>('edit')
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null)
  
  const reactFlowInstance = useReactFlow()
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  
  // Handle connection
  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge: Edge = {
        ...params,
        id: `e-${params.source}-${params.target}`,
        type: 'smoothstep',
        style: { stroke: 'hsl(var(--primary))', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: 'hsl(var(--primary))' },
      }
      setEdges((eds) => addEdge(newEdge, eds))
    },
    [setEdges]
  )
  
  // Handle node click
  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node as Node<OrgNodeData>)
  }, [])
  
  // Handle pane click
  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])
  
  // Drag over handler
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])
  
  // Drop handler for new nodes
  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      
      const type = event.dataTransfer.getData('application/reactflow')
      if (!type || !reactFlowInstance) return
      
      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      })
      
      const config = nodeTypeConfig[type as keyof typeof nodeTypeConfig]
      const newNodeId = `node-${Date.now()}`
      const newNode: Node<OrgNodeData> = {
        id: newNodeId,
        type,
        position,
        data: {
          name: 'Novo Membro',
          title: config?.label || 'Cargo',
          department: 'Department',
          avatar: 'NM',
          color: config?.color || '#06b6d4',
          isNew: true,
        },
      }
      
      setNodes((nds) => [...nds, newNode])
      setSelectedNode(newNode as Node<OrgNodeData>)
      
      // Remove "new" indicator after animation
      setTimeout(() => {
        setNodes((nds) =>
          nds.map((n) =>
            n.id === newNodeId ? { ...n, data: { ...n.data, isNew: false } } : n
          )
        )
      }, 2000)
    },
    [reactFlowInstance, setNodes]
  )
  
  // Filter nodes by search
  const filteredNodes = useMemo(() => {
    if (!searchTerm.trim()) return nodes
    const term = searchTerm.toLowerCase()
    return nodes.map(node => {
      const data = node.data as OrgNodeData
      const matches = 
        data.name.toLowerCase().includes(term) ||
        data.title.toLowerCase().includes(term) ||
        data.department.toLowerCase().includes(term)
      return {
        ...node,
        style: {
          ...node.style,
          opacity: matches ? 1 : 0.2,
        },
      }
    })
  }, [nodes, searchTerm])
  
  // Stats
  const stats = useMemo(() => {
    const departments = new Set(nodes.map(n => (n.data as OrgNodeData).department))
    return {
      total: nodes.length,
      departments: departments.size,
    }
  }, [nodes])
  
  // Edit node
  const handleEdit = useCallback(() => {
    if (selectedNode) {
      setEditMode('edit')
      setEditDialogOpen(true)
    }
  }, [selectedNode])
  
  // Add new node
  const handleAddNode = useCallback(() => {
    setEditMode('add')
    setEditDialogOpen(true)
  }, [])
  
  // Save node
  const handleSave = useCallback((data: Partial<OrgNodeData>, type?: string) => {
    if (editMode === 'edit' && selectedNode) {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === selectedNode.id 
            ? { 
                ...n, 
                type: type || n.type,
                data: { ...n.data, ...data } as OrgNodeData 
              } 
            : n
        )
      )
    } else if (editMode === 'add') {
      // Add new node at center
      const center = reactFlowInstance?.getCenter?.() || { x: 400, y: 300 }
      const newNodeId = `node-${Date.now()}`
      const newNode: Node<OrgNodeData> = {
        id: newNodeId,
        type: type || 'employee',
        position: { x: center.x - 110, y: center.y },
        data: {
          ...data,
          isNew: true,
        } as OrgNodeData,
      }
      setNodes((nds) => [...nds, newNode])
    }
    setEditDialogOpen(false)
  }, [editMode, selectedNode, setNodes, reactFlowInstance])
  
  // Delete node
  const handleDelete = useCallback(() => {
    if (selectedNode) {
      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
      setEdges((eds) => eds.filter((e) => e.source !== selectedNode.id && e.target !== selectedNode.id))
      setSelectedNode(null)
    }
  }, [selectedNode, setNodes, setEdges])
  
  // Fit view
  const handleFitView = useCallback(() => {
    reactFlowInstance?.fitView({ padding: 0.2 })
  }, [reactFlowInstance])
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-[calc(100%-80px)]">
      {/* Node Palette */}
      <Card className="lg:col-span-1 border-primary/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary" />
            Adicionar Membros
          </CardTitle>
          <CardDescription>Arraste para o canvas</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <PaletteItem 
            type="executive" 
            icon={Crown} 
            label="Executivo" 
            color="#f97316" 
            bgColor="bg-orange-500/5" 
          />
          <PaletteItem 
            type="manager" 
            icon={Building2} 
            label="Gerente" 
            color="#3b82f6" 
            bgColor="bg-blue-500/5" 
          />
          <PaletteItem 
            type="lead" 
            icon={Users} 
            label="Líder" 
            color="#10b981" 
            bgColor="bg-emerald-500/5" 
          />
          <PaletteItem 
            type="employee" 
            icon={User} 
            label="Colaborador" 
            color="#a855f7" 
            bgColor="bg-purple-500/5" 
          />
          
          <Separator className="my-4" />
          
          {/* Stats */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total de Membros</span>
              <span className="font-semibold">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Departamentos</span>
              <span className="font-semibold">{stats.departments}</span>
            </div>
          </div>
          
          <Separator className="my-4" />
          
          {/* Department Legend */}
          <div className="space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Departamentos</p>
            {Object.entries(departmentColors).slice(0, 6).map(([dept, color]) => (
              <div key={dept} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: color }}
                />
                <span className="text-sm text-foreground">{dept}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* Flow Canvas */}
      <Card className="lg:col-span-3 border-primary/10 overflow-hidden">
        <CardContent className="p-0 h-full" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={filteredNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onDrop={onDrop}
            onDragOver={onDragOver}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.2 }}
            minZoom={0.2}
            maxZoom={2}
            defaultEdgeOptions={{
              type: 'smoothstep',
              style: { stroke: 'hsl(var(--primary))', strokeWidth: 2 },
              markerEnd: { type: MarkerType.ArrowClosed, color: 'hsl(var(--primary))' },
            }}
            proOptions={{ hideAttribution: true }}
            connectionLineStyle={{ stroke: 'hsl(var(--primary))', strokeWidth: 2 }}
            connectionLineType="smoothstep"
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="hsl(var(--border))" />
            <Controls className="!bg-card/90 !border-border/50 !rounded-lg !shadow-lg" />
            <MiniMap
              nodeColor={(node) => (node.data as OrgNodeData).color || '#06b6d4'}
              className="!bg-card/90 !border-border/50 !rounded-lg"
              pannable
              zoomable
            />
            
            {/* Toolbar Panel */}
            <Panel position="top-left" className="!m-4 flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar membro..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-64 bg-card/90 backdrop-blur-sm border-border/50"
                />
              </div>
            </Panel>
            
            {/* Action Panel */}
            <Panel position="top-right" className="!m-4 flex gap-2">
              <Button variant="outline" size="sm" className="bg-card/90 backdrop-blur-sm" onClick={handleFitView}>
                <Maximize2 className="w-4 h-4 mr-2" />
                Ajustar
              </Button>
              <Button size="sm" onClick={handleAddNode}>
                <UserPlus className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
            </Panel>
            
            {/* Help text */}
            <Panel position="bottom-center" className="!m-4">
              <div className="flex items-center gap-4 text-xs text-muted-foreground bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border/50">
                <span className="flex items-center gap-1">
                  <GripVertical className="w-3 h-3" />
                  Arraste para mover
                </span>
                <span className="flex items-center gap-1">
                  <Settings className="w-3 h-3" />
                  Conecte para definir hierarquia
                </span>
              </div>
            </Panel>
          </ReactFlow>
        </CardContent>
      </Card>
      
      {/* Details Sidebar */}
      <Card className="lg:col-span-1 border-primary/10">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Users className="w-5 h-5 text-primary" />
            {selectedNode ? 'Detalhes' : 'Selecione um Membro'}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14">
                  <AvatarFallback
                    className="text-white text-lg"
                    style={{ backgroundColor: (selectedNode.data as OrgNodeData).color }}
                  >
                    {(selectedNode.data as OrgNodeData).avatar}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{(selectedNode.data as OrgNodeData).name}</p>
                  <p className="text-sm text-muted-foreground">{(selectedNode.data as OrgNodeData).title}</p>
                </div>
              </div>
              
              <Badge
                variant="outline"
                style={{ 
                  borderColor: `${(selectedNode.data as OrgNodeData).color}40`, 
                  color: (selectedNode.data as OrgNodeData).color 
                }}
              >
                {(selectedNode.data as OrgNodeData).department}
              </Badge>
              
              <div className="space-y-2 pt-3 border-t border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  <span>
                    {(selectedNode.data as OrgNodeData).subordinates ?? 0} subordinados
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">
                    {(selectedNode.data as OrgNodeData).name.toLowerCase().replace(' ', '.')}@company.com
                  </span>
                </div>
              </div>
              
              {/* Connection info */}
              <div className="p-3 rounded-lg bg-muted/30 text-sm">
                <p className="text-muted-foreground mb-1">Tipo de nó</p>
                <p className="font-medium capitalize">{selectedNode.type}</p>
              </div>
              
              <div className="flex gap-2 pt-3">
                <Button variant="outline" size="sm" className="flex-1" onClick={handleEdit}>
                  <Pencil className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button variant="outline" size="sm" className="flex-1 border-red-500/20 text-red-500 hover:bg-red-500/10" onClick={handleDelete}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Excluir
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Network className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Clique em um membro do organograma para ver seus detalhes.
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Arraste elementos da paleta ou use o botão Adicionar.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <EditForm
            key={selectedNode?.id ?? 'new'}
            node={selectedNode}
            mode={editMode}
            onSave={handleSave}
            onCancel={() => setEditDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function OrgChartPage() {
  return (
    <motion.div 
      className="space-y-6 h-[calc(100vh-180px)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Network className="w-8 h-8 text-primary" />
            Organograma
          </h1>
          <p className="text-muted-foreground mt-1">Estrutura organizacional interativa - arraste, conecte e organize</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-primary/20">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>
      
      <ReactFlowProvider>
        <OrgChartCanvas />
      </ReactFlowProvider>
    </motion.div>
  )
}
