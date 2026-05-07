export interface SubFeature {
  number: string
  label: string
  detail: string
}

export interface FeatureSectionData {
  number: string
  label: string
  heading: string
  description: string
  showcaseKey: string
  subFeatures: SubFeature[]
}

export const FEATURE_SECTIONS: FeatureSectionData[] = [
  {
    number: '1.0',
    label: 'Design',
    heading: 'Build system\narchitectures visually',
    description:
      'Drag and drop servers, databases, caches, queues, and 28 more components onto an infinite canvas. Connect them with typed edges and see your design take shape.',
    showcaseKey: 'design',
    subFeatures: [
      { number: '1.1', label: 'Infinite Canvas', detail: 'Pan, zoom, and build without boundaries. Includes minimap for navigation.' },
      { number: '1.2', label: '32+ Components', detail: 'Servers, databases, caches, queues, load balancers, CDNs, and more.' },
      { number: '1.3', label: 'Typed Connections', detail: 'Sync, async, and streaming edges with labels and color coding.' },
      { number: '1.4', label: 'Group Boundaries', detail: 'Organize components into logical groups like VPCs and availability zones.' },
    ],
  },
  {
    number: '2.0',
    label: 'Schema',
    heading: 'Design your\ndatabase schema',
    description:
      'Model tables, columns, and relationships visually. Generate DDL statements, import SQL, and keep your data model aligned with your architecture.',
    showcaseKey: 'schema',
    subFeatures: [
      { number: '2.1', label: 'Visual Tables', detail: 'Create and edit tables with columns, types, and constraints.' },
      { number: '2.2', label: 'Relationships', detail: 'Draw one-to-one, one-to-many, and many-to-many relationships between tables.' },
      { number: '2.3', label: 'DDL Generation', detail: 'Export your schema as PostgreSQL, MySQL, or SQLite DDL statements.' },
      { number: '2.4', label: 'SQL Import', detail: 'Paste existing CREATE TABLE statements and visualize them instantly.' },
    ],
  },
  {
    number: '3.0',
    label: 'Estimate',
    heading: 'Run back-of-envelope\ncalculations',
    description:
      'Estimate QPS, storage, bandwidth, and more with built-in presets. Show interviewers you can reason about scale with structured calculations.',
    showcaseKey: 'estimate',
    subFeatures: [
      { number: '3.1', label: 'Built-in Presets', detail: 'Start with common scenarios like social media feeds, chat apps, and URL shorteners.' },
      { number: '3.2', label: 'Custom Formulas', detail: 'Define your own variables and calculations for any estimation scenario.' },
      { number: '3.3', label: 'Live Summary', detail: 'See computed results update in real-time as you adjust your inputs.' },
    ],
  },
  {
    number: '4.0',
    label: 'Analyze',
    heading: 'Get instant\ndesign feedback',
    description:
      'A rule-based analysis engine scans your architecture for common issues — missing caches, single points of failure, orphaned components — before your interviewer spots them.',
    showcaseKey: 'analyze',
    subFeatures: [
      { number: '4.1', label: 'Rule Engine', detail: 'Automated checks for 15+ common system design anti-patterns.' },
      { number: '4.2', label: 'Best Practices', detail: 'Suggestions based on industry-standard architecture patterns.' },
      { number: '4.3', label: 'Actionable Fixes', detail: 'Each warning includes a clear recommendation for improvement.' },
    ],
  },
  {
    number: '5.0',
    label: 'Export',
    heading: 'Export and share\nyour designs',
    description:
      'Download your architecture diagrams as PNG, SVG, or PDF. Save projects to JSON for later. Share your designs with teammates or bring them to your next interview.',
    showcaseKey: 'export',
    subFeatures: [
      { number: '5.1', label: 'PNG & SVG', detail: 'High-resolution image exports for presentations and documentation.' },
      { number: '5.2', label: 'PDF Export', detail: 'Print-ready PDF output with your full architecture diagram.' },
      { number: '5.3', label: 'JSON Persistence', detail: 'Save and load projects locally. All data stays in your browser via IndexedDB.' },
    ],
  },
]
