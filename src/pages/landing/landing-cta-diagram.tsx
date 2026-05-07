import { useEffect, useRef, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import {
  Smartphone,
  Server,
  Lock,
  User,
  Package,
  Bell,
  GitBranch,
  Mail,
  MessageSquare,
  BarChart2,
  Database,
  Layers,
  LineChart,
  Activity
} from 'lucide-react'

// Represents a single architecture node
function Node({ x, y, icon: Icon, title, subtitle = '', width = 130, height = 72 }: any) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } } }}
      className="absolute flex flex-col items-center justify-center rounded-[8px] border border-[#f3f0e8]/15 bg-[#0a0a0a]/90 shadow-xl"
      style={{
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
      }}
    >
      <Icon className="mb-2 h-5 w-5 text-[#ffb000]" strokeWidth={1.5} />
      <span className="text-center text-[11px] font-medium leading-tight text-[#f3f0e8]">
        {title}
      </span>
      {subtitle && (
        <span className="mt-0.5 text-[9px] tracking-widest text-[#aaa59b] uppercase">
          {subtitle}
        </span>
      )}
    </motion.div>
  )
}

function Diagram() {
  const nodes = [
    { id: 'clients', x: 100, y: 300, icon: Smartphone, title: 'Clients' },
    { id: 'gateway', x: 260, y: 300, icon: Server, title: 'API Gateway' },
    { id: 'auth', x: 260, y: 140, icon: Lock, title: 'Auth Service' },
    { id: 'userSvc', x: 440, y: 300, icon: User, title: 'User Service' },
    { id: 'orderSvc', x: 600, y: 300, icon: Package, title: 'Order Service' },
    { id: 'notifSvc', x: 760, y: 300, icon: Bell, title: 'Notification Service' },
    { id: 'kafka', x: 920, y: 300, icon: GitBranch, title: 'Event Stream', subtitle: 'Kafka' },
    { id: 'email', x: 1100, y: 200, icon: Mail, title: 'Email Service' },
    { id: 'sms', x: 1100, y: 300, icon: MessageSquare, title: 'SMS Service' },
    { id: 'analytics', x: 1100, y: 400, icon: BarChart2, title: 'Analytics' },
    { id: 'userDb', x: 440, y: 440, icon: Database, title: 'User DB', subtitle: 'PostgreSQL' },
    { id: 'orderDb', x: 600, y: 440, icon: Database, title: 'Order DB', subtitle: 'PostgreSQL' },
    { id: 'queue', x: 760, y: 440, icon: Layers, title: 'Queue', subtitle: 'RabbitMQ' },
    { id: 'monitoring', x: 600, y: 560, icon: LineChart, title: 'Monitoring' },
    { id: 'observability', x: 600, y: 100, icon: Activity, title: 'Observability' },
  ]

  const edges = [
    { d: "M 165 300 L 195 300" }, // clients -> gateway
    { d: "M 260 264 L 260 176" }, // gateway -> auth
    { d: "M 325 300 L 375 300" }, // gateway -> userSvc
    { d: "M 505 300 L 535 300", bidirectional: true }, // userSvc <-> orderSvc
    { d: "M 665 300 L 695 300", bidirectional: true }, // orderSvc <-> notifSvc
    { d: "M 825 300 L 855 300" }, // notifSvc -> kafka
    
    // Kafka to Email, SMS, Analytics
    { d: "M 920 264 V 200 H 1035" }, 
    { d: "M 985 300 L 1035 300" },
    { d: "M 920 336 V 400 H 1035" },
    
    // Services to DBs
    { d: "M 440 336 L 440 404" },
    { d: "M 600 336 L 600 404" },
    { d: "M 760 336 L 760 404" },
    
    // Gateway to Monitoring
    { d: "M 260 336 V 600 H 600 V 596" },
    
    // DBs to Monitoring
    { d: "M 440 476 V 560 H 535" },
    { d: "M 600 476 L 600 524" },
    { d: "M 760 476 V 560 H 665" },
    
    // Services to Observability
    { d: "M 440 264 V 100 H 535" },
    { d: "M 600 264 L 600 136" },
    { d: "M 760 264 V 100 H 665" },
  ]

  const pathVariants: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: { pathLength: 1, opacity: 1, transition: { duration: 1.5, ease: 'easeInOut', delay: 0.5 } }
  }

  return (
    <div className="relative w-[1200px] h-[640px]">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, #f3f0e8 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* SVG Edges */}
      <motion.svg 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="absolute inset-0 z-10 h-full w-full pointer-events-none" 
        viewBox="0 0 1200 640"
      >
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ffb000" opacity="0.6" />
          </marker>
        </defs>
        
        {/* Core Services Box */}
        <motion.rect 
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 0.1, transition: { duration: 1, delay: 0.2 } } }}
          x="355" y="240" width="490" height="120" 
          rx="12" fill="none" stroke="#f3f0e8" strokeWidth="1" strokeDasharray="6 6" 
        />
        <text x="600" y="230" fill="#aaa59b" fontSize="11" fontFamily="monospace" textAnchor="middle" letterSpacing="0.1em" opacity="0.6">
          SERVICES
        </text>

        {edges.map((edge, i) => (
          <motion.path
            key={i}
            variants={pathVariants}
            d={edge.d}
            fill="none"
            stroke="#ffb000"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.6"
            markerEnd="url(#arrow)"
            markerStart={edge.bidirectional ? "url(#arrow)" : undefined}
          />
        ))}
      </motion.svg>

      {/* HTML Nodes */}
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
        className="absolute inset-0 z-20"
      >
        {nodes.map(node => (
          <Node key={node.id} {...node} />
        ))}
      </motion.div>
    </div>
  )
}

export function LandingCtaDiagramWrapper() {
  const [scale, setScale] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect
      // Scale down if container is smaller than 1200px, with some padding
      setScale(Math.min(1, width / 1200))
    })
    
    if (containerRef.current) {
      observer.observe(containerRef.current)
    }
    
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="w-full flex justify-center overflow-hidden">
      <div 
        style={{ 
          transform: `scale(${scale})`, 
          transformOrigin: 'top center',
          width: 1200, 
          height: 640 * scale // Adjust height so it doesn't take up empty space when scaled
        }}
      >
        <div style={{ width: 1200, height: 640 }}>
          <Diagram />
        </div>
      </div>
    </div>
  )
}
