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
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { Separator } from '@/components/ui/separator'
import {
  Play,
  Circle,
  Layers,
  GitBranch,
  Settings,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Search,
  Plus,
  Download,
  Upload,
  Trash2,
  Copy,
  FileJson,
  CheckCircle2,
  Clock,
  AlertTriangle,
  AlertCircle,
  Undo,
  Redo,
  Grid3X3,
  FileDown,
  FileUp,
  Workflow,
} from 'lucide-react'
import '@xyflow/react/dist/style.css'

// Types
interface FlowNodeData {
  label: string
  description?: string
  status?: 'pending' | 'in-progress' | 'completed' | 'error'
}

// Node Type Styles
const nodeTypeConfig = {
  start: {
    icon: Play,
    color: '#10b981',
    bgColor: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/50',
    textColor: 'text-emerald-500',
  },
  end: {
    icon: Circle,
    color: '#ef4444',
    bgColor: 'bg-rose-500/10',
    borderColor: 'border-rose-500/50',
    textColor: 'text-rose-500',
  },
  process: {
    icon: Layers,
    color: '#3b82f6',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/50',
    textColor: 'text-blue-500',
  },
  decision: {
    icon: GitBranch,
    color: '#f59e0b',
    bgColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/50',
    textColor: 'text-amber-500',
  },
  action: {
    icon: Settings,
    color: '#a855f7',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/50',
    textColor: 'text-purple-500',
  },
}

const statusConfig = {
  completed: { badge: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30', label: 'Concluído' },
  'in-progress': { badge: 'bg-blue-500/10 text-blue-500 border-blue-500/30', label: 'Em Progresso' },
  pending: { badge: 'bg-muted/50 text-muted-foreground', label: 'Pendente' },
  error: { badge: 'bg-rose-500/10 text-rose-500 border-rose-500/30', label: 'Erro' },
}

// Custom Flow Node Component
function FlowNode({ id, data, type, selected }: NodeProps<Node<FlowNodeData>>) {
  const nodeData = data as FlowNodeData
  const config = nodeTypeConfig[type as keyof typeof nodeTypeConfig] || nodeTypeConfig.process
  const Icon = config.icon
  const statusStyle = nodeData.status ? statusConfig[nodeData.status] : null
  
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.02 }}
          className={`
            relative min-w-[180px] px-4 py-3 rounded-xl border-2 backdrop-blur-md
            transition-all duration-200 shadow-lg cursor-pointer
            ${config.bgColor} ${config.borderColor}
            ${selected ? 'ring-2 ring-primary ring-offset-2 ring-offset-background shadow-[0_0_20px_rgba(16,185,129,0.2)]' : ''}
            ${nodeData.status === 'completed' ? 'shadow-[0_0_15px_rgba(16,185,129,0.15)]' : ''}
            ${nodeData.status === 'error' ? 'shadow-[0_0_15px_rgba(239,68,68,0.15)]' : ''}
          `}
        >
          {/* Input Handle */}
          {type !== 'start' && (
            <Handle
              type="target"
              position={Position.Top}
              className="!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background"
            />
          )}
          
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${config.bgColor}`}>
              <Icon className={`w-4 h-4 ${config.textColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground text-sm truncate">{nodeData.label}</p>
              {nodeData.description && (
                <p className="text-xs text-muted-foreground truncate">{nodeData.description}</p>
              )}
            </div>
          </div>
          
          {nodeData.status && statusStyle && (
            <Badge variant="outline" className={`mt-2 text-[10px] ${statusStyle.badge}`}>
              {statusStyle.label}
            </Badge>
          )}
          
          {/* Output Handle */}
          {type !== 'end' && (
            <Handle
              type="source"
              position={Position.Bottom}
              className="!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background"
            />
          )}
          
          {/* Side handles for decision nodes */}
          {type === 'decision' && (
            <>
              <Handle
                type="source"
                position={Position.Left}
                id="left"
                className="!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background"
              />
              <Handle
                type="source"
                position={Position.Right}
                id="right"
                className="!w-3 !h-3 !bg-muted-foreground/50 !border-2 !border-background"
              />
            </>
          )}
        </motion.div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem onClick={() => console.log('Edit', id)}>
          <Settings className="w-4 h-4 mr-2" />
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
  start: FlowNode,
  end: FlowNode,
  process: FlowNode,
  decision: FlowNode,
  action: FlowNode,
}

