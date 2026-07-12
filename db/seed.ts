import { db } from './index'
import { sites, users, vendors, contracts, assets, tickets, ticketTimeline, alertRoutingRules, complianceStandards, complianceMappings, savingsBaseline, leedScores, reportSchedules } from './schema'

console.log('🌱 Seeding VantageOS database…')

// ─── Sites ────────────────────────────────────────────────────────────────────
db.insert(sites).values([
  { id: 'kg360', name: 'KG 360', location: 'Chennai, TN', vigilUrl: 'http://localhost:8080', status: 'live', createdAt: new Date() },
  { id: 'rmz',   name: 'RMZ Millenia', location: 'Chennai, TN', vigilUrl: '', status: 'pending', createdAt: new Date() },
]).onConflictDoNothing().run()

// ─── Users ────────────────────────────────────────────────────────────────────
db.insert(users).values([
  { id: 'u1', name: 'Rajesh Kumar',   email: 'admin@cbre.com',      role: 'fm_admin',   phone: '+919876543210', whatsapp: '+919876543210', sitesAccess: 'all', createdAt: new Date() },
  { id: 'u2', name: 'Priya Nair',     email: 'ops@cbre.com',         role: 'fm_ops',     phone: '+919876543211', whatsapp: '+919876543211', sitesAccess: 'kg360', createdAt: new Date() },
  { id: 'u3', name: 'Arjun Singh',    email: 'security@cbre.com',    role: 'security',   phone: '+919876543212', whatsapp: '+919876543212', sitesAccess: 'kg360', createdAt: new Date() },
  { id: 'u4', name: 'Sunita Mehta',   email: 'exec@cbre.com',        role: 'executive',  phone: '+919876543213', whatsapp: '+919876543213', sitesAccess: 'all', createdAt: new Date() },
  { id: 'u5', name: 'Deepak Sharma',  email: 'compliance@cbre.com',  role: 'compliance', phone: '+919876543214', whatsapp: '+919876543214', sitesAccess: 'kg360', createdAt: new Date() },
]).onConflictDoNothing().run()

// ─── Vendors ──────────────────────────────────────────────────────────────────
db.insert(vendors).values([
  { id: 'v1', siteId: 'kg360', name: 'OTIS Elevators India',  phone: '+914422334455', email: 'service.chennai@otis.com',         slaScore: 78.5, createdAt: new Date() },
  { id: 'v2', siteId: 'kg360', name: 'Halonix CCTV Services', phone: '+914422334456', email: 'support@halonixcctv.in',            slaScore: 91.2, createdAt: new Date() },
  { id: 'v3', siteId: 'kg360', name: 'Carrier HVAC India',    phone: '+914422334457', email: 'facilities@carrierindia.com',       slaScore: 95.0, createdAt: new Date() },
  { id: 'v4', siteId: 'kg360', name: 'Nettech Solutions',     phone: '+914422334458', email: 'support@nettechsolutions.in',       slaScore: 88.7, createdAt: new Date() },
]).onConflictDoNothing().run()

// ─── Contracts ───────────────────────────────────────────────────────────────
db.insert(contracts).values([
  {
    id: 'c1', vendorId: 'v1', siteId: 'kg360',
    contractNumber: 'CBRE-KG360-OTIS-2025-001',
    assetsCovered: JSON.stringify(['lift-1', 'lift-2', 'lift-3']),
    slaTerms: JSON.stringify({ responseHours: 4, maintenanceFreqPerYear: 12, uptimePct: 99.0 }),
    startDate: new Date('2025-01-01'), endDate: new Date('2027-12-31'),
    contactName: 'Venkat Krishnamurthy', contactPhone: '+919944112233', contactEmail: 'vkrishnamurthy@otis.com',
    createdAt: new Date(),
  },
  {
    id: 'c2', vendorId: 'v2', siteId: 'kg360',
    contractNumber: 'CBRE-KG360-CCTV-2025-002',
    assetsCovered: JSON.stringify(['cam-01','cam-02','cam-03','cam-04','cam-05','cam-06','cam-07','cam-08','cam-09','cam-10','cam-11','cam-12']),
    slaTerms: JSON.stringify({ responseHours: 2, maintenanceFreqPerYear: 4, uptimePct: 99.5 }),
    startDate: new Date('2025-01-01'), endDate: new Date('2026-12-31'),
    contactName: 'Anand Krishnan', contactPhone: '+919944556677', contactEmail: 'akrishnan@halonixcctv.in',
    createdAt: new Date(),
  },
]).onConflictDoNothing().run()

