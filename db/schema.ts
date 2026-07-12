import { sqliteTable, text, integer, real } from 'drizzle-orm/sqlite-core'

// ─── Sites ───────────────────────────────────────────────────────────────────

export const sites = sqliteTable('sites', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  location: text('location').notNull(),
  vigilUrl: text('vigil_url').notNull().default('http://localhost:8080'),
  status: text('status').notNull().default('pending'), // 'live' | 'pending'
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Users ────────────────────────────────────────────────────────────────────

export const users = sqliteTable('users', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  role: text('role').notNull().default('fm_ops'), // 'fm_admin'|'fm_ops'|'security'|'executive'|'compliance'
  phone: text('phone'),
  whatsapp: text('whatsapp'),
  sitesAccess: text('sites_access').notNull().default('all'), // 'all' | comma-sep site ids
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Vendors ──────────────────────────────────────────────────────────────────

export const vendors = sqliteTable('vendors', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  name: text('name').notNull(),
  phone: text('phone'),
  email: text('email'),
  slaScore: real('sla_score').default(100),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Contracts ───────────────────────────────────────────────────────────────

export const contracts = sqliteTable('contracts', {
  id: text('id').primaryKey(),
  vendorId: text('vendor_id').notNull(),
  siteId: text('site_id').notNull(),
  contractNumber: text('contract_number').notNull(),
  assetsCovered: text('assets_covered').notNull(), // JSON array of asset ids
  slaTerms: text('sla_terms').notNull(), // JSON: { responseHours, maintenanceFreq, uptimePct }
  startDate: integer('start_date', { mode: 'timestamp' }).notNull(),
  endDate: integer('end_date', { mode: 'timestamp' }).notNull(),
  contactName: text('contact_name'),
  contactPhone: text('contact_phone'),
  contactEmail: text('contact_email'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Assets ───────────────────────────────────────────────────────────────────

export const assets = sqliteTable('assets', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  name: text('name').notNull(),
  type: text('type').notNull(), // 'cctv'|'lift'|'hvac'|'electrical'|'networking'|'access_control'|'iot'
  floor: text('floor'),
  locationCoords: text('location_coords'), // JSON: { x, y, z } for 3D view
  vendorId: text('vendor_id'),
  contractId: text('contract_id'),
  lastMaintenance: integer('last_maintenance', { mode: 'timestamp' }),
  status: text('status').notNull().default('online'), // 'online'|'offline'|'warning'|'fault'
  vigilCameraId: text('vigil_camera_id'), // links to Vigil camera if CCTV asset
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Tickets ──────────────────────────────────────────────────────────────────

export const tickets = sqliteTable('tickets', {
  id: text('id').primaryKey(), // INC-YYYY-NNNN
  siteId: text('site_id').notNull(),
  assetId: text('asset_id'),
  assetName: text('asset_name').notNull(),
  assetType: text('asset_type').notNull(),
  source: text('source').notNull().default('manual'), // 'auto'|'manual'
  sourceSystem: text('source_system'), // 'vigil'|'iot'|'networking'|'access_control'
  raisedAt: integer('raised_at', { mode: 'timestamp' }).notNull(),
  raisedBy: text('raised_by'), // user id or 'system'
  assignedTo: text('assigned_to'), // user id
  vendorId: text('vendor_id'),
  status: text('status').notNull().default('open'), // 'open'|'assigned'|'in_progress'|'pending_parts'|'resolved'|'closed'
  severity: text('severity').notNull().default('medium'), // 'critical'|'high'|'medium'|'low'
  description: text('description').notNull(),
  actionNotes: text('action_notes'),
  eta: integer('eta', { mode: 'timestamp' }),
  slaDeadline: integer('sla_deadline', { mode: 'timestamp' }),
  resolvedAt: integer('resolved_at', { mode: 'timestamp' }),
  isoClause: text('iso_clause'),
  vigilClipUrl: text('vigil_clip_url'),
  evidenceUrls: text('evidence_urls'), // JSON array
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

export const ticketTimeline = sqliteTable('ticket_timeline', {
  id: text('id').primaryKey(),
  ticketId: text('ticket_id').notNull(),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  type: text('type').notNull().default('manual'), // 'auto'|'manual'
  actor: text('actor').notNull(), // 'system' or user name
  content: text('content').notNull(),
})

// ─── Alert Routing Rules ──────────────────────────────────────────────────────

export const alertRoutingRules = sqliteTable('alert_routing_rules', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  alertType: text('alert_type').notNull(), // 'camera_offline'|'tailgating'|'voltage_anomaly'|etc
  severity: text('severity').notNull(), // 'critical'|'high'|'medium'
  emailRecipients: text('email_recipients'), // JSON array of user ids
  waRecipients: text('wa_recipients'),       // JSON array of user ids
  callRecipients: text('call_recipients'),   // JSON array of user ids
  escalationMins: integer('escalation_mins').default(30),
  escalationTo: text('escalation_to'),       // user id
  callHoursStart: integer('call_hours_start').default(7),  // hour 0-23
  callHoursEnd: integer('call_hours_end').default(22),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

// ─── Compliance ───────────────────────────────────────────────────────────────

export const complianceStandards = sqliteTable('compliance_standards', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  standardName: text('standard_name').notNull(), // 'ISO_27001'|'ISO_45001'|'ISO_41001'|'ISO_22301'|'LEED'
  active: integer('active', { mode: 'boolean' }).notNull().default(true),
  targetScore: real('target_score').default(100),
  currentScore: real('current_score').default(0),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

export const complianceMappings = sqliteTable('compliance_mappings', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  incidentType: text('incident_type').notNull(),
  standardId: text('standard_id').notNull(),
  clause: text('clause').notNull(),
  severity: text('severity').notNull().default('high'),
  notifyChannels: text('notify_channels'), // JSON: { email: bool, whatsapp: bool, call: bool }
  autoEvidence: integer('auto_evidence', { mode: 'boolean' }).default(true),
  includeInReports: text('include_in_reports'), // JSON array: ['daily','monthly','yearly']
})

export const complianceEvidence = sqliteTable('compliance_evidence', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  mappingId: text('mapping_id').notNull(),
  ticketId: text('ticket_id'),
  timestamp: integer('timestamp', { mode: 'timestamp' }).notNull(),
  incidentType: text('incident_type').notNull(),
  clause: text('clause').notNull(),
  standardName: text('standard_name').notNull(),
  clipUrl: text('clip_url'),
  evidenceUrls: text('evidence_urls'), // JSON array
  status: text('status').notNull().default('open'), // 'open'|'resolved'
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

export const correctiveActions = sqliteTable('corrective_actions', {
  id: text('id').primaryKey(),
  evidenceId: text('evidence_id').notNull(),
  siteId: text('site_id').notNull(),
  description: text('description').notNull(),
  dueDate: integer('due_date', { mode: 'timestamp' }),
  status: text('status').notNull().default('open'),
  assignedTo: text('assigned_to'),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})

export const reportSchedules = sqliteTable('report_schedules', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  type: text('type').notNull(), // 'daily_ops'|'weekly_summary'|'monthly_iso'|'yearly_audit'|'savings'
  cadence: text('cadence').notNull(), // cron expression
  recipients: text('recipients').notNull(), // JSON array of user ids
  channels: text('channels').notNull(), // JSON: { email: bool, whatsapp: bool }
  lastSentAt: integer('last_sent_at', { mode: 'timestamp' }),
  active: integer('active', { mode: 'boolean' }).default(true),
})

export const leedScores = sqliteTable('leed_scores', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  category: text('category').notNull(), // 'energy'|'indoor_env'|'sites'|'water'|'materials'|'innovation'
  score: real('score').default(0),
  maxScore: real('max_score').notNull(),
  inputs: text('inputs'), // JSON: manual + auto inputs
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull(),
})

// ─── Savings ──────────────────────────────────────────────────────────────────

export const savingsBaseline = sqliteTable('savings_baseline', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  category: text('category').notNull(), // 'cctv'|'maintenance'|'compliance'|'energy'|'vendor_sla'
  metricName: text('metric_name').notNull(),
  baselineValue: real('baseline_value').notNull(),
  unit: text('unit').notNull(), // 'inr'|'hours'|'count'|'kwh'
  setAt: integer('set_at', { mode: 'timestamp' }).notNull(),
})

export const savingsActuals = sqliteTable('savings_actuals', {
  id: text('id').primaryKey(),
  siteId: text('site_id').notNull(),
  category: text('category').notNull(),
  metricName: text('metric_name').notNull(),
  value: real('value').notNull(),
  unit: text('unit').notNull(),
  period: text('period').notNull(), // 'YYYY-MM'
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull(),
})