// Initial Flow Data
const initialNodes: Node<FlowNodeData>[] = [
  { id: 'start', type: 'start', position: { x: 400, y: 50 }, data: { label: 'Início' } },
  { id: 'step1', type: 'process', position: { x: 350, y: 150 }, data: { label: 'Recebimento do Pedido', description: 'Sistema recebe novo pedido', status: 'completed' } },
  { id: 'decision1', type: 'decision', position: { x: 400, y: 280 }, data: { label: 'Pagamento OK?', status: 'completed' } },
  { id: 'step2', type: 'process', position: { x: 350, y: 410 }, data: { label: 'Separação de Estoque', description: 'Verificar disponibilidade', status: 'in-progress' } },
  { id: 'step3', type: 'action', position: { x: 350, y: 540 }, data: { label: 'Embalar Produto', description: 'Preparar para envio', status: 'pending' } },
  { id: 'step4', type: 'action', position: { x: 350, y: 670 }, data: { label: 'Gerar Etiqueta', description: 'Emitir documento', status: 'pending' } },
  { id: 'end', type: 'end', position: { x: 400, y: 800 }, data: { label: 'Fim' } },
  { id: 'error1', type: 'action', position: { x: 650, y: 310 }, data: { label: 'Notificar Erro', description: 'Erro no pagamento', status: 'error' } },
  { id: 'end-error', type: 'end', position: { x: 675, y: 440 }, data: { label: 'Cancelado' } },
]

const initialEdges: Edge[] = [
  { id: 'e1', source: 'start', target: 'step1', animated: false, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e2', source: 'step1', target: 'decision1', animated: false, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e3', source: 'decision1', target: 'step2', label: 'Sim', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e4', source: 'decision1', target: 'error1', sourceHandle: 'right', label: 'Não', animated: false, style: { stroke: '#ef4444' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' } },
  { id: 'e5', source: 'step2', target: 'step3', animated: false, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e6', source: 'step3', target: 'step4', animated: false, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e7', source: 'step4', target: 'end', animated: false, markerEnd: { type: MarkerType.ArrowClosed } },
  { id: 'e8', source: 'error1', target: 'end-error', animated: false, style: { stroke: '#ef4444' }, markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' } },
]

// Node palette item
interface PaletteItemProps {
  type: string
  icon: React.ElementType
  label: string
  color: string
  bgColor: string
  onDragStart: (type: string) => void
}

function PaletteItem({ type, icon: Icon, label, color, bgColor, onDragStart }: PaletteItemProps) {
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('application/reactflow', type)
        e.dataTransfer.effectAllowed = 'move'
        onDragStart(type)
      }}
      className={`
        flex items-center gap-3 p-3 rounded-lg cursor-grab
        ${bgColor} border-2 border-transparent
        hover:border-primary/30 hover:scale-[1.02] transition-all
        active:cursor-grabbing
      `}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
        <Icon className="w-4 h-4" style={{ color }} />
      </div>
      <span className="font-medium text-foreground text-sm">{label}</span>
    </div>
  )
}

// Edit Dialog
interface EditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  node: Node<FlowNodeData> | null
  onSave: (data: FlowNodeData) => void
}