// ─── Assets ───────────────────────────────────────────────────────────────────
db.insert(assets).values([
  { id: 'lift-1', siteId: 'kg360', name: 'Lift 1',  type: 'lift', floor: 'G', vendorId: 'v1', contractId: 'c1', status: 'warning', locationCoords: JSON.stringify({ x: -5, y: 0, z: 2 }), createdAt: new Date() },
  { id: 'lift-2', siteId: 'kg360', name: 'Lift 2',  type: 'lift', floor: 'G', vendorId: 'v1', contractId: 'c1', status: 'online',  locationCoords: JSON.stringify({ x: -3, y: 0, z: 2 }), createdAt: new Date() },
  { id: 'lift-3', siteId: 'kg360', name: 'Lift 3',  type: 'lift', floor: 'G', vendorId: 'v1', contractId: 'c1', status: 'online',  locationCoords: JSON.stringify({ x: -1, y: 0, z: 2 }), createdAt: new Date() },
  { id: 'cam-01', siteId: 'kg360', name: 'CAM-01 Main Lobby',    type: 'cctv', floor: 'G',  vigilCameraId: 'cam-01', vendorId: 'v2', contractId: 'c2', status: 'online',  createdAt: new Date() },
  { id: 'cam-02', siteId: 'kg360', name: 'CAM-02 Lift Lobby',    type: 'cctv', floor: 'G',  vigilCameraId: 'cam-02', vendorId: 'v2', contractId: 'c2', status: 'online',  createdAt: new Date() },
  { id: 'cam-03', siteId: 'kg360', name: 'CAM-03 Lift Interior', type: 'cctv', floor: 'G',  vigilCameraId: 'cam-03', vendorId: 'v2', contractId: 'c2', status: 'online',  createdAt: new Date() },
  { id: 'cam-08', siteId: 'kg360', name: 'CAM-08 Stairwell B',   type: 'cctv', floor: '3',  vigilCameraId: 'cam-08', vendorId: 'v2', contractId: 'c2', status: 'offline', createdAt: new Date() },
]).onConflictDoNothing().run()

// ─── Demo Tickets ──────────────────────────────────────────────────────────────
const now = new Date()
const minus = (h: number) => new Date(Date.now() - h * 3600000)

db.insert(tickets).values([
  {
    id: 'INC-2026-0044', siteId: 'kg360', assetId: 'lift-1', assetName: 'Lift 1', assetType: 'lift',
    source: 'auto', sourceSystem: 'iot', raisedAt: minus(2), raisedBy: 'system',
    vendorId: 'v1', status: 'in_progress', severity: 'critical',
    description: 'Power monitor PWR-Lift1 reporting 18V — below 20V warning threshold. OTIS contract SLA requires 4-hour response.',
    slaDeadline: minus(-2), isoClause: 'ISO 45001 §8.2', createdAt: minus(2),
  },
  {
    id: 'INC-2026-0043', siteId: 'kg360', assetId: 'cam-08', assetName: 'CAM-08 Stairwell B', assetType: 'cctv',
    source: 'auto', sourceSystem: 'vigil', raisedAt: minus(7), raisedBy: 'system',
    vendorId: 'v2', status: 'assigned', severity: 'high',
    description: 'Camera CAM-08 (Stairwell B, Floor 3) offline for 7+ hours. No frames received via WebSocket. Halonix CCTV SLA requires 2-hour response.',
    slaDeadline: minus(-5), isoClause: 'ISO 27001 §A.11.1.2', createdAt: minus(7),
  },
  {
    id: 'INC-2026-0042', siteId: 'kg360', assetId: 'lift-1', assetName: 'Lift 1', assetType: 'lift',
    source: 'auto', sourceSystem: 'iot', raisedAt: minus(72), raisedBy: 'system',
    vendorId: 'v1', status: 'resolved', severity: 'medium',
    description: 'Lift 1 door sensor intermittent — door held open >45s twice on Floor 2.',
    resolvedAt: minus(68), isoClause: 'ISO 45001 §9.1.1', createdAt: minus(72),
  },
]).onConflictDoNothing().run()

