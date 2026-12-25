export type Screen = 'dashboard' | 'workspace' | 'delivery' | 'calendar' | 'studio' | 'approvals' | 'portal' | 'publishing' | 'analytics'

export type ContentStatus =
  | 'Planned'
  | 'In production'
  | 'Internal review'
  | 'Client review'
  | 'Changes requested'
  | 'Approved'
  | 'Ready for handoff'
  | 'Handed off'
  | 'Published'
  | 'Completed'
  | 'External approval recorded'

export type ContentKind = 'Post' | 'Reel' | 'Story' | 'Carousel'

export interface Client {
  id: string
  name: string
  descriptor: string
  initials: string
  color: string
  contact: string
  planLabel: string
  committed: number
}

export interface Comment {
  id: string
  author: string
  initials: string
  role: string
  text: string
  time: string
  tone: 'agency' | 'client'
}

export interface ExternalApproval {
  reviewer: string
  source: 'WhatsApp' | 'Email' | 'Phone' | 'Other'
  decision: 'Approved' | 'Changes requested'
  decisionAt: string
  timeZone: string
  evidence: string
  version: string
}

export type PublishingState = 'Scheduled' | 'Published' | 'Failed' | 'Manually handed off'

export interface PublishingRecord {
  id: string
  contentId: string
  version: string
  state: PublishingState
  scheduledAt?: string
  publishedAt?: string
  failedAt?: string
  publicationUrl?: string
  failureMessage?: string
  retryable?: boolean
  attempt: number
  handoffNote?: string
}

export interface MetricDatum {
  key: string
  label: string
  value: number
  unit?: 'count' | 'percent' | 'seconds'
  scope: 'account' | 'content'
  definition: string
  sourceMetric: string
}

export interface MetricObservation {
  observationDate: string
  metricKey: string
  metricLabel: string
  value: number
  platform: string
  source: string
  sourceStatus: 'Simulated provider-shaped data' | 'Manual screenshot evidence placeholder'
  reportingStart: string
  reportingEnd: string
  contentId?: string
  clientId: string
}

export interface AnalyticsSnapshot {
  id: string
  scope: 'account' | 'content'
  clientId: string
  contentId?: string
  platform: string
  campaign: string
  reportingStart: string
  reportingEnd: string
  collectedAt: string
  sourceStatus: 'Simulated provider-shaped data' | 'Manual screenshot evidence placeholder'
  metrics: MetricDatum[]
  observations: MetricObservation[]
  evidencePlaceholder?: string
}

export interface DemoConnection {
  clientId: string
  platform: string
  label: string
  status: 'Not connected · demo only'
  verification: 'Not verified'
}

export interface ContentItem {
  id: string
  clientId: string
  title: string
  channel: string
  kind: ContentKind
  date: string
  time: string
  owner: string
  ownerInitials: string
  status: ContentStatus
  caption: string
  brief: string
  palette: string
  artwork: 'botanical' | 'coffee' | 'product' | 'travel' | 'portrait'
  versions: string[]
  comments: Comment[]
  approvalVersion?: string
  externalApproval?: ExternalApproval
}