function EditDialog({ open, onOpenChange, node, onSave }: EditDialogProps) {
  const [label, setLabel] = useState(node?.data?.label ?? '')
  const [description, setDescription] = useState(node?.data?.description ?? '')
  const [status, setStatus] = useState<FlowNodeData['status']>(node?.data?.status ?? 'pending')
  
  // Reset form when node changes
  const nodeRef = useRef<string | null>(null)
  if (node?.id !== nodeRef.current) {
    nodeRef.current = node?.id ?? null
    if (node?.data) {
      setLabel(node.data.label ?? '')
      setDescription(node.data.description ?? '')
      setStatus(node.data.status ?? 'pending')
    }
  }
  
  const handleSave = () => {
    onSave({ label, description, status })
    onOpenChange(false)
  }
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Nó</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="label" className="text-right">Título</Label>
            <Input
              id="label"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">Descrição</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="col-span-3"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label className="text-right">Status</Label>
            <div className="col-span-3 flex gap-2 flex-wrap">
              {Object.entries(statusConfig).map(([key, value]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatus(key as FlowNodeData['status'])}
                  className={`px-3 py-1 rounded-md text-xs transition-all ${
                    status === key ? 'ring-2 ring-primary scale-105' : 'opacity-60 hover:opacity-100'
                  } ${value.badge}`}
                >
                  {value.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// Flow Component with ReactFlowProvider
function FlowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node<FlowNodeData> | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [history, setHistory] = useState<{ nodes: Node[]; edges: Edge[] }[]>([{ nodes: initialNodes, edges: initialEdges }])
  const [historyIndex, setHistoryIndex] = useState(0)
  
  const reactFlowInstance = useReactFlow()
  const reactFlowWrapper = useRef<HTMLDivElement>(null)
  
  const saveToHistory = useCallback(() => {
    setHistory((h) => [...h.slice(0, historyIndex + 1), { nodes, edges }])
    setHistoryIndex((i) => i + 1)
  }, [nodes, edges, historyIndex])
  
  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge = {
        ...params,
        id: `e${Date.now()}`,
        animated: false,
        markerEnd: { type: MarkerType.ArrowClosed },
      }
      setEdges((eds) => addEdge(newEdge, eds))
      saveToHistory()
    },
    [setEdges, saveToHistory]
  )
  
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex((i) => i - 1)
      const state = history[historyIndex - 1]
      setNodes(state.nodes)
      setEdges(state.edges)
    }
  }, [history, historyIndex, setNodes, setEdges])
  
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((i) => i + 1)
      const state = history[historyIndex + 1]
      setNodes(state.nodes)
      setEdges(state.edges)
    }
  }, [history, historyIndex, setNodes, setEdges])
  
  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node as Node<FlowNodeData>)
  }, [])
  
  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
  }, [])
  
  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])
  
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
      const newNode: Node<FlowNodeData> = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: {
          label: `${config ? type.charAt(0).toUpperCase() + type.slice(1) : 'Node'} ${nodes.filter(n => n.type === type).length + 1}`,
          status: 'pending',
        },
      }
      
      setNodes((nds) => [...nds, newNode])
      saveToHistory()
    },
    [reactFlowInstance, nodes, setNodes, saveToHistory]
  )
  
  const deleteSelectedNode = useCallback(() => {
    if (selectedNode) {
      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
      setEdges((eds) => eds.filter((e) => e.source !== selectedNode.id && e.target !== selectedNode.id))
      setSelectedNode(null)
      saveToHistory()
    }
  }, [selectedNode, setNodes, setEdges, saveToHistory])
  
  const handleEditNode = useCallback((data: FlowNodeData) => {
    if (selectedNode) {
      setNodes((nds) =>
        nds.map((n) =>
          n.id === selectedNode.id ? { ...n, data: { ...n.data, ...data } } : n
        )
      )
      saveToHistory()
    }
  }, [selectedNode, setNodes, saveToHistory])
  
  const saveFlow = useCallback(() => {
    const data = JSON.stringify({ nodes, edges }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `flow-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [nodes, edges])
  
  const autoArrange = useCallback(() => {
    reactFlowInstance?.fitView({ padding: 0.2 })
  }, [reactFlowInstance])
  
  // Stats
  const stats = useMemo(() => ({
    total: nodes.length,
    completed: nodes.filter(n => (n.data as FlowNodeData).status === 'completed').length,
    inProgress: nodes.filter(n => (n.data as FlowNodeData).status === 'in-progress').length,
    pending: nodes.filter(n => (n.data as FlowNodeData).status === 'pending').length,
    error: nodes.filter(n => (n.data as FlowNodeData).status === 'error').length,
  }), [nodes])
  
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 h-[calc(100%-80px)]">
      {/* Node Palette */}
      <Card className="lg:col-span-1 border-primary/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Layers className="w-5 h-5 text-primary" />
            Paleta de Nós
          </CardTitle>
          <CardDescription>Arraste para adicionar</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <PaletteItem type="start" icon={Play} label="Início" color="#10b981" bgColor="bg-emerald-500/5" onDragStart={() => {}} />
          <PaletteItem type="end" icon={Circle} label="Fim" color="#ef4444" bgColor="bg-rose-500/5" onDragStart={() => {}} />
          <PaletteItem type="process" icon={Layers} label="Processo" color="#3b82f6" bgColor="bg-blue-500/5" onDragStart={() => {}} />
          <PaletteItem type="decision" icon={GitBranch} label="Decisão" color="#f59e0b" bgColor="bg-amber-500/5" onDragStart={() => {}} />
          <PaletteItem type="action" icon={Settings} label="Ação" color="#a855f7" bgColor="bg-purple-500/5" onDragStart={() => {}} />
          
          <Separator className="my-4" />
          
          {/* Stats */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total de Nós</span>
              <span className="font-semibold">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-emerald-500">Concluídos</span>
              <span className="font-semibold text-emerald-500">{stats.completed}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-500">Em Progresso</span>
              <span className="font-semibold text-blue-500">{stats.inProgress}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Pendentes</span>
              <span className="font-semibold">{stats.pending}</span>
            </div>
            {stats.error > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-red-500">Erros</span>
                <span className="font-semibold text-red-500">{stats.error}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Canvas */}
      <Card className="lg:col-span-3 border-primary/10 overflow-hidden">
        <CardContent className="p-0 h-full" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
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
              markerEnd: { type: MarkerType.ArrowClosed },
            }}
            proOptions={{ hideAttribution: true }}
          >
            <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="hsl(var(--border))" />
            <Controls className="!bg-card/90 !border-border/50 !rounded-lg !shadow-lg" />
            <MiniMap
              nodeColor={(node) => nodeTypeConfig[node.type as keyof typeof nodeTypeConfig]?.color || '#06b6d4'}
              className="!bg-card/90 !border-border/50 !rounded-lg"
              pannable
              zoomable
            />
            
            {/* Toolbar */}
            <Panel position="top-left" className="!m-4 flex gap-2">
              <Button variant="outline" size="sm" className="bg-card/90 backdrop-blur-sm" onClick={undo} disabled={historyIndex <= 0}>
                <Undo className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="bg-card/90 backdrop-blur-sm" onClick={redo} disabled={historyIndex >= history.length - 1}>
                <Redo className="w-4 h-4" />
              </Button>
            </Panel>
          </ReactFlow>
        </CardContent>
      </Card>
      
      {/* Properties Panel */}
      <Card className="lg:col-span-1 border-primary/10">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            Propriedades
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${nodeTypeConfig[selectedNode.type as keyof typeof nodeTypeConfig]?.color}20` }}
                >
                  {(() => {
                    const Icon = nodeTypeConfig[selectedNode.type as keyof typeof nodeTypeConfig]?.icon || Layers
                    return <Icon className="w-5 h-5" style={{ color: nodeTypeConfig[selectedNode.type as keyof typeof nodeTypeConfig]?.color }} />
                  })()}
                </div>
                <div>
                  <p className="font-medium text-foreground">{(selectedNode.data as FlowNodeData).label}</p>
                  <p className="text-xs text-muted-foreground capitalize">{selectedNode.type}</p>
                </div>
              </div>
              
              {(selectedNode.data as FlowNodeData).description && (
                <div className="p-3 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground">{(selectedNode.data as FlowNodeData).description}</p>
                </div>
              )}
              
              {(selectedNode.data as FlowNodeData).status && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-2">Status</p>
                  <Badge className={statusConfig[(selectedNode.data as FlowNodeData).status!]?.badge}>
                    {statusConfig[(selectedNode.data as FlowNodeData).status!]?.label}
                  </Badge>
                </div>
              )}
              
              <div className="flex gap-2 pt-3">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => setEditDialogOpen(true)}>
                  <Settings className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button variant="outline" size="sm" className="flex-1 border-red-500/20 text-red-500 hover:bg-red-500/10" onClick={deleteSelectedNode}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Excluir
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <Workflow className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                Selecione um nó para ver suas propriedades
              </p>
            </div>
          )}
        </CardContent>
      </Card>
      
      {/* Edit Dialog */}
      <EditDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        node={selectedNode}
        onSave={handleEditNode}
      />
    </div>
  )
}

export default function FlowOperationsPage() {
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
            <GitBranch className="w-8 h-8 text-primary" />
            Editor de Fluxos
          </h1>
          <p className="text-muted-foreground mt-1">Arraste, conecte e organize seus processos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-primary/20">
            <FileUp className="w-4 h-4 mr-2" />
            Carregar
          </Button>
          <Button variant="outline" className="border-primary/20" onClick={() => {}}>
            <FileDown className="w-4 h-4 mr-2" />
            Salvar
          </Button>
          <Button onClick={() => {}}>
            <Grid3X3 className="w-4 h-4 mr-2" />
            Auto-organizar
          </Button>
        </div>
      </div>
      
      <ReactFlowProvider>
        <FlowCanvas />
      </ReactFlowProvider>
    </motion.div>
  )
}