// ─── Ticket Timeline ──────────────────────────────────────────────────────────
db.insert(ticketTimeline).values([
  { id: 'tl-001', ticketId: 'INC-2026-0044', timestamp: minus(2), type: 'auto', actor: 'system', content: 'Alert triggered: PWR-Lift1 voltage 18V (threshold 20V). Ticket auto-created.' },
  { id: 'tl-002', ticketId: 'INC-2026-0044', timestamp: minus(1.9), type: 'auto', actor: 'system', content: 'Notification sent: Email → Rajesh Kumar, WhatsApp → Priya Nair, Call → Rajesh Kumar (critical alert)' },
  { id: 'tl-003', ticketId: 'INC-2026-0044', timestamp: minus(1.8), type: 'auto', actor: 'system', content: 'OTIS contract SLA breach clock started: 4-hour response required by 16:15 IST.' },
  { id: 'tl-004', ticketId: 'INC-2026-0044', timestamp: minus(1.5), type: 'manual', actor: 'Rajesh Kumar', content: 'Called OTIS service line. Technician Venkat K. dispatched from Perambur depot. ETA 45 mins.' },
  { id: 'tl-005', ticketId: 'INC-2026-0044', timestamp: minus(0.5), type: 'manual', actor: 'Priya Nair', content: 'Technician on site. Diagnosed faulty voltage regulator in Lift 1 MCP panel. Waiting for replacement part from OTIS warehouse.' },
]).onConflictDoNothing().run()

// ─── Alert Routing Rules ──────────────────────────────────────────────────────
db.insert(alertRoutingRules).values([
  { id: 'arr-1', siteId: 'kg360', alertType: 'voltage_anomaly', severity: 'critical', emailRecipients: JSON.stringify(['u1','u2']), waRecipients: JSON.stringify(['u1','u2']), callRecipients: JSON.stringify(['u1']), escalationMins: 30, escalationTo: 'u4', callHoursStart: 7, callHoursEnd: 22, createdAt: new Date() },
  { id: 'arr-2', siteId: 'kg360', alertType: 'camera_offline', severity: 'high', emailRecipients: JSON.stringify(['u1','u3']), waRecipients: JSON.stringify(['u3']), callRecipients: JSON.stringify([]), escalationMins: 60, escalationTo: 'u1', callHoursStart: 7, callHoursEnd: 22, createdAt: new Date() },
  { id: 'arr-3', siteId: 'kg360', alertType: 'tailgating', severity: 'high', emailRecipients: JSON.stringify(['u3']), waRecipients: JSON.stringify(['u3']), callRecipients: JSON.stringify(['u3']), escalationMins: 15, escalationTo: 'u1', callHoursStart: 0, callHoursEnd: 23, createdAt: new Date() },
]).onConflictDoNothing().run()

// ─── Compliance Standards ─────────────────────────────────────────────────────
db.insert(complianceStandards).values([
  { id: 'std-1', siteId: 'kg360', standardName: 'ISO_27001', active: true, targetScore: 100, currentScore: 87, updatedAt: new Date() },
  { id: 'std-2', siteId: 'kg360', standardName: 'ISO_45001', active: true, targetScore: 100, currentScore: 94, updatedAt: new Date() },
  { id: 'std-3', siteId: 'kg360', standardName: 'ISO_41001', active: true, targetScore: 100, currentScore: 78, updatedAt: new Date() },
  { id: 'std-4', siteId: 'kg360', standardName: 'ISO_22301', active: true, targetScore: 100, currentScore: 82, updatedAt: new Date() },
  { id: 'std-5', siteId: 'kg360', standardName: 'LEED', active: true, targetScore: 80, currentScore: 62, updatedAt: new Date() },
]).onConflictDoNothing().run()

// ─── Compliance Mappings ──────────────────────────────────────────────────────
db.insert(complianceMappings).values([
  { id: 'cm-1', siteId: 'kg360', incidentType: 'tailgating',           standardId: 'std-1', clause: 'ISO 27001 §A.11.1.2', severity: 'high',     notifyChannels: JSON.stringify({ email: true, whatsapp: true, call: false }), autoEvidence: true, includeInReports: JSON.stringify(['daily','monthly','yearly']) },
  { id: 'cm-2', siteId: 'kg360', incidentType: 'camera_offline',       standardId: 'std-1', clause: 'ISO 27001 §A.11.1.2', severity: 'high',     notifyChannels: JSON.stringify({ email: true, whatsapp: false, call: false }), autoEvidence: true, includeInReports: JSON.stringify(['daily','monthly']) },
  { id: 'cm-3', siteId: 'kg360', incidentType: 'lift_voltage_anomaly', standardId: 'std-2', clause: 'ISO 45001 §8.2',      severity: 'critical', notifyChannels: JSON.stringify({ email: true, whatsapp: true, call: true }),  autoEvidence: true, includeInReports: JSON.stringify(['daily','monthly','yearly']) },
  { id: 'cm-4', siteId: 'kg360', incidentType: 'denied_badge_access',  standardId: 'std-1', clause: 'ISO 27001 §A.9.1.1', severity: 'medium',   notifyChannels: JSON.stringify({ email: true, whatsapp: false, call: false }), autoEvidence: true, includeInReports: JSON.stringify(['daily','monthly']) },
  { id: 'cm-5', siteId: 'kg360', incidentType: 'fire_exit_blocked',    standardId: 'std-2', clause: 'ISO 45001 §8.1.2',   severity: 'critical', notifyChannels: JSON.stringify({ email: true, whatsapp: true, call: true }),  autoEvidence: true, includeInReports: JSON.stringify(['daily','monthly','yearly']) },
]).onConflictDoNothing().run()

// ─── LEED Scores ──────────────────────────────────────────────────────────────
db.insert(leedScores).values([
  { id: 'leed-1', siteId: 'kg360', category: 'energy',      score: 20, maxScore: 35, updatedAt: new Date() },
  { id: 'leed-2', siteId: 'kg360', category: 'indoor_env',  score: 14, maxScore: 15, updatedAt: new Date() },
  { id: 'leed-3', siteId: 'kg360', category: 'sites',       score: 10, maxScore: 10, updatedAt: new Date() },
  { id: 'leed-4', siteId: 'kg360', category: 'water',       score: 8,  maxScore: 10, updatedAt: new Date() },
  { id: 'leed-5', siteId: 'kg360', category: 'materials',   score: 6,  maxScore: 10, updatedAt: new Date() },
  { id: 'leed-6', siteId: 'kg360', category: 'innovation',  score: 4,  maxScore: 6,  updatedAt: new Date() },
]).onConflictDoNothing().run()

// ─── Savings Baseline ─────────────────────────────────────────────────────────
db.insert(savingsBaseline).values([
  { id: 'sb-1', siteId: 'kg360', category: 'cctv',        metricName: 'security_guards_cost_monthly', baselineValue: 360000, unit: 'inr', setAt: new Date('2026-01-01') },
  { id: 'sb-2', siteId: 'kg360', category: 'maintenance', metricName: 'reactive_repair_cost_monthly', baselineValue: 125000, unit: 'inr', setAt: new Date('2026-01-01') },
  { id: 'sb-3', siteId: 'kg360', category: 'compliance',  metricName: 'manual_compliance_hours_monthly', baselineValue: 120, unit: 'hours', setAt: new Date('2026-01-01') },
  { id: 'sb-4', siteId: 'kg360', category: 'energy',      metricName: 'monthly_energy_kwh', baselineValue: 48000, unit: 'kwh', setAt: new Date('2026-01-01') },
]).onConflictDoNothing().run()

// ─── Report Schedules ─────────────────────────────────────────────────────────
db.insert(reportSchedules).values([
  { id: 'rs-1', siteId: 'kg360', type: 'daily_ops',    cadence: '0 7 * * *',   recipients: JSON.stringify(['u1','u2']), channels: JSON.stringify({ email: true, whatsapp: false }), active: true },
  { id: 'rs-2', siteId: 'kg360', type: 'monthly_iso',  cadence: '0 8 1 * *',   recipients: JSON.stringify(['u1','u4','u5']), channels: JSON.stringify({ email: true, whatsapp: true }), active: true },
  { id: 'rs-3', siteId: 'kg360', type: 'savings',      cadence: '0 8 1 * *',   recipients: JSON.stringify(['u1','u4']), channels: JSON.stringify({ email: true, whatsapp: true }), active: true },
]).onConflictDoNothing().run()

console.log('✅ Seed complete')
