import { useState, useEffect, useCallback } from "react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ComposedChart
} from "recharts";
import {
  LayoutDashboard, Activity, Phone, Users, GitBranch, Megaphone, Mail,
  MessageSquare, Star, BarChart2, Brain, Calendar, Settings, Building2,
  CreditCard, Code2, Bell, Search, ChevronDown, TrendingUp, TrendingDown,
  Filter, Download, RefreshCw, Plus, Clock, CheckCircle, XCircle,
  AlertTriangle, Zap, Monitor, Database, Shield, FileText, ChevronRight,
  Menu, X, LogOut, MoreHorizontal, PhoneCall, PhoneMissed, MessageCircle,
  UserCheck, AlertCircle, ArrowUpRight, ArrowDownRight, Headphones,
  Eye, Hash, Globe, ChevronLeft, Radio, Send, Target, Layers, Inbox
} from "lucide-react";

// ─── Color constants ───────────────────────────────────────────────────────────
const C = {
  blue: "#0066CC",
  blueMid: "#2280D8",
  blueLight: "#3399FF",
  green: "#00C17C",
  red: "#FF4757",
  amber: "#FFB800",
  purple: "#8B5CF6",
  teal: "#00D4D4",
  cardBg: "rgba(10, 18, 38, 0.82)",
  cardBorder: "rgba(0, 102, 204, 0.2)",
  sidebarBg: "#07101E",
};

const glass: React.CSSProperties = {
  background: C.cardBg,
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  border: `1px solid ${C.cardBorder}`,
  borderRadius: "12px",
};

const mono = { fontFamily: "'JetBrains Mono', monospace" };

// ─── Mock data ─────────────────────────────────────────────────────────────────
const weekData = [
  { day: "Mon", inbound: 1243, outbound: 456, abandoned: 89, sla: 94.2 },
  { day: "Tue", inbound: 1567, outbound: 523, abandoned: 112, sla: 91.8 },
  { day: "Wed", inbound: 1389, outbound: 612, abandoned: 95, sla: 95.6 },
  { day: "Thu", inbound: 1702, outbound: 489, abandoned: 134, sla: 89.3 },
  { day: "Fri", inbound: 1834, outbound: 678, abandoned: 156, sla: 87.1 },
  { day: "Sat", inbound: 892, outbound: 234, abandoned: 67, sla: 96.4 },
  { day: "Sun", inbound: 634, outbound: 178, abandoned: 45, sla: 98.1 },
];

const hourlyData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, "0")}:00`,
  calls: Math.max(0, Math.round(280 * Math.sin(((i - 9) * Math.PI) / 12) + 60 + Math.random() * 40)),
  abandoned: Math.max(0, Math.round(20 * Math.sin(((i - 9) * Math.PI) / 12) + 5)),
}));

const dispositionData = [
  { name: "Resolved", value: 62, color: C.green },
  { name: "Escalated", value: 15, color: C.blue },
  { name: "Callback", value: 12, color: C.amber },
  { name: "Abandoned", value: 8, color: C.red },
  { name: "Transferred", value: 3, color: C.purple },
];

const agentsData = [
  { name: "Sarah Chen", handled: 124, avgHandle: "4:23", csat: 4.8, sla: 98.2, status: "available", utilization: 87 },
  { name: "Marcus Webb", handled: 118, avgHandle: "5:12", csat: 4.6, sla: 95.1, status: "on-call", utilization: 92 },
  { name: "Priya Patel", handled: 132, avgHandle: "3:58", csat: 4.9, sla: 99.1, status: "available", utilization: 78 },
  { name: "James O'Brien", handled: 97, avgHandle: "6:34", csat: 4.2, sla: 88.4, status: "break", utilization: 65 },
  { name: "Aisha Nakamura", handled: 145, avgHandle: "4:01", csat: 4.7, sla: 97.3, status: "on-call", utilization: 95 },
  { name: "Carlos Rivera", handled: 89, avgHandle: "7:15", csat: 3.9, sla: 82.6, status: "training", utilization: 45 },
  { name: "Emily Stone", handled: 138, avgHandle: "4:45", csat: 4.5, sla: 93.8, status: "available", utilization: 88 },
  { name: "Devon Harris", handled: 104, avgHandle: "5:30", csat: 4.3, sla: 91.2, status: "on-call", utilization: 91 },
];

const queuesData = [
  { queue: "General Support", waiting: 12, handling: 45, avgWait: "1:23", sla: 94.2, abandoned: 8, agents: 18 },
  { queue: "Technical Help", waiting: 5, handling: 22, avgWait: "0:47", sla: 97.8, abandoned: 2, agents: 10 },
  { queue: "Billing & Accounts", waiting: 18, handling: 31, avgWait: "2:15", sla: 82.3, abandoned: 14, agents: 12 },
  { queue: "Sales - Inbound", waiting: 3, handling: 19, avgWait: "0:32", sla: 99.1, abandoned: 1, agents: 8 },
  { queue: "Enterprise VIP", waiting: 0, handling: 7, avgWait: "0:12", sla: 100, abandoned: 0, agents: 4 },
  { queue: "Complaints", waiting: 24, handling: 16, avgWait: "3:48", sla: 68.4, abandoned: 21, agents: 7 },
];

const agentSkillsData = [
  { skill: "Product Knowledge", Sarah: 90, Marcus: 75, Priya: 95 },
  { skill: "Communication", Sarah: 95, Marcus: 88, Priya: 92 },
  { skill: "Technical", Sarah: 70, Marcus: 85, Priya: 80 },
  { skill: "Empathy", Sarah: 98, Marcus: 82, Priya: 90 },
  { skill: "Speed", Sarah: 78, Marcus: 72, Priya: 88 },
  { skill: "Resolution", Sarah: 92, Marcus: 79, Priya: 94 },
];

const aiInsights = [
  {
    type: "critical",
    title: "SLA Breach Predicted",
    description: "Billing queue projected to breach SLA target in 18 minutes based on current arrival rate (+34% above forecast).",
    action: "Add 3 agents from General Support",
    confidence: 92,
    impact: "High",
  },
  {
    type: "warning",
    title: "Agent Burnout Risk Detected",
    description: "Marcus Webb and Devon Harris show occupancy >95% for 4+ consecutive hours. Historical correlation with quality drop.",
    action: "Schedule mandatory 15-min break",
    confidence: 87,
    impact: "Medium",
  },
  {
    type: "opportunity",
    title: "Self-Service Deflection Opportunity",
    description: "23% of inbound calls (312 today) are password reset requests — all resolvable via IVR or chatbot automation.",
    action: "Enable automated password reset flow",
    confidence: 96,
    impact: "High",
  },
  {
    type: "info",
    title: "Peak Traffic Incoming",
    description: "Tuesday 14:00–16:00 consistently shows +28% volume spike. Today forecast: 487 calls in 2-hr window.",
    action: "Pre-schedule 4 additional agents",
    confidence: 79,
    impact: "Medium",
  },
];

const sentimentData = [
  { time: "08:00", positive: 68, neutral: 22, negative: 10 },
  { time: "09:00", positive: 72, neutral: 20, negative: 8 },
  { time: "10:00", positive: 65, neutral: 25, negative: 10 },
  { time: "11:00", positive: 58, neutral: 28, negative: 14 },
  { time: "12:00", positive: 61, neutral: 26, negative: 13 },
  { time: "13:00", positive: 70, neutral: 22, negative: 8 },
  { time: "14:00", positive: 55, neutral: 30, negative: 15 },
  { time: "15:00", positive: 62, neutral: 24, negative: 14 },
];

const tenantsData = [
  { name: "Acme Corporation", agents: 142, calls: "12,445", sla: 96.2, plan: "Enterprise", status: "active", mrr: "$18,400" },
  { name: "GlobalTech Ltd", agents: 87, calls: "8,231", sla: 94.8, plan: "Business", status: "active", mrr: "$9,600" },
  { name: "Nexus Financial", agents: 203, calls: "18,902", sla: 97.1, plan: "Enterprise+", status: "active", mrr: "$28,200" },
  { name: "RetailPro Inc", agents: 56, calls: "5,102", sla: 91.3, plan: "Business", status: "warning", mrr: "$5,800" },
  { name: "CityHealth Systems", agents: 312, calls: "24,112", sla: 98.4, plan: "Enterprise+", status: "active", mrr: "$41,500" },
  { name: "StartupX", agents: 12, calls: "890", sla: 88.2, plan: "Starter", status: "trial", mrr: "$0" },
];

const liveAgents = [
  { name: "Sarah C.", status: "on-call", duration: "4:32", queue: "General", csat: 4.8 },
  { name: "Marcus W.", status: "on-call", duration: "2:15", queue: "Technical", csat: 4.6 },
  { name: "Priya P.", status: "available", duration: "—", queue: "—", csat: 4.9 },
  { name: "James O.", status: "break", duration: "8:12", queue: "—", csat: 4.2 },
  { name: "Aisha N.", status: "on-call", duration: "6:44", queue: "Billing", csat: 4.7 },
  { name: "Carlos R.", status: "training", duration: "22:03", queue: "—", csat: 3.9 },
  { name: "Emily S.", status: "available", duration: "—", queue: "—", csat: 4.5 },
  { name: "Devon H.", status: "on-call", duration: "1:08", queue: "VIP", csat: 4.3 },
  { name: "Rosa M.", status: "available", duration: "—", queue: "—", csat: 4.6 },
  { name: "Liam T.", status: "on-call", duration: "3:55", queue: "Sales", csat: 4.4 },
  { name: "Nadia K.", status: "break", duration: "5:20", queue: "—", csat: 4.7 },
  { name: "Omar S.", status: "available", duration: "—", queue: "—", csat: 4.1 },
];

const campaignData = [
  { name: "Q4 Renewal Drive", type: "Outbound", total: 4500, contacted: 3122, converted: 412, rate: "13.2%", status: "active" },
  { name: "Win-Back 2024", type: "Outbound", total: 2100, contacted: 1845, converted: 187, rate: "10.1%", status: "active" },
  { name: "Product Launch A", type: "Blended", total: 1800, contacted: 923, converted: 201, rate: "21.8%", status: "paused" },
  { name: "Annual Survey", type: "Inbound IVR", total: 5000, contacted: 5000, converted: 2341, rate: "46.8%", status: "completed" },
  { name: "SMB Upsell", type: "Outbound", total: 900, contacted: 344, converted: 67, rate: "19.5%", status: "active" },
];

const emailData = [
  { day: "Mon", sent: 1234, received: 890, resolved: 812, pending: 78 },
  { day: "Tue", sent: 1456, received: 1023, resolved: 945, pending: 78 },
  { day: "Wed", sent: 1123, received: 876, resolved: 800, pending: 76 },
  { day: "Thu", sent: 1678, received: 1234, resolved: 1100, pending: 134 },
  { day: "Fri", sent: 1890, received: 1456, resolved: 1290, pending: 166 },
  { day: "Sat", sent: 423, received: 345, resolved: 310, pending: 35 },
  { day: "Sun", sent: 234, received: 198, resolved: 181, pending: 17 },
];

const systemMetrics = [
  { time: "14:00", cpu: 45, memory: 62, network: 230, latency: 28 },
  { time: "14:10", cpu: 48, memory: 63, network: 245, latency: 31 },
  { time: "14:20", cpu: 52, memory: 65, network: 260, latency: 29 },
  { time: "14:30", cpu: 61, memory: 68, network: 285, latency: 35 },
  { time: "14:40", cpu: 55, memory: 66, network: 270, latency: 32 },
  { time: "14:50", cpu: 49, memory: 64, network: 251, latency: 28 },
  { time: "15:00", cpu: 47, memory: 63, network: 243, latency: 27 },
];

// ─── Navigation config ─────────────────────────────────────────────────────────
type NavItem = { id: string; label: string; icon: React.ElementType; badge?: string };
type NavSection = { title: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    title: "Contact Center",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "live-monitor", label: "Live Monitor", icon: Radio, badge: "LIVE" },
      { id: "calls", label: "Calls", icon: Phone },
      { id: "call-journey", label: "Call Journey", icon: GitBranch },
      { id: "caller-journal", label: "Caller Journal", icon: FileText },
      { id: "agents", label: "Agents", icon: Users },
      { id: "agent-journey", label: "Agent Journey", icon: Layers },
      { id: "queues", label: "Queues", icon: GitBranch },
      { id: "campaigns", label: "Campaigns", icon: Megaphone },
      { id: "email", label: "Email", icon: Mail },
      { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
      { id: "chats", label: "Chats", icon: MessageSquare },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { id: "quality", label: "Quality", icon: Star },
      { id: "reports", label: "Reports", icon: BarChart2 },
      { id: "bi-analytics", label: "BI Analytics", icon: Database },
      { id: "ai-insights", label: "AI Insights", icon: Brain, badge: "NEW" },
      { id: "scheduled-reports", label: "Scheduled Reports", icon: Calendar },
    ],
  },
  {
    title: "Administration",
    items: [
      { id: "administration", label: "Administration", icon: Shield },
      { id: "tenants", label: "Tenants", icon: Building2 },
      { id: "billing", label: "Billing", icon: CreditCard },
      { id: "api", label: "API", icon: Code2 },
      { id: "settings", label: "Settings", icon: Settings },
    ],
  },
];

// ─── Shared UI components ──────────────────────────────────────────────────────
function Badge({ children, color = "blue" }: { children: React.ReactNode; color?: "blue" | "green" | "red" | "amber" | "purple" | "gray" }) {
  const colors = {
    blue: "bg-[rgba(0,102,204,0.2)] text-[#3399FF] border-[rgba(0,102,204,0.3)]",
    green: "bg-[rgba(0,193,124,0.15)] text-[#00C17C] border-[rgba(0,193,124,0.3)]",
    red: "bg-[rgba(255,71,87,0.15)] text-[#FF4757] border-[rgba(255,71,87,0.3)]",
    amber: "bg-[rgba(255,184,0,0.15)] text-[#FFB800] border-[rgba(255,184,0,0.3)]",
    purple: "bg-[rgba(139,92,246,0.15)] text-[#8B5CF6] border-[rgba(139,92,246,0.3)]",
    gray: "bg-[rgba(255,255,255,0.08)] text-[#718096] border-[rgba(255,255,255,0.1)]",
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase rounded border ${colors[color]}`}>
      {children}
    </span>
  );
}

function StatusDot({ status }: { status: string }) {
  const colors: Record<string, string> = {
    available: C.green,
    "on-call": C.blue,
    break: C.amber,
    training: C.purple,
    offline: "#718096",
    active: C.green,
    warning: C.amber,
    trial: C.purple,
    completed: "#718096",
    paused: C.amber,
  };
  return (
    <span
      className="inline-block w-2 h-2 rounded-full flex-shrink-0"
      style={{ background: colors[status] || "#718096", boxShadow: `0 0 6px ${colors[status] || "#718096"}` }}
    />
  );
}

type KPIProps = {
  label: string;
  value: string;
  subvalue?: string;
  trend?: number;
  icon: React.ElementType;
  color?: string;
  suffix?: string;
};

function KPICard({ label, value, subvalue, trend, icon: Icon, color = C.blue, suffix }: KPIProps) {
  const up = trend !== undefined && trend >= 0;
  return (
    <div className="p-5 flex flex-col gap-3 relative overflow-hidden" style={glass}>
      <div className="flex items-start justify-between">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: `${color}22`, border: `1px solid ${color}44` }}
        >
          <Icon size={16} style={{ color }} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-[11px] font-semibold ${up ? "text-[#00C17C]" : "text-[#FF4757]"}`}>
            {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-white" style={mono}>{value}</span>
          {suffix && <span className="text-sm text-[#718096]">{suffix}</span>}
        </div>
        <div className="text-[11px] text-[#718096] mt-0.5">{label}</div>
        {subvalue && <div className="text-[11px] text-[#A0AEC0] mt-1">{subvalue}</div>}
      </div>
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-40"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
      />
    </div>
  );
}

function SectionHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-[12px] text-[#718096] mt-0.5">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

function Btn({
  children,
  variant = "ghost",
  size = "sm",
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "outline";
  size?: "xs" | "sm" | "md";
  onClick?: () => void;
  className?: string;
}) {
  const base = "inline-flex items-center gap-1.5 font-medium rounded-lg transition-all cursor-pointer select-none";
  const sizes = { xs: "px-2.5 py-1 text-[11px]", sm: "px-3 py-1.5 text-[12px]", md: "px-4 py-2 text-sm" };
  const variants = {
    primary: "bg-[#0066CC] hover:bg-[#0077EE] text-white border border-[rgba(0,102,204,0.5)]",
    ghost: "bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] text-[#A0AEC0] hover:text-white border border-transparent",
    outline: "bg-transparent hover:bg-[rgba(0,102,204,0.1)] text-[#3399FF] border border-[rgba(0,102,204,0.3)]",
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}

const customTooltip = (label: string) => ({
  contentStyle: {
    background: "rgba(10,18,38,0.95)",
    border: "1px solid rgba(0,102,204,0.3)",
    borderRadius: 8,
    fontSize: 12,
    color: "#E2E8F4",
  },
  labelStyle: { color: "#A0AEC0", marginBottom: 4 },
  itemStyle: { color: "#E2E8F4" },
});

// ─── TabBar ────────────────────────────────────────────────────────────────────
function TabBar<T extends string>({ tabs, active, onChange }: { tabs: { id: T; label: string }[]; active: T; onChange: (id: T) => void }) {
  return (
    <div className="flex items-stretch rounded-xl overflow-hidden flex-shrink-0 w-fit" style={{ background: "#0A1228", border: "1px solid rgba(0,102,204,0.22)" }}>
      {tabs.map((t, i) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className="px-5 py-2.5 text-[11px] font-semibold tracking-widest uppercase transition-all relative"
          style={{
            color: active === t.id ? "#fff" : "#718096",
            background: active === t.id ? "rgba(0,102,204,0.25)" : "transparent",
            borderRight: i < tabs.length - 1 ? "1px solid rgba(0,102,204,0.15)" : "none",
            boxShadow: active === t.id ? "inset 0 -2px 0 #0066CC" : "none",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── Screens ───────────────────────────────────────────────────────────────────

function ExecutiveDashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard label="Total Calls Today" value="8,261" trend={12.4} icon={PhoneCall} color={C.blue} subvalue="vs 7,348 yesterday" />
        <KPICard label="Answer Rate" value="94.7" suffix="%" trend={1.2} icon={CheckCircle} color={C.green} subvalue="Target: 90%" />
        <KPICard label="Avg Handle Time" value="4:38" trend={-3.1} icon={Clock} color={C.amber} subvalue="Target: <5:00" />
        <KPICard label="CSAT Score" value="4.6" suffix="/5" trend={0.4} icon={Star} color={C.purple} subvalue="432 surveys" />
        <KPICard label="SLA Compliance" value="92.3" suffix="%" trend={-1.8} icon={Target} color={C.teal} subvalue="Target: 95%" />
        <KPICard label="Active Agents" value="247" icon={Users} color={C.blueLight} subvalue="312 total staffed" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Call volume area chart */}
        <div className="lg:col-span-2 p-5" style={glass}>
          <SectionHeader
            title="Call Volume — Last 7 Days"
            subtitle="Inbound vs Outbound vs Abandoned"
            actions={
              <>
                <Btn variant="ghost" size="xs"><Filter size={11} />Filter</Btn>
                <Btn variant="ghost" size="xs"><Download size={11} />Export</Btn>
              </>
            }
          />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weekData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gInbound" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.blue} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={C.blue} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gOutbound" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.green} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gAbandoned" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.red} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.red} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("day")} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
              <Area type="monotone" dataKey="inbound" name="Inbound" stroke={C.blue} strokeWidth={2} fill="url(#gInbound)" />
              <Area type="monotone" dataKey="outbound" name="Outbound" stroke={C.green} strokeWidth={2} fill="url(#gOutbound)" />
              <Area type="monotone" dataKey="abandoned" name="Abandoned" stroke={C.red} strokeWidth={2} fill="url(#gAbandoned)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Disposition donut */}
        <div className="p-5" style={glass}>
          <SectionHeader title="Call Disposition" subtitle="Today's breakdown" />
          <ResponsiveContainer width="100%" height={140}>
            <PieChart>
              <Pie data={dispositionData} cx="50%" cy="50%" innerRadius={42} outerRadius={65} dataKey="value" strokeWidth={0}>
                {dispositionData.map((d, i) => (
                  <Cell key={i} fill={d.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "rgba(10,18,38,0.95)", border: "1px solid rgba(0,102,204,0.3)", borderRadius: 8, fontSize: 12, color: "#E2E8F4" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {dispositionData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-[#A0AEC0]">{d.name}</span>
                </div>
                <span className="font-semibold text-white" style={mono}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Queue table + AI snippet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5" style={glass}>
          <SectionHeader
            title="Queue Performance"
            subtitle="Real-time snapshot"
            actions={<Btn variant="outline" size="xs"><Eye size={11} />Full Report</Btn>}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.06)]">
                  {["Queue", "Waiting", "Handling", "Avg Wait", "SLA%", "Agents"].map((h) => (
                    <th key={h} className="pb-2 text-left text-[#718096] font-medium pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {queuesData.map((q) => (
                  <tr key={q.queue} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors">
                    <td className="py-2.5 pr-4 text-white font-medium">{q.queue}</td>
                    <td className="py-2.5 pr-4" style={mono}>
                      <span className={q.waiting > 10 ? "text-[#FF4757]" : q.waiting > 5 ? "text-[#FFB800]" : "text-[#00C17C]"}>
                        {q.waiting}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-[#A0AEC0]" style={mono}>{q.handling}</td>
                    <td className="py-2.5 pr-4 text-[#A0AEC0]" style={mono}>{q.avgWait}</td>
                    <td className="py-2.5 pr-4" style={mono}>
                      <span className={q.sla >= 95 ? "text-[#00C17C]" : q.sla >= 80 ? "text-[#FFB800]" : "text-[#FF4757]"}>
                        {q.sla}%
                      </span>
                    </td>
                    <td className="py-2.5 text-[#A0AEC0]" style={mono}>{q.agents}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insights snippet */}
        <div className="p-5" style={glass}>
          <SectionHeader
            title="AI Insights"
            subtitle="4 active recommendations"
            actions={<Badge color="blue">Live</Badge>}
          />
          <div className="space-y-3">
            {aiInsights.slice(0, 3).map((ins, i) => (
              <div
                key={i}
                className="p-3 rounded-lg text-[11px] border"
                style={{
                  background: ins.type === "critical" ? "rgba(255,71,87,0.08)" : ins.type === "warning" ? "rgba(255,184,0,0.08)" : "rgba(0,102,204,0.08)",
                  borderColor: ins.type === "critical" ? "rgba(255,71,87,0.25)" : ins.type === "warning" ? "rgba(255,184,0,0.25)" : "rgba(0,102,204,0.25)",
                }}
              >
                <div className="flex items-start gap-2 mb-1">
                  <AlertCircle
                    size={12}
                    style={{ color: ins.type === "critical" ? C.red : ins.type === "warning" ? C.amber : C.blue, flexShrink: 0, marginTop: 1 }}
                  />
                  <span className="font-semibold text-white">{ins.title}</span>
                </div>
                <p className="text-[#718096] leading-relaxed pl-[20px]">{ins.description.slice(0, 80)}…</p>
              </div>
            ))}
            <Btn variant="outline" size="xs" className="w-full justify-center">View All Insights</Btn>
          </div>
        </div>
      </div>

      {/* Hourly distribution */}
      <div className="p-5" style={glass}>
        <SectionHeader title="Hourly Call Distribution" subtitle="Today — 24hr view" />
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={hourlyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis dataKey="hour" tick={{ fill: "#718096", fontSize: 10 }} axisLine={false} tickLine={false} interval={2} />
            <YAxis tick={{ fill: "#718096", fontSize: 10 }} axisLine={false} tickLine={false} />
            <Tooltip {...customTooltip("hour")} />
            <Bar dataKey="calls" name="Calls" fill={C.blue} radius={[2, 2, 0, 0]} opacity={0.85} />
            <Bar dataKey="abandoned" name="Abandoned" fill={C.red} radius={[2, 2, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function LiveMonitor() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 3000);
    return () => clearInterval(id);
  }, []);

  const waitingCalls = 23 + (tick % 5) - 2;
  const activeCalls = 189 + (tick % 7) - 3;

  return (
    <div className="space-y-6">
      {/* Live status banner */}
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl text-[12px]"
        style={{ background: "rgba(0,193,124,0.08)", border: "1px solid rgba(0,193,124,0.2)" }}
      >
        <span className="w-2 h-2 rounded-full bg-[#00C17C] animate-pulse" />
        <span className="text-[#00C17C] font-semibold">LIVE</span>
        <span className="text-[#718096]">Real-time data · Last refresh: just now · Auto-refreshes every 3s</span>
        <div className="ml-auto flex gap-2">
          <Btn variant="ghost" size="xs"><RefreshCw size={11} />Refresh</Btn>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Active Calls" value={String(activeCalls)} icon={PhoneCall} color={C.blue} subvalue="Right now" />
        <KPICard label="Waiting in Queue" value={String(waitingCalls)} icon={Clock} color={waitingCalls > 25 ? C.red : C.amber} subvalue="Across all queues" />
        <KPICard label="Available Agents" value="58" icon={UserCheck} color={C.green} subvalue="Ready to take calls" />
        <KPICard label="Longest Wait" value="4:18" icon={AlertTriangle} color={C.red} subvalue="Billing Queue" />
      </div>

      {/* Queue live status + Agent grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Live queues */}
        <div className="p-5" style={glass}>
          <SectionHeader title="Live Queue Status" subtitle="All queues · real-time" />
          <div className="space-y-3">
            {queuesData.map((q) => (
              <div key={q.queue} className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-white font-medium truncate">{q.queue}</span>
                    <span className="text-[11px] ml-2 flex-shrink-0" style={mono}>
                      <span style={{ color: q.sla >= 95 ? C.green : q.sla >= 80 ? C.amber : C.red }}>{q.sla}%</span>
                      <span className="text-[#718096]"> SLA</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-[#718096]">
                    <span><span className="text-white">{q.waiting}</span> waiting</span>
                    <span><span className="text-white">{q.handling}</span> handling</span>
                    <span className="text-[#FFB800]">Longest: {q.avgWait}</span>
                  </div>
                  <div className="mt-1.5 h-1 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, (q.handling / (q.agents * 1.2)) * 100)}%`,
                        background: q.sla >= 95 ? C.green : q.sla >= 80 ? C.amber : C.red,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agent grid */}
        <div className="p-5" style={glass}>
          <SectionHeader title="Agent Status Grid" subtitle={`${liveAgents.length} agents on shift`} />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {liveAgents.map((agent) => (
              <div
                key={agent.name}
                className="p-3 rounded-lg text-[11px] cursor-pointer hover:border-[rgba(0,102,204,0.4)] transition-colors"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <StatusDot status={agent.status} />
                  <span className="text-white font-medium truncate">{agent.name}</span>
                </div>
                <div className="text-[#718096] capitalize">{agent.status}</div>
                {agent.status === "on-call" && (
                  <div className="text-[#FFB800] mt-1" style={mono}>{agent.duration}</div>
                )}
                {agent.queue !== "—" && (
                  <div className="text-[#A0AEC0] mt-0.5 truncate">{agent.queue}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live call chart */}
      <div className="p-5" style={glass}>
        <SectionHeader title="Calls Per Hour — Today" />
        <ResponsiveContainer width="100%" height={180}>
          <ComposedChart data={hourlyData.slice(6, 17)} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="hour" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip {...customTooltip("hour")} />
            <Bar dataKey="calls" name="Calls" fill={C.blue} radius={[3, 3, 0, 0]} opacity={0.85} />
            <Line type="monotone" dataKey="abandoned" name="Abandoned" stroke={C.red} strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ─── Call Journey data & component ────────────────────────────────────────────
type CJEvent = {
  step: number;
  label: string;
  detail: string;
  time: string;
  duration?: string;
  type: "ivr" | "queue" | "agent" | "hold" | "transfer" | "disposition" | "end";
};
type CJRecord = {
  id: string;
  timestamp: string;
  direction: "inbound" | "outbound";
  callerNumber: string;
  callerName: string;
  queue: string;
  agent: string;
  totalDuration: string;
  status: "answered" | "missed" | "abandoned";
  disposition: string;
  csat?: number;
  events: CJEvent[];
};

const cjEventColor: Record<string, string> = {
  ivr: C.teal, queue: C.amber, agent: C.blue, hold: "#718096",
  transfer: C.purple, disposition: C.green, end: "#4A5568",
};

const buildCallJourney = (): CJRecord[] => {
  const callers = [
    { num: "+1 (555) 204-8812", name: "Rachel Gomez" },
    { num: "+1 (555) 391-7723", name: "Tom Harrington" },
    { num: "+44 20 7946 0123", name: "Nina Blackwell" },
    { num: "+1 (555) 107-5590", name: "David Park" },
    { num: "+61 2 9876 5432", name: "Amara Osei" },
    { num: "+1 (555) 882-3310", name: "Luca Ferraro" },
    { num: "+1 (555) 449-0021", name: "Zoe Fitzgerald" },
    { num: "+1 (555) 773-6614", name: "Ben Okafor" },
  ];
  const queues = ["General Support", "Technical Help", "Billing", "Sales", "VIP"];
  const disps = ["Resolved", "Escalated", "Callback Scheduled", "Transferred", "Resolved", "Resolved", "No Resolution"];
  const statuses: CJRecord["status"][] = ["answered","answered","answered","missed","answered","abandoned","answered","answered"];

  return callers.map((caller, i) => {
    const status = statuses[i];
    const ivrTime = `08:${String(2 + i * 7).padStart(2,"0")}`;
    const queueTime = `08:${String(4 + i * 7).padStart(2,"0")}`;
    const agentTime = `08:${String(7 + i * 7).padStart(2,"0")}`;
    const holdTime = `08:${String(12 + i * 7).padStart(2,"0")}`;
    const endTime = `08:${String(18 + i * 7).padStart(2,"0")}`;

    const events: CJEvent[] = [
      { step: 1, label: "IVR Entry", detail: `Caller selected Option ${(i % 4) + 1} — ${queues[i % queues.length]}`, time: ivrTime, duration: "0:24", type: "ivr" },
      { step: 2, label: "Entered Queue", detail: `${queues[i % queues.length]} · Position ${(i % 5) + 1} in queue`, time: queueTime, duration: `${1 + (i % 3)}:${String(10 + i * 8 % 50).padStart(2,"0")}`, type: "queue" },
      ...(status === "missed" || status === "abandoned" ? [
        { step: 3, label: status === "missed" ? "Call Missed" : "Caller Abandoned", detail: status === "missed" ? "No agents available — routed to voicemail" : `Caller hung up after ${(i % 3) + 2}:${String(i * 11 % 60).padStart(2,"0")} in queue`, time: agentTime, type: (status === "missed" ? "end" : "end") as CJEvent["type"] },
      ] : [
        { step: 3, label: "Agent Connected", detail: `${agentsData[i % agentsData.length].name} answered · ${queues[i % queues.length]}`, time: agentTime, duration: undefined, type: "agent" as CJEvent["type"] },
        ...(i % 3 === 0 ? [{ step: 4, label: "Put on Hold", detail: "Agent placed caller on hold to consult supervisor", time: holdTime, duration: "1:12", type: "hold" as CJEvent["type"] }] : []),
        ...(i % 4 === 1 ? [{ step: 4, label: "Transferred", detail: `Transferred to ${queues[(i + 1) % queues.length]} — ${agentsData[(i + 1) % agentsData.length].name}`, time: holdTime, duration: "0:32", type: "transfer" as CJEvent["type"] }] : []),
        { step: (i % 3 === 0 || i % 4 === 1) ? 5 : 4, label: "Disposition Set", detail: disps[i % disps.length], time: endTime, type: "disposition" as CJEvent["type"] },
        { step: (i % 3 === 0 || i % 4 === 1) ? 6 : 5, label: "Call Ended", detail: `Total duration: ${["3:12","5:44","7:23","4:55","6:11","8:02","3:34","5:16"][i]}`, time: endTime, type: "end" as CJEvent["type"] },
      ]),
    ];

    return {
      id: `CC-${80300 + i * 17}`,
      timestamp: `2025-01-15 ${ivrTime}`,
      direction: i % 3 === 1 ? "outbound" : "inbound",
      callerNumber: caller.num,
      callerName: caller.name,
      queue: queues[i % queues.length],
      agent: status === "answered" ? agentsData[i % agentsData.length].name : "—",
      totalDuration: ["3:12","5:44","7:23","—","6:11","0:52","3:34","5:16"][i],
      status,
      disposition: status === "answered" ? disps[i % disps.length] : status === "missed" ? "Voicemail" : "Abandoned",
      csat: status === "answered" && i % 5 !== 4 ? parseFloat((3.8 + (i * 7 % 12) / 10).toFixed(1)) : undefined,
      events,
    };
  });
};

const callJourneyRecords = buildCallJourney();

function CallJourney() {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [filterStatus, setFilterStatus] = useState<"all" | "answered" | "missed" | "abandoned">("all");
  const [filterDir, setFilterDir] = useState<"all" | "inbound" | "outbound">("all");
  const [search, setSearch] = useState("");

  const toggle = (id: string) =>
    setExpanded((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const records = callJourneyRecords.filter((r) => {
    if (filterStatus !== "all" && r.status !== filterStatus) return false;
    if (filterDir !== "all" && r.direction !== filterDir) return false;
    if (search && !r.callerName.toLowerCase().includes(search.toLowerCase()) && !r.callerNumber.includes(search) && !r.id.includes(search)) return false;
    return true;
  });

  const answered = callJourneyRecords.filter((r) => r.status === "answered").length;
  const missed = callJourneyRecords.filter((r) => r.status === "missed").length;
  const abandoned = callJourneyRecords.filter((r) => r.status === "abandoned").length;

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Calls" value={String(callJourneyRecords.length)} icon={Phone} color={C.blue} />
        <KPICard label="Answered" value={String(answered)} icon={CheckCircle} color={C.green} subvalue={`${Math.round((answered/callJourneyRecords.length)*100)}% answer rate`} />
        <KPICard label="Missed" value={String(missed)} icon={XCircle} color={C.red} />
        <KPICard label="Abandoned in Queue" value={String(abandoned)} icon={AlertTriangle} color={C.amber} />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, number, ID..." className="pl-8 pr-3 py-1.5 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none w-48" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          {(["all","inbound","outbound"] as const).map((d) => (
            <button key={d} onClick={() => setFilterDir(d)} className="px-3 py-1 rounded text-[11px] font-medium capitalize transition-all" style={filterDir === d ? { background: C.blue, color: "#fff" } : { color: "#718096" }}>{d}</button>
          ))}
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          {(["all","answered","missed","abandoned"] as const).map((s) => (
            <button key={s} onClick={() => setFilterStatus(s)} className="px-3 py-1 rounded text-[11px] font-medium capitalize transition-all" style={filterStatus === s ? { background: C.blue, color: "#fff" } : { color: "#718096" }}>{s}</button>
          ))}
        </div>
        <div className="ml-auto"><Btn variant="primary" size="xs"><Download size={11} />Export</Btn></div>
      </div>

      {/* Call list */}
      <div className="space-y-3">
        {records.map((rec) => {
          const isOpen = expanded.has(rec.id);
          const statusColor = rec.status === "answered" ? C.green : rec.status === "missed" ? C.red : C.amber;
          return (
            <div key={rec.id} className="rounded-xl overflow-hidden" style={glass}>
              {/* Row header */}
              <button
                onClick={() => toggle(rec.id)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[rgba(0,102,204,0.04)] transition-colors text-left"
              >
                <ChevronToggle open={isOpen} />

                {/* Status icon */}
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${statusColor}18`, border: `1px solid ${statusColor}30` }}>
                  {rec.status === "answered" ? <CheckCircle size={14} style={{ color: statusColor }} /> : rec.status === "missed" ? <XCircle size={14} style={{ color: statusColor }} /> : <AlertTriangle size={14} style={{ color: statusColor }} />}
                </div>

                {/* Caller info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-semibold text-white">{rec.callerName}</span>
                    <Badge color={rec.direction === "inbound" ? "blue" : "green"}>{rec.direction}</Badge>
                    <span className="text-[11px] text-[#718096]" style={mono}>{rec.callerNumber}</span>
                  </div>
                  <div className="text-[11px] text-[#718096] mt-0.5">
                    {rec.id} · {rec.timestamp} · {rec.queue}
                  </div>
                </div>

                {/* Stats */}
                <div className="hidden md:flex items-center gap-5 text-[11px] flex-shrink-0">
                  <div className="text-center">
                    <div className="font-semibold text-white" style={mono}>{rec.totalDuration}</div>
                    <div className="text-[#718096]">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-[#A0AEC0]">{rec.agent}</div>
                    <div className="text-[#718096]">Agent</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold" style={{ color: statusColor, ...mono }}>{rec.disposition}</div>
                    <div className="text-[#718096]">Disposition</div>
                  </div>
                  {rec.csat !== undefined && (
                    <div className="text-center">
                      <div className="font-semibold" style={{ color: rec.csat >= 4.5 ? C.green : rec.csat >= 4 ? C.amber : C.red, ...mono }}>{rec.csat}</div>
                      <div className="text-[#718096]">CSAT</div>
                    </div>
                  )}
                </div>
              </button>

              {/* Expanded: visual journey timeline */}
              {isOpen && (
                <div className="border-t border-[rgba(255,255,255,0.05)] px-6 py-5">
                  <div className="text-[11px] font-semibold text-[#718096] tracking-widest uppercase mb-5">Call Journey Timeline</div>

                  {/* Timeline */}
                  <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-[18px] top-0 bottom-0 w-px" style={{ background: "rgba(255,255,255,0.08)" }} />

                    <div className="space-y-0">
                      {rec.events.map((ev, i) => {
                        const color = cjEventColor[ev.type];
                        const isLast = i === rec.events.length - 1;
                        return (
                          <div key={i} className="flex gap-5 relative">
                            {/* Node */}
                            <div className="flex-shrink-0 w-9 flex flex-col items-center">
                              <div
                                className="w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 flex-shrink-0 mt-3"
                                style={{ background: `${color}25`, borderColor: color }}
                              >
                                <div className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                              </div>
                              {!isLast && <div className="flex-1 w-px mt-1" style={{ background: `${color}30`, minHeight: 24 }} />}
                            </div>

                            {/* Content */}
                            <div className={`flex-1 pb-5 ${isLast ? "" : ""}`}>
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[12px] font-semibold text-white">{ev.label}</span>
                                    <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold" style={{ background: `${color}20`, color }}>{ev.type.toUpperCase()}</span>
                                  </div>
                                  <div className="text-[11px] text-[#A0AEC0]">{ev.detail}</div>
                                </div>
                                <div className="flex-shrink-0 text-right">
                                  <div className="text-[11px] text-[#A0AEC0]" style={mono}>{ev.time}</div>
                                  {ev.duration && <div className="text-[11px] mt-0.5" style={{ color }}>{ev.duration}</div>}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom meta row */}
                  <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.05)] flex flex-wrap gap-6 text-[11px]">
                    {[
                      { label: "Call ID", value: rec.id },
                      { label: "Direction", value: rec.direction },
                      { label: "Queue", value: rec.queue },
                      { label: "Agent", value: rec.agent },
                      { label: "Total Duration", value: rec.totalDuration },
                      { label: "Disposition", value: rec.disposition },
                      ...(rec.csat !== undefined ? [{ label: "CSAT", value: `${rec.csat} / 5` }] : []),
                    ].map((m) => (
                      <div key={m.label}>
                        <div className="text-[#4A5568] mb-0.5">{m.label}</div>
                        <div className="text-white font-medium capitalize">{m.value}</div>
                      </div>
                    ))}
                    <div className="ml-auto flex gap-2 self-end">
                      <Btn variant="ghost" size="xs"><Eye size={11} />Recording</Btn>
                      <Btn variant="ghost" size="xs"><FileText size={11} />Transcript</Btn>
                      <Btn variant="outline" size="xs"><Phone size={11} />Callback</Btn>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Caller Journal data & component ──────────────────────────────────────────
type CJIRecord = {
  date: string; time: string; id: string;
  type: "call-in" | "call-out" | "call-missed" | "whatsapp" | "chat" | "email" | "facebook" | "instagram";
  agent: string; duration: string; status: string; topic: string;
  notes?: string; csat?: number;
};
type CallerProfile = {
  phone: string; name: string; email: string; company: string;
  firstContact: string; lastContact: string; totalInteractions: number;
  avgCsat: number; tier: "VIP" | "Regular" | "New";
  interactions: CJIRecord[];
};

const ciTypeColor: Record<string, string> = {
  "call-in": C.blue, "call-out": C.green, "call-missed": C.red,
  whatsapp: "#25D366", chat: C.blueLight, email: C.purple,
  facebook: "#1877F2", instagram: "#E1306C",
};
const ciTypeLabel: Record<string, string> = {
  "call-in": "Inbound Call", "call-out": "Outbound Call", "call-missed": "Missed Call",
  whatsapp: "WhatsApp", chat: "Live Chat", email: "Email",
  facebook: "Facebook", instagram: "Instagram",
};
const ciTypeIcon: Record<string, React.ElementType> = {
  "call-in": Phone, "call-out": Phone, "call-missed": PhoneMissed,
  whatsapp: MessageCircle, chat: MessageSquare, email: Mail,
  facebook: Globe, instagram: Globe,
};

const callerProfiles: CallerProfile[] = [
  {
    phone: "+1 (555) 204-8812", name: "Rachel Gomez", email: "r.gomez@acmecorp.com",
    company: "Acme Corporation", firstContact: "2024-03-12", lastContact: "2025-01-15",
    totalInteractions: 18, avgCsat: 4.4, tier: "VIP",
    interactions: [
      { date: "2025-01-15", time: "08:02", id: "CC-80300", type: "call-in", agent: "Sarah Chen", duration: "3:12", status: "Resolved", topic: "Account access issue", csat: 4.8 },
      { date: "2025-01-15", time: "10:35", id: "S-44100", type: "whatsapp", agent: "Marcus Webb", duration: "8:20", status: "Resolved", topic: "Follow-up on account", csat: 4.6 },
      { date: "2025-01-14", time: "14:22", id: "CC-80241", type: "call-in", agent: "Priya Patel", duration: "5:44", status: "Escalated", topic: "Billing discrepancy", notes: "Escalated to tier 2", csat: 3.9 },
      { date: "2025-01-13", time: "09:15", id: "S-44090", type: "email", agent: "Emily Stone", duration: "—", status: "Resolved", topic: "Invoice request", csat: 4.7 },
      { date: "2025-01-10", time: "11:40", id: "CC-80210", type: "call-out", agent: "Devon Harris", duration: "4:55", status: "Callback Scheduled", topic: "Renewal discussion" },
      { date: "2025-01-08", time: "15:05", id: "CC-80190", type: "call-missed", agent: "—", duration: "—", status: "Missed", topic: "—" },
      { date: "2025-01-05", time: "10:22", id: "S-44060", type: "chat", agent: "Aisha Nakamura", duration: "6:30", status: "Resolved", topic: "Product query", csat: 4.5 },
      { date: "2024-12-28", time: "09:55", id: "CC-80150", type: "call-in", agent: "Sarah Chen", duration: "7:23", status: "Resolved", topic: "Year-end billing", csat: 5.0 },
    ],
  },
  {
    phone: "+1 (555) 391-7723", name: "Tom Harrington", email: "tom.h@globaltech.io",
    company: "GlobalTech Ltd", firstContact: "2024-08-21", lastContact: "2025-01-15",
    totalInteractions: 7, avgCsat: 4.1, tier: "Regular",
    interactions: [
      { date: "2025-01-15", time: "08:51", id: "CC-80317", type: "call-in", agent: "Marcus Webb", duration: "5:44", status: "Resolved", topic: "Technical fault", csat: 4.2 },
      { date: "2025-01-12", time: "13:10", id: "S-44115", type: "whatsapp", agent: "Carlos Rivera", duration: "4:10", status: "Pending", topic: "Open ticket follow-up" },
      { date: "2025-01-09", time: "10:45", id: "CC-80275", type: "call-out", agent: "James O'Brien", duration: "6:11", status: "No Resolution", topic: "Service complaint", csat: 3.2, notes: "Customer dissatisfied — escalation recommended" },
      { date: "2025-01-03", time: "09:30", id: "S-44080", type: "email", agent: "Emily Stone", duration: "—", status: "Resolved", topic: "SLA query", csat: 4.5 },
      { date: "2024-12-15", time: "14:22", id: "CC-80120", type: "call-missed", agent: "—", duration: "—", status: "Missed", topic: "—" },
    ],
  },
  {
    phone: "+44 20 7946 0123", name: "Nina Blackwell", email: "n.blackwell@nexusfinancial.co.uk",
    company: "Nexus Financial", firstContact: "2023-11-04", lastContact: "2025-01-15",
    totalInteractions: 34, avgCsat: 4.7, tier: "VIP",
    interactions: [
      { date: "2025-01-15", time: "09:22", id: "CC-80334", type: "call-in", agent: "Priya Patel", duration: "7:23", status: "Resolved", topic: "Compliance report request", csat: 4.9 },
      { date: "2025-01-14", time: "11:05", id: "S-44122", type: "instagram", agent: "Aisha Nakamura", duration: "3:45", status: "Resolved", topic: "Brand query", csat: 4.8 },
      { date: "2025-01-13", time: "16:30", id: "CC-80298", type: "call-out", agent: "Sarah Chen", duration: "4:01", status: "Callback Scheduled", topic: "Quarterly review" },
      { date: "2025-01-10", time: "08:55", id: "S-44105", type: "email", agent: "Emily Stone", duration: "—", status: "Resolved", topic: "Invoice approval", csat: 5.0 },
      { date: "2025-01-07", time: "10:20", id: "S-44095", type: "chat", agent: "Devon Harris", duration: "9:12", status: "Resolved", topic: "Platform access", csat: 4.6 },
    ],
  },
  {
    phone: "+1 (555) 107-5590", name: "David Park", email: "dpark@retailpro.com",
    company: "RetailPro Inc", firstContact: "2024-10-15", lastContact: "2025-01-15",
    totalInteractions: 4, avgCsat: 3.8, tier: "New",
    interactions: [
      { date: "2025-01-15", time: "10:05", id: "CC-80351", type: "call-missed", agent: "—", duration: "—", status: "Missed", topic: "—" },
      { date: "2025-01-14", time: "13:48", id: "CC-80312", type: "call-in", agent: "Carlos Rivera", duration: "8:02", status: "Escalated", topic: "Billing dispute", csat: 3.1, notes: "Very frustrated — third contact this week" },
      { date: "2025-01-13", time: "09:00", id: "S-44108", type: "email", agent: "Emily Stone", duration: "—", status: "Pending", topic: "Refund request" },
      { date: "2025-01-11", time: "15:20", id: "CC-80280", type: "call-in", agent: "James O'Brien", duration: "6:44", status: "No Resolution", topic: "Billing dispute", csat: 3.5 },
    ],
  },
];

function CallerJournal() {
  const [search, setSearch] = useState("");
  const [selectedCaller, setSelectedCaller] = useState<CallerProfile | null>(null);
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["calls","social","all"]));

  const toggleRow = (id: string) =>
    setExpandedRows((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleSection = (s: string) =>
    setExpandedSections((p) => { const n = new Set(p); n.has(s) ? n.delete(s) : n.add(s); return n; });

  const filtered = callerProfiles.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase())
  );

  const callInteractions = selectedCaller?.interactions.filter((i) => i.type.startsWith("call")) ?? [];
  const socialInteractions = selectedCaller?.interactions.filter((i) => !i.type.startsWith("call")) ?? [];

  return (
    <div className="space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Callers" value={String(callerProfiles.length)} icon={Users} color={C.blue} />
        <KPICard label="VIP Accounts" value={String(callerProfiles.filter((c) => c.tier === "VIP").length)} icon={Star} color={C.amber} />
        <KPICard label="Avg Interactions" value={(callerProfiles.reduce((s, c) => s + c.totalInteractions, 0) / callerProfiles.length).toFixed(1)} icon={Activity} color={C.purple} />
        <KPICard label="Avg CSAT" value="4.3" suffix="/5" trend={0.2} icon={CheckCircle} color={C.green} />
      </div>

      {/* Search bar */}
      <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <Search size={14} className="text-[#718096] flex-shrink-0" />
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setSelectedCaller(null); }}
          placeholder="Search by name, phone number, email, or company…"
          className="flex-1 text-[13px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none bg-transparent"
        />
        {search && <button onClick={() => { setSearch(""); setSelectedCaller(null); }} className="text-[#718096] hover:text-white"><X size={13} /></button>}
      </div>

      {!selectedCaller ? (
        /* ── Caller list ─────────────────────────────────────────── */
        <div className="space-y-2">
          {filtered.map((caller) => {
            const callCount = caller.interactions.filter((i) => i.type.startsWith("call")).length;
            const socialCount = caller.interactions.filter((i) => !i.type.startsWith("call")).length;
            const missedCount = caller.interactions.filter((i) => i.type === "call-missed").length;
            return (
              <button
                key={caller.phone}
                onClick={() => setSelectedCaller(caller)}
                className="w-full flex items-center gap-4 p-4 rounded-xl text-left hover:border-[rgba(0,102,204,0.4)] transition-all group"
                style={{ ...glass }}
              >
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[14px] flex-shrink-0 text-white"
                  style={{ background: caller.tier === "VIP" ? `linear-gradient(135deg,${C.amber},#E67E00)` : caller.tier === "New" ? `linear-gradient(135deg,${C.purple},#6D28D9)` : `linear-gradient(135deg,${C.blue},${C.blueMid})` }}>
                  {caller.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[13px] font-semibold text-white">{caller.name}</span>
                    <Badge color={caller.tier === "VIP" ? "amber" : caller.tier === "New" ? "purple" : "gray"}>{caller.tier}</Badge>
                  </div>
                  <div className="text-[11px] text-[#718096]">
                    {caller.phone} · {caller.email} · {caller.company}
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-4 text-[11px] flex-shrink-0">
                  {[
                    { label: "Total", value: caller.totalInteractions, color: "#A0AEC0" },
                    { label: "Calls", value: callCount, color: C.blue },
                    { label: "Social", value: socialCount, color: C.purple },
                    { label: "Missed", value: missedCount, color: missedCount > 0 ? C.red : "#4A5568" },
                    { label: "CSAT", value: `${caller.avgCsat}`, color: caller.avgCsat >= 4.5 ? C.green : caller.avgCsat >= 4 ? C.amber : C.red },
                  ].map((s) => (
                    <div key={s.label} className="text-center px-3 py-1.5 rounded-lg" style={{ background: `${s.color}10`, border: `1px solid ${s.color}22` }}>
                      <div className="font-bold" style={{ color: s.color, ...mono }}>{s.value}</div>
                      <div className="text-[#718096]">{s.label}</div>
                    </div>
                  ))}
                </div>
                <ChevronRight size={14} className="text-[#4A5568] group-hover:text-[#3399FF] transition-colors flex-shrink-0" />
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-[#718096]">
              <Search size={32} className="mx-auto mb-3 opacity-30" />
              <div className="text-[13px]">No callers found for "{search}"</div>
            </div>
          )}
        </div>
      ) : (
        /* ── Caller detail view ──────────────────────────────────── */
        <div className="space-y-4">
          {/* Back + profile header */}
          <button onClick={() => setSelectedCaller(null)} className="flex items-center gap-2 text-[12px] text-[#718096] hover:text-[#3399FF] transition-colors">
            <ChevronLeft size={14} />Back to Caller List
          </button>

          {/* Profile card */}
          <div className="p-5 rounded-xl" style={{ background: "linear-gradient(135deg, rgba(0,102,204,0.12) 0%, rgba(10,18,38,0.9) 100%)", border: "1px solid rgba(0,102,204,0.25)" }}>
            <div className="flex flex-wrap items-start gap-5">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl text-white flex-shrink-0"
                style={{ background: selectedCaller.tier === "VIP" ? `linear-gradient(135deg,${C.amber},#E67E00)` : `linear-gradient(135deg,${C.blue},${C.blueMid})` }}>
                {selectedCaller.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-white font-bold text-xl">{selectedCaller.name}</h2>
                  <Badge color={selectedCaller.tier === "VIP" ? "amber" : selectedCaller.tier === "New" ? "purple" : "gray"}>{selectedCaller.tier}</Badge>
                </div>
                <div className="text-[12px] text-[#A0AEC0] space-y-0.5">
                  <div>{selectedCaller.phone} · {selectedCaller.email}</div>
                  <div>{selectedCaller.company}</div>
                  <div className="text-[#718096]">First contact: {selectedCaller.firstContact} · Last contact: {selectedCaller.lastContact}</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Btn variant="primary" size="sm"><Phone size={12} />Call</Btn>
                <Btn variant="outline" size="sm"><Mail size={12} />Email</Btn>
                <Btn variant="ghost" size="sm"><FileText size={12} />Notes</Btn>
              </div>
            </div>

            {/* Summary pills */}
            <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-[rgba(255,255,255,0.07)]">
              {[
                { label: "Total Interactions", value: selectedCaller.totalInteractions, color: C.blue },
                { label: "Calls", value: callInteractions.length, color: C.blue },
                { label: "Answered", value: callInteractions.filter((c) => c.type !== "call-missed").length, color: C.green },
                { label: "Missed", value: callInteractions.filter((c) => c.type === "call-missed").length, color: C.red },
                { label: "Social", value: socialInteractions.length, color: C.purple },
                { label: "Avg CSAT", value: `${selectedCaller.avgCsat}/5`, color: selectedCaller.avgCsat >= 4.5 ? C.green : selectedCaller.avgCsat >= 4 ? C.amber : C.red },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px]" style={{ background: `${s.color}12`, border: `1px solid ${s.color}25` }}>
                  <span className="text-[#718096]">{s.label}</span>
                  <span className="font-bold" style={{ color: s.color, ...mono }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── CALLS SECTION ──────────────────────────── */}
          <div className="rounded-xl overflow-hidden" style={glass}>
            <button onClick={() => toggleSection("calls")} className="w-full flex items-center gap-3 px-5 py-4 hover:bg-[rgba(0,102,204,0.04)] transition-colors text-left">
              <ChevronToggle open={expandedSections.has("calls")} />
              <Phone size={14} style={{ color: C.blue }} />
              <span className="text-[13px] font-semibold text-white flex-1">Calls</span>
              <div className="flex gap-3 text-[11px]">
                {[
                  { label: "Total", value: callInteractions.length, color: "#A0AEC0" },
                  { label: "Inbound", value: callInteractions.filter((c) => c.type === "call-in").length, color: C.blue },
                  { label: "Outbound", value: callInteractions.filter((c) => c.type === "call-out").length, color: C.green },
                  { label: "Answered", value: callInteractions.filter((c) => c.type !== "call-missed").length, color: C.green },
                  { label: "Missed", value: callInteractions.filter((c) => c.type === "call-missed").length, color: C.red },
                ].map((s) => (
                  <span key={s.label} className="flex items-center gap-1">
                    <span className="text-[#4A5568]">{s.label}:</span>
                    <span className="font-semibold" style={{ color: s.color, ...mono }}>{s.value}</span>
                  </span>
                ))}
              </div>
            </button>

            {expandedSections.has("calls") && (
              <div className="border-t border-[rgba(255,255,255,0.05)] px-5 pb-4">
                {/* Sub-total cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    { label: "Inbound", value: callInteractions.filter((c) => c.type === "call-in").length, color: C.blue },
                    { label: "Outbound", value: callInteractions.filter((c) => c.type === "call-out").length, color: C.green },
                    { label: "Answered", value: callInteractions.filter((c) => c.type !== "call-missed").length, color: C.green },
                    { label: "Missed / Unanswered", value: callInteractions.filter((c) => c.type === "call-missed").length, color: C.red },
                  ].map((s) => (
                    <div key={s.label} className="p-3 rounded-lg" style={{ background: `${s.color}10`, border: `1px solid ${s.color}25` }}>
                      <div className="text-[20px] font-bold" style={{ color: s.color, ...mono }}>{s.value}</div>
                      <div className="text-[10px] text-[#718096] mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Call rows */}
                <div className="space-y-1">
                  {callInteractions.map((call) => {
                    const rowKey = `caller-call-${call.id}`;
                    const isRowOpen = expandedRows.has(rowKey);
                    const Icon = ciTypeIcon[call.type] || Phone;
                    const color = ciTypeColor[call.type];
                    return (
                      <div key={call.id} className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
                        <button onClick={() => toggleRow(rowKey)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(0,102,204,0.05)] transition-colors text-left">
                          <ChevronToggle open={isRowOpen} />
                          <Icon size={13} style={{ color }} className="flex-shrink-0" />
                          <span className="text-[11px] font-medium flex-shrink-0" style={{ color }}>{ciTypeLabel[call.type]}</span>
                          <span className="text-[11px] text-[#718096]" style={mono}>{call.date} {call.time}</span>
                          <span className="text-[11px] text-[#A0AEC0] flex-1 px-2">{call.topic}</span>
                          <span className="text-[11px] text-[#718096]" style={mono}>{call.duration}</span>
                          <span className="text-[11px] text-[#A0AEC0] px-2">{call.agent}</span>
                          <Badge color={call.status === "Resolved" ? "green" : call.status === "Missed" ? "red" : call.status === "Escalated" ? "red" : "amber"}>{call.status}</Badge>
                          {call.csat !== undefined && <span className="text-[11px] ml-2" style={{ color: call.csat >= 4.5 ? C.green : call.csat >= 4 ? C.amber : C.red, ...mono }}>{call.csat}★</span>}
                        </button>
                        {isRowOpen && (
                          <div className="px-6 py-3 text-[11px] flex flex-wrap gap-5" style={{ background: `${color}07`, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                            <div><span className="text-[#4A5568]">ID </span><span className="text-white" style={mono}>{call.id}</span></div>
                            <div><span className="text-[#4A5568]">Type </span><span style={{ color }}>{ciTypeLabel[call.type]}</span></div>
                            <div><span className="text-[#4A5568]">Date/Time </span><span className="text-[#A0AEC0]">{call.date} {call.time}</span></div>
                            <div><span className="text-[#4A5568]">Agent </span><span className="text-[#A0AEC0]">{call.agent}</span></div>
                            <div><span className="text-[#4A5568]">Duration </span><span className="text-[#A0AEC0]" style={mono}>{call.duration}</span></div>
                            <div><span className="text-[#4A5568]">Topic </span><span className="text-[#A0AEC0]">{call.topic}</span></div>
                            <div><span className="text-[#4A5568]">Disposition </span><span className="text-[#A0AEC0]">{call.status}</span></div>
                            {call.csat !== undefined && <div><span className="text-[#4A5568]">CSAT </span><span style={{ color: call.csat >= 4.5 ? C.green : call.csat >= 4 ? C.amber : C.red }}>{call.csat} / 5</span></div>}
                            {call.notes && <div className="w-full"><span className="text-[#4A5568]">Notes </span><span className="text-[#FFB800]">{call.notes}</span></div>}
                            <div className="ml-auto flex gap-2">
                              <Btn variant="ghost" size="xs"><Eye size={10} />Recording</Btn>
                              <Btn variant="ghost" size="xs"><FileText size={10} />Transcript</Btn>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ── SOCIAL / DIGITAL SECTION ──────────────── */}
          <div className="rounded-xl overflow-hidden" style={glass}>
            <button onClick={() => toggleSection("social")} className="w-full flex items-center gap-3 px-5 py-4 hover:bg-[rgba(139,92,246,0.04)] transition-colors text-left">
              <ChevronToggle open={expandedSections.has("social")} />
              <MessageSquare size={14} style={{ color: C.purple }} />
              <span className="text-[13px] font-semibold text-white flex-1">Social & Digital</span>
              <div className="flex gap-3 text-[11px]">
                <span className="text-[#4A5568]">Total:</span>
                <span className="font-semibold text-white" style={mono}>{socialInteractions.length}</span>
                {Object.entries(
                  socialInteractions.reduce<Record<string, number>>((acc, s) => { acc[s.type] = (acc[s.type] || 0) + 1; return acc; }, {})
                ).map(([ch, cnt]) => (
                  <span key={ch} className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: ciTypeColor[ch] }} />
                    <span style={{ color: ciTypeColor[ch], ...mono }}>{cnt}</span>
                    <span className="text-[#4A5568]">{ciTypeLabel[ch]}</span>
                  </span>
                ))}
              </div>
            </button>

            {expandedSections.has("social") && (
              <div className="border-t border-[rgba(255,255,255,0.05)] px-5 pb-4">
                <div className="space-y-1 mt-4">
                  {socialInteractions.map((soc) => {
                    const rowKey = `caller-soc-${soc.id}`;
                    const isRowOpen = expandedRows.has(rowKey);
                    const Icon = ciTypeIcon[soc.type] || MessageSquare;
                    const color = ciTypeColor[soc.type];
                    return (
                      <div key={soc.id} className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
                        <button onClick={() => toggleRow(rowKey)} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(139,92,246,0.05)] transition-colors text-left">
                          <ChevronToggle open={isRowOpen} />
                          <Icon size={13} style={{ color }} className="flex-shrink-0" />
                          <span className="text-[11px] font-medium flex-shrink-0" style={{ color }}>{ciTypeLabel[soc.type]}</span>
                          <span className="text-[11px] text-[#718096]" style={mono}>{soc.date} {soc.time}</span>
                          <span className="text-[11px] text-[#A0AEC0] flex-1 px-2">{soc.topic}</span>
                          <span className="text-[11px] text-[#718096]" style={mono}>{soc.duration}</span>
                          <span className="text-[11px] text-[#A0AEC0] px-2">{soc.agent}</span>
                          <Badge color={soc.status === "Resolved" ? "green" : soc.status === "Pending" ? "amber" : soc.status === "Escalated" ? "red" : "gray"}>{soc.status}</Badge>
                          {soc.csat !== undefined && <span className="text-[11px] ml-2" style={{ color: soc.csat >= 4.5 ? C.green : soc.csat >= 4 ? C.amber : C.red, ...mono }}>{soc.csat}★</span>}
                        </button>
                        {isRowOpen && (
                          <div className="px-6 py-3 text-[11px] flex flex-wrap gap-5" style={{ background: `${color}07`, borderTop: "1px solid rgba(255,255,255,0.04)" }}>
                            <div><span className="text-[#4A5568]">ID </span><span className="text-white" style={mono}>{soc.id}</span></div>
                            <div><span className="text-[#4A5568]">Channel </span><span style={{ color }}>{ciTypeLabel[soc.type]}</span></div>
                            <div><span className="text-[#4A5568]">Date/Time </span><span className="text-[#A0AEC0]">{soc.date} {soc.time}</span></div>
                            <div><span className="text-[#4A5568]">Agent </span><span className="text-[#A0AEC0]">{soc.agent}</span></div>
                            <div><span className="text-[#4A5568]">Handle Time </span><span className="text-[#A0AEC0]" style={mono}>{soc.duration}</span></div>
                            <div><span className="text-[#4A5568]">Topic </span><span className="text-[#A0AEC0]">{soc.topic}</span></div>
                            <div><span className="text-[#4A5568]">Status </span><span className="text-[#A0AEC0]">{soc.status}</span></div>
                            {soc.csat !== undefined && <div><span className="text-[#4A5568]">CSAT </span><span style={{ color: soc.csat >= 4.5 ? C.green : soc.csat >= 4 ? C.amber : C.red }}>{soc.csat} / 5</span></div>}
                            {soc.notes && <div className="w-full"><span className="text-[#4A5568]">Notes </span><span className="text-[#FFB800]">{soc.notes}</span></div>}
                            <div className="ml-auto flex gap-2">
                              <Btn variant="ghost" size="xs"><Eye size={10} />View Thread</Btn>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function CallsReport() {
  const [view, setView] = useState<"chart" | "table">("chart");
  return (
    <div className="space-y-6">
      {/* Filters bar */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <Filter size={14} className="text-[#718096]" />
        {["Date Range: Last 7 days", "Queue: All", "Agent: All", "Direction: All", "Disposition: All"].map((f) => (
          <button
            key={f}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-[#A0AEC0] hover:text-white transition-colors"
            style={{ background: "rgba(0,102,204,0.1)", border: "1px solid rgba(0,102,204,0.2)" }}
          >
            {f} <ChevronDown size={10} />
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <Btn variant="ghost" size="xs"><RefreshCw size={11} />Reset</Btn>
          <Btn variant="primary" size="xs"><Download size={11} />Export CSV</Btn>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Inbound Calls" value="6,841" trend={12.4} icon={PhoneCall} color={C.blue} />
        <KPICard label="Outbound Calls" value="3,170" trend={-2.1} icon={Send} color={C.green} />
        <KPICard label="Missed / Abandoned" value="698" trend={8.3} icon={PhoneMissed} color={C.red} />
        <KPICard label="Transfer Rate" value="11.2" suffix="%" trend={-1.5} icon={GitBranch} color={C.amber} />
      </div>

      {/* Toggle */}
      <div className="flex items-center gap-2">
        <Btn variant={view === "chart" ? "primary" : "ghost"} size="sm" onClick={() => setView("chart")}>
          <BarChart2 size={12} />Chart View
        </Btn>
        <Btn variant={view === "table" ? "primary" : "ghost"} size="sm" onClick={() => setView("table")}>
          <Layers size={12} />Table View
        </Btn>
      </div>

      {view === "chart" ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="p-5" style={glass}>
            <SectionHeader title="Daily Call Volume" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weekData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...customTooltip("day")} />
                <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
                <Bar dataKey="inbound" name="Inbound" fill={C.blue} radius={[2, 2, 0, 0]} />
                <Bar dataKey="outbound" name="Outbound" fill={C.green} radius={[2, 2, 0, 0]} />
                <Bar dataKey="abandoned" name="Abandoned" fill={C.red} radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="p-5" style={glass}>
            <SectionHeader title="SLA Trend" />
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={weekData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[80, 100]} tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...customTooltip("day")} />
                <Line type="monotone" dataKey="sla" name="SLA %" stroke={C.teal} strokeWidth={2.5} dot={{ fill: C.teal, r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="p-5" style={glass}>
          <SectionHeader title="Call Detail Records" subtitle="Showing 50 of 10,011 records" />
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.06)]">
                  {["Call ID", "Timestamp", "Direction", "Queue", "Agent", "Duration", "Disposition", "CSAT"].map((h) => (
                    <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-4 whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 12 }, (_, i) => {
                  const dirs = ["Inbound", "Outbound", "Transfer"];
                  const queues = ["General Support", "Technical Help", "Billing", "Sales", "VIP"];
                  const disps = ["Resolved", "Escalated", "Callback", "Abandoned"];
                  const dir = dirs[i % 3];
                  const q = queues[i % 5];
                  const disp = disps[i % 4];
                  return (
                    <tr key={i} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors cursor-pointer">
                      <td className="py-2.5 pr-4 text-[#718096]" style={mono}>CC-{80241 + i}</td>
                      <td className="py-2.5 pr-4 text-[#A0AEC0]" style={mono}>2024-01-15 {String(9 + i % 8).padStart(2, "0")}:{String(i * 7 % 60).padStart(2, "0")}</td>
                      <td className="py-2.5 pr-4">
                        <Badge color={dir === "Inbound" ? "blue" : dir === "Outbound" ? "green" : "amber"}>{dir}</Badge>
                      </td>
                      <td className="py-2.5 pr-4 text-white">{q}</td>
                      <td className="py-2.5 pr-4 text-[#A0AEC0]">{agentsData[i % agentsData.length].name}</td>
                      <td className="py-2.5 pr-4 text-[#A0AEC0]" style={mono}>{agentsData[i % agentsData.length].avgHandle}</td>
                      <td className="py-2.5 pr-4">
                        <Badge color={disp === "Resolved" ? "green" : disp === "Escalated" ? "purple" : disp === "Abandoned" ? "red" : "amber"}>{disp}</Badge>
                      </td>
                      <td className="py-2.5 text-[#A0AEC0]" style={mono}>{(3.8 + Math.random() * 1.2).toFixed(1)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between mt-4 text-[11px] text-[#718096]">
            <span>Showing 1–12 of 10,011</span>
            <div className="flex gap-1">
              {[1, 2, 3, "...", 100].map((p, i) => (
                <button key={i} className={`w-7 h-7 rounded text-center ${p === 1 ? "bg-[#0066CC] text-white" : "hover:bg-[rgba(255,255,255,0.06)] text-[#A0AEC0]"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Breaks & Sessions data ────────────────────────────────────────────────────
type BreakSegment = { type: "call" | "break" | "lunch" | "training" | "available" | "offline"; start: string; end: string; label?: string };
const agentSessions: Record<string, BreakSegment[]> = {
  "Sarah Chen": [
    { type: "call", start: "08:00", end: "08:24", label: "General Support" },
    { type: "available", start: "08:24", end: "08:27" },
    { type: "call", start: "08:27", end: "08:52", label: "Technical Help" },
    { type: "break", start: "08:52", end: "09:07", label: "Short Break" },
    { type: "call", start: "09:07", end: "09:33" },
    { type: "call", start: "09:33", end: "09:55" },
    { type: "available", start: "09:55", end: "10:02" },
    { type: "call", start: "10:02", end: "10:29" },
    { type: "lunch", start: "10:29", end: "11:00", label: "Lunch Break" },
    { type: "call", start: "11:00", end: "11:28" },
    { type: "call", start: "11:28", end: "11:51" },
    { type: "break", start: "11:51", end: "12:06", label: "Short Break" },
    { type: "call", start: "12:06", end: "12:34" },
    { type: "call", start: "12:34", end: "13:01" },
    { type: "available", start: "13:01", end: "13:08" },
    { type: "call", start: "13:08", end: "13:30" },
  ],
  "Marcus Webb": [
    { type: "available", start: "08:00", end: "08:15" },
    { type: "call", start: "08:15", end: "08:48" },
    { type: "call", start: "08:48", end: "09:21" },
    { type: "break", start: "09:21", end: "09:36", label: "Short Break" },
    { type: "call", start: "09:36", end: "10:10" },
    { type: "call", start: "10:10", end: "10:45" },
    { type: "lunch", start: "10:45", end: "11:15", label: "Lunch Break" },
    { type: "call", start: "11:15", end: "11:50" },
    { type: "training", start: "11:50", end: "12:20", label: "Product Training" },
    { type: "call", start: "12:20", end: "12:55" },
    { type: "break", start: "12:55", end: "13:10", label: "Short Break" },
    { type: "call", start: "13:10", end: "13:30" },
  ],
  "Priya Patel": [
    { type: "call", start: "08:00", end: "08:21" },
    { type: "call", start: "08:21", end: "08:40" },
    { type: "call", start: "08:40", end: "09:02" },
    { type: "break", start: "09:02", end: "09:17", label: "Short Break" },
    { type: "call", start: "09:17", end: "09:38" },
    { type: "call", start: "09:38", end: "09:58" },
    { type: "call", start: "09:58", end: "10:20" },
    { type: "lunch", start: "10:20", end: "10:50", label: "Lunch Break" },
    { type: "call", start: "10:50", end: "11:12" },
    { type: "call", start: "11:12", end: "11:34" },
    { type: "call", start: "11:34", end: "11:56" },
    { type: "break", start: "11:56", end: "12:11", label: "Short Break" },
    { type: "call", start: "12:11", end: "12:35" },
    { type: "call", start: "12:35", end: "13:00" },
    { type: "available", start: "13:00", end: "13:30" },
  ],
};

const breakSummary = [
  { agent: "Sarah Chen", loginTime: "07:58", logoutTime: "—", totalOnCall: "4h 12m", totalBreak: "30m", totalLunch: "31m", totalAvail: "17m", totalTraining: "—", sessions: 12, breakCount: 2 },
  { agent: "Marcus Webb", loginTime: "08:00", logoutTime: "—", totalOnCall: "3h 45m", totalBreak: "30m", totalLunch: "30m", totalAvail: "15m", totalTraining: "30m", sessions: 9, breakCount: 2 },
  { agent: "Priya Patel", loginTime: "07:55", logoutTime: "—", totalOnCall: "4h 38m", totalBreak: "15m", totalLunch: "30m", totalAvail: "17m", totalTraining: "—", sessions: 14, breakCount: 1 },
  { agent: "James O'Brien", loginTime: "08:30", logoutTime: "—", totalOnCall: "2h 54m", totalBreak: "45m", totalLunch: "30m", totalAvail: "31m", totalTraining: "—", sessions: 7, breakCount: 3 },
  { agent: "Aisha Nakamura", loginTime: "07:45", logoutTime: "—", totalOnCall: "4h 55m", totalBreak: "15m", totalLunch: "30m", totalAvail: "10m", totalTraining: "—", sessions: 15, breakCount: 1 },
  { agent: "Carlos Rivera", loginTime: "09:00", logoutTime: "—", totalOnCall: "1h 22m", totalBreak: "30m", totalLunch: "30m", totalAvail: "48m", totalTraining: "1h 30m", sessions: 4, breakCount: 2 },
  { agent: "Emily Stone", loginTime: "08:00", logoutTime: "—", totalOnCall: "4h 02m", totalBreak: "30m", totalLunch: "31m", totalAvail: "27m", totalTraining: "—", sessions: 11, breakCount: 2 },
  { agent: "Devon Harris", loginTime: "08:15", logoutTime: "—", totalOnCall: "3h 28m", totalBreak: "30m", totalLunch: "30m", totalAvail: "22m", totalTraining: "—", sessions: 10, breakCount: 2 },
];

const segColors: Record<string, string> = {
  call: C.blue,
  available: C.green,
  break: C.amber,
  lunch: C.purple,
  training: C.teal,
  offline: "#2D3748",
};

function timeToMin(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

function AgentTimeline({ agent, segments }: { agent: string; segments: BreakSegment[] }) {
  const DAY_START = timeToMin("08:00");
  const DAY_END = timeToMin("13:30");
  const DAY_SPAN = DAY_END - DAY_START;

  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 mb-1.5">
        <span className="text-[12px] text-white font-medium w-32 flex-shrink-0">{agent}</span>
        <div className="flex-1 h-7 rounded-lg overflow-hidden flex relative" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
          {segments.map((seg, i) => {
            const left = ((timeToMin(seg.start) - DAY_START) / DAY_SPAN) * 100;
            const width = ((timeToMin(seg.end) - timeToMin(seg.start)) / DAY_SPAN) * 100;
            return (
              <div
                key={i}
                title={`${seg.type}${seg.label ? ` — ${seg.label}` : ""} · ${seg.start}–${seg.end}`}
                className="absolute top-0 h-full transition-all cursor-pointer hover:brightness-110"
                style={{
                  left: `${left}%`,
                  width: `${width}%`,
                  background: segColors[seg.type],
                  opacity: seg.type === "offline" ? 0.3 : 0.85,
                  borderRight: "1px solid rgba(0,0,0,0.3)",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AgentPerformance() {
  const [tab, setTab] = useState<"leaderboard" | "breaks">("leaderboard");
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Agents" value="312" icon={Users} color={C.blue} subvalue="On roster" />
        <KPICard label="Avg CSAT" value="4.5" suffix="/5" trend={0.3} icon={Star} color={C.purple} subvalue="This week" />
        <KPICard label="Avg Handle Time" value="4:38" trend={-3.1} icon={Clock} color={C.amber} />
        <KPICard label="Avg Occupancy" value="81.3" suffix="%" trend={2.4} icon={Activity} color={C.green} />
      </div>

      {/* Tab switcher */}
      <div className="flex items-center gap-1 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {[
          { id: "leaderboard" as const, label: "Leaderboard", icon: Users },
          { id: "breaks" as const, label: "Breaks & Sessions", icon: Clock },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-[12px] font-medium transition-all"
            style={
              tab === id
                ? { background: C.blue, color: "#fff", boxShadow: `0 0 16px ${C.blue}55` }
                : { color: "#718096" }
            }
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      {tab === "leaderboard" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 p-5" style={glass}>
            <SectionHeader
              title="Agent Leaderboard"
              subtitle="Ranked by calls handled — this week"
              actions={
                <>
                  <Btn variant="ghost" size="xs"><Filter size={11} />Filter</Btn>
                  <Btn variant="primary" size="xs"><Download size={11} />Export</Btn>
                </>
              }
            />
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.06)]">
                    {["#", "Agent", "Handled", "AHT", "CSAT", "SLA%", "Occ%", "Status"].map((h) => (
                      <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-4 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {agentsData.map((a, i) => (
                    <tr key={a.name} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors cursor-pointer">
                      <td className="py-3 pr-4">
                        <span
                          className="w-6 h-6 rounded flex items-center justify-center text-[11px] font-bold"
                          style={{ background: i < 3 ? `${[C.amber, "#C0C0C0", "#CD7F32"][i]}22` : "rgba(255,255,255,0.05)", color: i < 3 ? [C.amber, "#C0C0C0", "#CD7F32"][i] : "#718096" }}
                        >
                          {i + 1}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-white font-medium">{a.name}</td>
                      <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{a.handled}</td>
                      <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{a.avgHandle}</td>
                      <td className="py-3 pr-4" style={mono}>
                        <span style={{ color: a.csat >= 4.5 ? C.green : a.csat >= 4.0 ? C.amber : C.red }}>{a.csat}</span>
                      </td>
                      <td className="py-3 pr-4" style={mono}>
                        <span style={{ color: a.sla >= 95 ? C.green : a.sla >= 85 ? C.amber : C.red }}>{a.sla}%</span>
                      </td>
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${a.utilization}%`, background: a.utilization > 90 ? C.red : a.utilization > 75 ? C.green : C.amber }} />
                          </div>
                          <span className="text-[#A0AEC0]" style={mono}>{a.utilization}%</span>
                        </div>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center gap-1.5">
                          <StatusDot status={a.status} />
                          <span className="text-[#718096] capitalize">{a.status}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5" style={glass}>
            <SectionHeader title="Skills Comparison" subtitle="Top 3 agents" />
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={agentSkillsData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "#718096", fontSize: 10 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Sarah" dataKey="Sarah" stroke={C.blue} fill={C.blue} fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Marcus" dataKey="Marcus" stroke={C.green} fill={C.green} fillOpacity={0.15} strokeWidth={2} />
                <Radar name="Priya" dataKey="Priya" stroke={C.purple} fill={C.purple} fillOpacity={0.15} strokeWidth={2} />
                <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {[
                { name: "Top Performer", value: "Priya Patel", color: C.purple },
                { name: "Best CSAT", value: "Priya Patel · 4.9", color: C.green },
                { name: "Highest Volume", value: "Aisha Nakamura · 145", color: C.blue },
              ].map((s) => (
                <div key={s.name} className="flex items-center justify-between text-[11px]">
                  <span className="text-[#718096]">{s.name}</span>
                  <span className="font-semibold" style={{ color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "breaks" && (
        <div className="space-y-4">
          {/* KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <KPICard label="Avg Break Time" value="26m" trend={4.2} icon={Clock} color={C.amber} subvalue="Per agent today" />
            <KPICard label="Avg Lunch Duration" value="31m" icon={Clock} color={C.purple} subvalue="Target: 30m" />
            <KPICard label="Over-Break Agents" value="2" icon={AlertCircle} color={C.red} subvalue="James, Carlos" />
            <KPICard label="Avg Login Duration" value="6h 18m" icon={Activity} color={C.green} subvalue="On shift today" />
          </div>

          {/* Timeline + legend */}
          <div className="p-5" style={glass}>
            <SectionHeader
              title="Agent Session Timeline"
              subtitle="Today · 08:00 – 13:30 · Hover segments for details"
              actions={
                <>
                  <Btn variant="ghost" size="xs"><Filter size={11} />Agent</Btn>
                  <Btn variant="primary" size="xs"><Download size={11} />Export</Btn>
                </>
              }
            />

            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-5">
              {Object.entries(segColors).filter(([k]) => k !== "offline").map(([type, color]) => (
                <div key={type} className="flex items-center gap-1.5 text-[11px] text-[#718096]">
                  <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: color, opacity: 0.85 }} />
                  <span className="capitalize">{type === "available" ? "Available / Idle" : type === "call" ? "On Call" : type}</span>
                </div>
              ))}
            </div>

            {/* Time axis labels */}
            <div className="flex mb-2 ml-[140px]">
              {["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "13:30"].map((t) => (
                <div key={t} className="flex-1 text-[10px] text-[#4A5568] text-left" style={mono}>{t}</div>
              ))}
            </div>

            {/* Timelines */}
            {Object.entries(agentSessions).map(([agent, segs]) => (
              <AgentTimeline key={agent} agent={agent} segments={segs} />
            ))}
            <p className="text-[11px] text-[#4A5568] mt-2">+ 5 more agents — scroll or expand to view all</p>
          </div>

          {/* Break summary table */}
          <div className="p-5" style={glass}>
            <SectionHeader
              title="Break & Session Summary"
              subtitle="All agents — today"
              actions={<Btn variant="ghost" size="xs"><Download size={11} />CSV</Btn>}
            />
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.06)]">
                    {["Agent", "Login", "On Call", "Breaks", "Lunch", "Available", "Training", "Sessions", "Breaks Taken"].map((h) => (
                      <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-4 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {breakSummary.map((row) => (
                    <tr
                      key={row.agent}
                      onClick={() => setSelectedAgent(selectedAgent === row.agent ? null : row.agent)}
                      className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors cursor-pointer"
                      style={selectedAgent === row.agent ? { background: "rgba(0,102,204,0.08)" } : {}}
                    >
                      <td className="py-3 pr-4 text-white font-medium">{row.agent}</td>
                      <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{row.loginTime}</td>
                      <td className="py-3 pr-4 text-[#3399FF]" style={mono}>{row.totalOnCall}</td>
                      <td className="py-3 pr-4" style={mono}>
                        <span style={{ color: parseInt(row.totalBreak) > 30 ? C.red : C.amber }}>{row.totalBreak}</span>
                      </td>
                      <td className="py-3 pr-4" style={mono}>
                        <span style={{ color: parseInt(row.totalLunch) > 35 ? C.red : "#A0AEC0" }}>{row.totalLunch}</span>
                      </td>
                      <td className="py-3 pr-4 text-[#00C17C]" style={mono}>{row.totalAvail}</td>
                      <td className="py-3 pr-4 text-[#00D4D4]" style={mono}>{row.totalTraining || "—"}</td>
                      <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{row.sessions}</td>
                      <td className="py-3">
                        <div className="flex gap-1">
                          {Array.from({ length: row.breakCount }).map((_, i) => (
                            <span key={i} className="w-2 h-2 rounded-full" style={{ background: C.amber }} />
                          ))}
                          {row.totalTraining !== "—" && (
                            <span className="w-2 h-2 rounded-full" style={{ background: C.teal }} />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Expanded agent detail */}
            {selectedAgent && agentSessions[selectedAgent] && (
              <div className="mt-5 p-4 rounded-xl" style={{ background: "rgba(0,102,204,0.07)", border: "1px solid rgba(0,102,204,0.2)" }}>
                <div className="text-[12px] font-semibold text-white mb-3">{selectedAgent} — Detailed Session Log</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {agentSessions[selectedAgent].map((seg, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-2.5 rounded-lg text-[11px]"
                      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: segColors[seg.type] }} />
                      <span className="text-[#A0AEC0] capitalize flex-1">{seg.label || seg.type}</span>
                      <span className="text-[#718096]" style={mono}>{seg.start} – {seg.end}</span>
                      <span
                        className="font-medium"
                        style={{ ...mono, color: segColors[seg.type] }}
                      >
                        {Math.round((timeToMin(seg.end) - timeToMin(seg.start)))}m
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Agent Journey data ────────────────────────────────────────────────────────
type CallRecord = {
  id: string; time: string; duration: string; direction: "inbound" | "outbound";
  answered: boolean; queue: string; csat?: number; disposition: string;
};
type SocialRecord = {
  id: string; time: string; duration: string; channel: "whatsapp" | "chat" | "email" | "facebook" | "instagram";
  status: "resolved" | "pending" | "escalated" | "abandoned"; topic: string;
};
type BreakRecord = { type: "break" | "lunch" | "training" | "offline"; start: string; end: string; duration: string };
type AgentJourneyData = {
  name: string; loginTime: string; logoutTime: string;
  calls: CallRecord[]; social: SocialRecord[]; breaks: BreakRecord[];
};

const buildCalls = (seed: number): CallRecord[] => {
  const dirs: ("inbound" | "outbound")[] = ["inbound", "outbound", "inbound", "inbound", "outbound", "inbound"];
  const queues = ["General Support", "Technical Help", "Billing", "Sales", "VIP"];
  const disps = ["Resolved", "Escalated", "Callback", "Transferred", "Resolved", "Resolved"];
  const times = ["08:02","08:31","09:04","09:41","10:12","10:48","11:15","11:52","12:18","12:44","13:10","13:37","14:05","14:29","14:58"];
  const durs = ["3:12","5:44","2:08","7:23","4:55","6:11","1:48","8:02","3:34","5:16","4:40","2:55","6:38","3:21","5:09"];
  return times.map((t, i) => ({
    id: `C-${8800 + seed * 20 + i}`,
    time: t,
    duration: durs[i % durs.length],
    direction: dirs[(i + seed) % dirs.length],
    answered: !((i + seed) % 5 === 3),
    queue: queues[(i + seed) % queues.length],
    csat: ((i + seed) % 5 === 3) ? undefined : parseFloat((3.7 + ((i * seed * 13) % 13) / 10).toFixed(1)),
    disposition: disps[(i + seed) % disps.length],
  }));
};

const buildSocial = (seed: number): SocialRecord[] => {
  const channels: SocialRecord["channel"][] = ["whatsapp","chat","email","facebook","instagram","whatsapp","chat","email"];
  const statuses: SocialRecord["status"][] = ["resolved","resolved","pending","escalated","resolved","abandoned","resolved","resolved"];
  const topics = ["Account query","Password reset","Billing issue","Product info","Refund request","Technical fault","Delivery update","Complaint"];
  const times = ["08:15","09:22","10:05","11:33","12:07","13:45","14:21","15:02"];
  const durs = ["6:20","3:44","12:18","8:55","4:10","2:30","9:45","5:58"];
  return times.map((t, i) => ({
    id: `S-${4400 + seed * 10 + i}`,
    time: t,
    duration: durs[i % durs.length],
    channel: channels[(i + seed) % channels.length],
    status: statuses[(i + seed) % statuses.length],
    topic: topics[(i + seed) % topics.length],
  }));
};

const buildBreaks = (): BreakRecord[] => [
  { type: "break", start: "10:00", end: "10:15", duration: "15m" },
  { type: "lunch", start: "12:00", end: "12:30", duration: "30m" },
  { type: "break", start: "14:30", end: "14:45", duration: "15m" },
];

const journeyAgents: AgentJourneyData[] = agentsData.map((a, i) => ({
  name: a.name,
  loginTime: ["07:58","08:00","07:55","08:30","07:45","09:00","08:00","08:15"][i],
  logoutTime: "—",
  calls: buildCalls(i + 1),
  social: buildSocial(i + 1),
  breaks: buildBreaks(),
}));

const channelMeta: Record<string, { label: string; color: string }> = {
  whatsapp: { label: "WhatsApp", color: "#25D366" },
  chat: { label: "Live Chat", color: C.blue },
  email: { label: "Email", color: C.purple },
  facebook: { label: "Facebook", color: "#1877F2" },
  instagram: { label: "Instagram", color: "#E1306C" },
};

const breakTypeMeta: Record<string, { color: string }> = {
  break: { color: C.amber },
  lunch: { color: C.purple },
  training: { color: C.teal },
  offline: { color: "#4A5568" },
};

function ChevronToggle({ open }: { open: boolean }) {
  return (
    <ChevronRight
      size={14}
      className="transition-transform flex-shrink-0 text-[#718096]"
      style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
    />
  );
}

function AgentJourney() {
  const [expandedAgents, setExpandedAgents] = useState<Set<string>>(new Set());
  const [expandedSections, setExpandedSections] = useState<Record<string, Set<string>>>({});
  const [expandedCalls, setExpandedCalls] = useState<Set<string>>(new Set());
  const [expandedSocial, setExpandedSocial] = useState<Set<string>>(new Set());
  const [expandedBreaks, setExpandedBreaks] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  const toggleAgent = (name: string) => {
    setExpandedAgents((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  const toggleSection = (agent: string, section: string) => {
    setExpandedSections((prev) => {
      const agentSecs = new Set(prev[agent] || []);
      agentSecs.has(section) ? agentSecs.delete(section) : agentSecs.add(section);
      return { ...prev, [agent]: agentSecs };
    });
  };

  const isSectionOpen = (agent: string, section: string) =>
    !!(expandedSections[agent]?.has(section));

  const toggleSet = (
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    key: string
  ) => setter((prev) => { const n = new Set(prev); n.has(key) ? n.delete(key) : n.add(key); return n; });

  const filtered = journeyAgents.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5">
      {/* Top filters */}
      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="relative">
          <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search agent..."
            className="pl-8 pr-3 py-1.5 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none w-44"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
          />
        </div>
        {["Date: Today", "Queue: All", "Channel: All"].map((f) => (
          <button key={f} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-[#A0AEC0]" style={{ background: "rgba(0,102,204,0.08)", border: "1px solid rgba(0,102,204,0.2)" }}>
            {f}<ChevronDown size={10} />
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <Btn variant="primary" size="xs"><Download size={11} />Export</Btn>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Calls" value="186" icon={Phone} color={C.blue} subvalue="All agents today" />
        <KPICard label="Social Interactions" value="64" icon={MessageSquare} color={C.green} subvalue="All channels" />
        <KPICard label="Avg Break Time" value="60m" icon={Clock} color={C.amber} subvalue="Per agent" />
        <KPICard label="Answered Rate" value="87.1" suffix="%" trend={1.4} icon={CheckCircle} color={C.purple} />
      </div>

      {/* Agent cards */}
      <div className="space-y-3">
        {filtered.map((agent) => {
          const isOpen = expandedAgents.has(agent.name);
          const callsOpen = isSectionOpen(agent.name, "calls");
          const socialOpen = isSectionOpen(agent.name, "social");
          const breaksOpen = isSectionOpen(agent.name, "breaks");

          const totalCalls = agent.calls.length;
          const inbound = agent.calls.filter((c) => c.direction === "inbound").length;
          const outbound = agent.calls.filter((c) => c.direction === "outbound").length;
          const answered = agent.calls.filter((c) => c.answered).length;
          const missed = agent.calls.filter((c) => !c.answered).length;

          const socialByChannel = agent.social.reduce<Record<string, number>>((acc, s) => {
            acc[s.channel] = (acc[s.channel] || 0) + 1;
            return acc;
          }, {});
          const socialResolved = agent.social.filter((s) => s.status === "resolved").length;

          const agentInfo = agentsData.find((a) => a.name === agent.name);

          return (
            <div key={agent.name} style={glass} className="overflow-hidden rounded-xl">
              {/* Agent header row — always visible */}
              <button
                onClick={() => toggleAgent(agent.name)}
                className="w-full flex items-center gap-4 p-4 hover:bg-[rgba(0,102,204,0.04)] transition-colors text-left"
              >
                <ChevronToggle open={isOpen} />

                {/* Avatar */}
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-[13px] flex-shrink-0 text-white"
                  style={{ background: `linear-gradient(135deg, ${C.blue}, ${C.blueMid})` }}>
                  {agent.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>

                {/* Name + login */}
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-semibold text-white">{agent.name}</div>
                  <div className="text-[11px] text-[#718096]">
                    Login <span className="text-[#A0AEC0]" style={mono}>{agent.loginTime}</span>
                    <span className="mx-2 text-[#2D3748]">·</span>
                    <StatusDot status={agentInfo?.status || "available"} />
                    <span className="ml-1.5 capitalize">{agentInfo?.status}</span>
                  </div>
                </div>

                {/* Day totals — pill summary */}
                <div className="hidden md:flex items-center gap-3 flex-shrink-0">
                  {[
                    { label: "Calls", value: totalCalls, color: C.blue },
                    { label: "Answered", value: answered, color: C.green },
                    { label: "Missed", value: missed, color: C.red },
                    { label: "Social", value: agent.social.length, color: C.purple },
                    { label: "Breaks", value: agent.breaks.length, color: C.amber },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center px-3 py-1.5 rounded-lg" style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}>
                      <div className="text-[14px] font-bold" style={{ color: stat.color, ...mono }}>{stat.value}</div>
                      <div className="text-[10px] text-[#718096]">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </button>

              {/* Expanded agent body */}
              {isOpen && (
                <div className="border-t border-[rgba(255,255,255,0.05)]">

                  {/* ── CALLS SECTION ─────────────────────────────────── */}
                  <div className="border-b border-[rgba(255,255,255,0.04)]">
                    <button
                      onClick={() => toggleSection(agent.name, "calls")}
                      className="w-full flex items-center gap-3 px-6 py-3 hover:bg-[rgba(0,102,204,0.05)] transition-colors text-left"
                    >
                      <ChevronToggle open={callsOpen} />
                      <Phone size={13} style={{ color: C.blue }} className="flex-shrink-0" />
                      <span className="text-[12px] font-semibold text-white flex-1">Calls</span>
                      {/* inline totals */}
                      <div className="flex items-center gap-4 text-[11px]">
                        {[
                          { label: "Total", value: totalCalls, color: "#A0AEC0" },
                          { label: "Inbound", value: inbound, color: C.blue },
                          { label: "Outbound", value: outbound, color: C.green },
                          { label: "Answered", value: answered, color: C.green },
                          { label: "Missed", value: missed, color: C.red },
                        ].map((s) => (
                          <span key={s.label} className="flex items-center gap-1">
                            <span className="text-[#4A5568]">{s.label}:</span>
                            <span className="font-semibold" style={{ color: s.color, ...mono }}>{s.value}</span>
                          </span>
                        ))}
                      </div>
                    </button>

                    {callsOpen && (
                      <div className="px-6 pb-4">
                        {/* Sub-totals strip */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                          {[
                            { label: "Inbound", value: inbound, pct: Math.round((inbound/totalCalls)*100), color: C.blue },
                            { label: "Outbound", value: outbound, pct: Math.round((outbound/totalCalls)*100), color: C.green },
                            { label: "Answered", value: answered, pct: Math.round((answered/totalCalls)*100), color: C.green },
                            { label: "Missed / Unanswered", value: missed, pct: Math.round((missed/totalCalls)*100), color: C.red },
                          ].map((stat) => (
                            <div key={stat.label} className="p-3 rounded-lg" style={{ background: `${stat.color}10`, border: `1px solid ${stat.color}25` }}>
                              <div className="text-[18px] font-bold mb-0.5" style={{ color: stat.color, ...mono }}>{stat.value}</div>
                              <div className="text-[10px] text-[#718096]">{stat.label}</div>
                              <div className="text-[10px] mt-1" style={{ color: stat.color }}>{stat.pct}%</div>
                            </div>
                          ))}
                        </div>

                        {/* Individual call rows */}
                        <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                          <table className="w-full text-[11px]">
                            <thead>
                              <tr style={{ background: "rgba(255,255,255,0.03)" }}>
                                {["", "Call ID", "Time", "Direction", "Duration", "Queue", "Status", "Disposition", "CSAT"].map((h) => (
                                  <th key={h} className="px-3 py-2 text-left text-[#718096] font-medium whitespace-nowrap">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {agent.calls.map((call) => {
                                const callKey = `${agent.name}-${call.id}`;
                                const callExpanded = expandedCalls.has(callKey);
                                return (
                                  <>
                                    <tr
                                      key={call.id}
                                      onClick={() => toggleSet(setExpandedCalls, callKey)}
                                      className="border-t border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors cursor-pointer"
                                    >
                                      <td className="px-3 py-2.5">
                                        <ChevronToggle open={callExpanded} />
                                      </td>
                                      <td className="px-3 py-2.5 text-[#718096]" style={mono}>{call.id}</td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0]" style={mono}>{call.time}</td>
                                      <td className="px-3 py-2.5">
                                        <Badge color={call.direction === "inbound" ? "blue" : "green"}>{call.direction}</Badge>
                                      </td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0]" style={mono}>{call.answered ? call.duration : "—"}</td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0] whitespace-nowrap">{call.queue}</td>
                                      <td className="px-3 py-2.5">
                                        {call.answered
                                          ? <span className="flex items-center gap-1 text-[#00C17C]"><CheckCircle size={10} />Answered</span>
                                          : <span className="flex items-center gap-1 text-[#FF4757]"><XCircle size={10} />Missed</span>}
                                      </td>
                                      <td className="px-3 py-2.5">
                                        {call.answered
                                          ? <Badge color={call.disposition === "Resolved" ? "green" : call.disposition === "Escalated" ? "red" : "amber"}>{call.disposition}</Badge>
                                          : <span className="text-[#4A5568]">—</span>}
                                      </td>
                                      <td className="px-3 py-2.5" style={mono}>
                                        {call.csat !== undefined
                                          ? <span style={{ color: call.csat >= 4.5 ? C.green : call.csat >= 4 ? C.amber : C.red }}>{call.csat}</span>
                                          : <span className="text-[#4A5568]">—</span>}
                                      </td>
                                    </tr>
                                    {callExpanded && (
                                      <tr key={`${call.id}-detail`} style={{ background: "rgba(0,102,204,0.04)" }}>
                                        <td colSpan={9} className="px-6 py-3">
                                          <div className="flex flex-wrap gap-6 text-[11px]">
                                            <div><span className="text-[#718096]">Call ID </span><span className="text-white font-semibold" style={mono}>{call.id}</span></div>
                                            <div><span className="text-[#718096]">Started </span><span className="text-[#A0AEC0]" style={mono}>{call.time}</span></div>
                                            <div><span className="text-[#718096]">Handle Time </span><span className="text-[#A0AEC0]" style={mono}>{call.answered ? call.duration : "Not answered"}</span></div>
                                            <div><span className="text-[#718096]">Queue </span><span className="text-[#A0AEC0]">{call.queue}</span></div>
                                            <div><span className="text-[#718096]">Outcome </span>
                                              {call.answered
                                                ? <span className="text-[#00C17C]">{call.disposition}</span>
                                                : <span className="text-[#FF4757]">Missed — No answer</span>}
                                            </div>
                                            {call.csat !== undefined && (
                                              <div><span className="text-[#718096]">CSAT </span><span style={{ color: call.csat >= 4.5 ? C.green : call.csat >= 4 ? C.amber : C.red }}>{call.csat} / 5.0</span></div>
                                            )}
                                            <div className="flex gap-2 ml-auto">
                                              <Btn variant="ghost" size="xs"><Eye size={10} />Recording</Btn>
                                              <Btn variant="ghost" size="xs"><FileText size={10} />Transcript</Btn>
                                            </div>
                                          </div>
                                        </td>
                                      </tr>
                                    )}
                                  </>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ── SOCIAL MEDIA SECTION ──────────────────────────── */}
                  <div className="border-b border-[rgba(255,255,255,0.04)]">
                    <button
                      onClick={() => toggleSection(agent.name, "social")}
                      className="w-full flex items-center gap-3 px-6 py-3 hover:bg-[rgba(139,92,246,0.05)] transition-colors text-left"
                    >
                      <ChevronToggle open={socialOpen} />
                      <MessageSquare size={13} style={{ color: C.purple }} className="flex-shrink-0" />
                      <span className="text-[12px] font-semibold text-white flex-1">Social & Digital Channels</span>
                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="text-[#4A5568]">Total:</span>
                        <span className="font-semibold text-white" style={mono}>{agent.social.length}</span>
                        {Object.entries(socialByChannel).map(([ch, count]) => (
                          <span key={ch} className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ background: channelMeta[ch]?.color }} />
                            <span style={{ color: channelMeta[ch]?.color, ...mono }}>{count}</span>
                            <span className="text-[#4A5568]">{channelMeta[ch]?.label}</span>
                          </span>
                        ))}
                        <span className="text-[#4A5568]">·</span>
                        <span className="text-[#00C17C]" style={mono}>{socialResolved}</span>
                        <span className="text-[#4A5568]">resolved</span>
                      </div>
                    </button>

                    {socialOpen && (
                      <div className="px-6 pb-4">
                        {/* Channel sub-totals */}
                        <div className="flex flex-wrap gap-3 mb-4">
                          {Object.entries(socialByChannel).map(([ch, count]) => {
                            const meta = channelMeta[ch] || { label: ch, color: C.blue };
                            return (
                              <div key={ch} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[11px]" style={{ background: `${meta.color}12`, border: `1px solid ${meta.color}28` }}>
                                <span className="w-2.5 h-2.5 rounded-full" style={{ background: meta.color }} />
                                <span className="text-[#A0AEC0]">{meta.label}</span>
                                <span className="font-bold" style={{ color: meta.color, ...mono }}>{count}</span>
                              </div>
                            );
                          })}
                          <div className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[11px]" style={{ background: "rgba(0,193,124,0.1)", border: "1px solid rgba(0,193,124,0.2)" }}>
                            <CheckCircle size={11} style={{ color: C.green }} />
                            <span className="text-[#A0AEC0]">Resolved</span>
                            <span className="font-bold text-[#00C17C]" style={mono}>{socialResolved}</span>
                          </div>
                        </div>

                        {/* Individual social rows */}
                        <div className="overflow-x-auto rounded-lg" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                          <table className="w-full text-[11px]">
                            <thead>
                              <tr style={{ background: "rgba(255,255,255,0.03)" }}>
                                {["", "ID", "Time", "Channel", "Duration", "Topic", "Status"].map((h) => (
                                  <th key={h} className="px-3 py-2 text-left text-[#718096] font-medium whitespace-nowrap">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {agent.social.map((soc) => {
                                const socKey = `${agent.name}-${soc.id}`;
                                const socExpanded = expandedSocial.has(socKey);
                                const meta = channelMeta[soc.channel] || { label: soc.channel, color: C.blue };
                                return (
                                  <>
                                    <tr
                                      key={soc.id}
                                      onClick={() => toggleSet(setExpandedSocial, socKey)}
                                      className="border-t border-[rgba(255,255,255,0.03)] hover:bg-[rgba(139,92,246,0.05)] transition-colors cursor-pointer"
                                    >
                                      <td className="px-3 py-2.5"><ChevronToggle open={socExpanded} /></td>
                                      <td className="px-3 py-2.5 text-[#718096]" style={mono}>{soc.id}</td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0]" style={mono}>{soc.time}</td>
                                      <td className="px-3 py-2.5">
                                        <span className="flex items-center gap-1.5 text-[11px] font-medium" style={{ color: meta.color }}>
                                          <span className="w-2 h-2 rounded-full" style={{ background: meta.color }} />
                                          {meta.label}
                                        </span>
                                      </td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0]" style={mono}>{soc.duration}</td>
                                      <td className="px-3 py-2.5 text-[#A0AEC0]">{soc.topic}</td>
                                      <td className="px-3 py-2.5">
                                        <Badge color={soc.status === "resolved" ? "green" : soc.status === "pending" ? "amber" : soc.status === "escalated" ? "red" : "gray"}>
                                          {soc.status}
                                        </Badge>
                                      </td>
                                    </tr>
                                    {socExpanded && (
                                      <tr key={`${soc.id}-detail`} style={{ background: "rgba(139,92,246,0.04)" }}>
                                        <td colSpan={7} className="px-6 py-3">
                                          <div className="flex flex-wrap gap-6 text-[11px]">
                                            <div><span className="text-[#718096]">Interaction ID </span><span className="text-white font-semibold" style={mono}>{soc.id}</span></div>
                                            <div><span className="text-[#718096]">Channel </span><span style={{ color: meta.color }}>{meta.label}</span></div>
                                            <div><span className="text-[#718096]">Start Time </span><span className="text-[#A0AEC0]" style={mono}>{soc.time}</span></div>
                                            <div><span className="text-[#718096]">Handle Time </span><span className="text-[#A0AEC0]" style={mono}>{soc.duration}</span></div>
                                            <div><span className="text-[#718096]">Topic </span><span className="text-[#A0AEC0]">{soc.topic}</span></div>
                                            <div><span className="text-[#718096]">Status </span>
                                              <span style={{ color: soc.status === "resolved" ? C.green : soc.status === "pending" ? C.amber : C.red }} className="capitalize">{soc.status}</span>
                                            </div>
                                            <div className="ml-auto flex gap-2">
                                              <Btn variant="ghost" size="xs"><Eye size={10} />View Chat</Btn>
                                            </div>
                                          </div>
                                        </td>
                                      </tr>
                                    )}
                                  </>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* ── BREAKS SECTION ────────────────────────────────── */}
                  <div>
                    <button
                      onClick={() => toggleSection(agent.name, "breaks")}
                      className="w-full flex items-center gap-3 px-6 py-3 hover:bg-[rgba(255,184,0,0.04)] transition-colors text-left"
                    >
                      <ChevronToggle open={breaksOpen} />
                      <Clock size={13} style={{ color: C.amber }} className="flex-shrink-0" />
                      <span className="text-[12px] font-semibold text-white flex-1">Breaks & Pause Events</span>
                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="text-[#4A5568]">Total:</span>
                        <span className="font-semibold text-[#FFB800]" style={mono}>{agent.breaks.length}</span>
                        <span className="text-[#4A5568]">·</span>
                        <span className="text-[#A0AEC0]">60m total break time</span>
                      </div>
                    </button>

                    {breaksOpen && (
                      <div className="px-6 pb-4">
                        <div className="space-y-2">
                          {agent.breaks.map((br, i) => {
                            const brKey = `${agent.name}-break-${i}`;
                            const brExpanded = expandedBreaks.has(brKey);
                            const meta = breakTypeMeta[br.type] || { color: C.amber };
                            return (
                              <div key={i} className="rounded-lg overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                                <button
                                  onClick={() => toggleSet(setExpandedBreaks, brKey)}
                                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.03)] transition-colors text-left"
                                >
                                  <ChevronToggle open={brExpanded} />
                                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: meta.color }} />
                                  <span className="text-[12px] text-white capitalize font-medium">{br.type === "break" ? "Short Break" : br.type.charAt(0).toUpperCase() + br.type.slice(1)}</span>
                                  <span className="text-[11px] text-[#718096] ml-2" style={mono}>{br.start} – {br.end}</span>
                                  <span className="ml-auto text-[11px] font-semibold" style={{ color: meta.color, ...mono }}>{br.duration}</span>
                                </button>
                                {brExpanded && (
                                  <div className="px-6 py-3 text-[11px] flex flex-wrap gap-6" style={{ background: `${meta.color}08`, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                                    <div><span className="text-[#718096]">Type </span><span className="capitalize text-[#A0AEC0]">{br.type}</span></div>
                                    <div><span className="text-[#718096]">Start </span><span className="text-[#A0AEC0]" style={mono}>{br.start}</span></div>
                                    <div><span className="text-[#718096]">End </span><span className="text-[#A0AEC0]" style={mono}>{br.end}</span></div>
                                    <div><span className="text-[#718096]">Duration </span><span style={{ color: meta.color, ...mono }}>{br.duration}</span></div>
                                    <div><span className="text-[#718096]">Policy </span><span className="text-[#A0AEC0]">{br.type === "lunch" ? "Mandatory 30m" : br.type === "training" ? "Scheduled session" : "Allowed 2× / shift"}</span></div>
                                    <div><span className="text-[#718096]">Within Policy </span>
                                      <span className="text-[#00C17C]"><CheckCircle size={10} className="inline mr-1" />Yes</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QueuePerformance() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Queues" value="6" icon={GitBranch} color={C.blue} />
        <KPICard label="Overall SLA" value="92.3" suffix="%" trend={-1.8} icon={Target} color={C.green} />
        <KPICard label="Avg Wait Time" value="1:47" trend={12.4} icon={Clock} color={C.amber} />
        <KPICard label="Abandon Rate" value="8.5" suffix="%" trend={3.2} icon={PhoneMissed} color={C.red} />
      </div>

      <div className="p-5" style={glass}>
        <SectionHeader title="Queue Performance — Detailed" subtitle="Real-time + historical" actions={<Btn variant="primary" size="xs"><Download size={11} />Export</Btn>} />
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                {["Queue Name", "Waiting", "Handling", "Avg Wait", "Max Wait", "Avg Handle", "SLA%", "Abandoned", "Agents", "Status"].map((h) => (
                  <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {queuesData.map((q) => {
                const maxWait = `${Math.floor(parseFloat(q.avgWait) * 2.3 + 0.5)}:${String(Math.round((parseFloat(q.avgWait.split(":")[1] || "0") * 2.3) % 60)).padStart(2, "0")}`;
                const status = q.sla >= 95 ? "healthy" : q.sla >= 80 ? "warning" : "critical";
                return (
                  <tr key={q.queue} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors">
                    <td className="py-3 pr-4 text-white font-medium whitespace-nowrap">{q.queue}</td>
                    <td className="py-3 pr-4" style={mono}>
                      <span style={{ color: q.waiting > 15 ? C.red : q.waiting > 8 ? C.amber : C.green }}>{q.waiting}</span>
                    </td>
                    <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{q.handling}</td>
                    <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{q.avgWait}</td>
                    <td className="py-3 pr-4 text-[#718096]" style={mono}>{maxWait}</td>
                    <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{agentsData[q.agents % agentsData.length].avgHandle}</td>
                    <td className="py-3 pr-4" style={mono}>
                      <span style={{ color: q.sla >= 95 ? C.green : q.sla >= 80 ? C.amber : C.red }}>{q.sla}%</span>
                    </td>
                    <td className="py-3 pr-4 text-[#FF4757]" style={mono}>{q.abandoned}</td>
                    <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{q.agents}</td>
                    <td className="py-3">
                      <Badge color={status === "healthy" ? "green" : status === "warning" ? "amber" : "red"}>{status}</Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5" style={glass}>
          <SectionHeader title="SLA by Queue — This Week" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={queuesData.map((q) => ({ name: q.queue.split(" ")[0], sla: q.sla, target: 95 }))} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: "#718096", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis domain={[60, 100]} tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("name")} />
              <Bar dataKey="sla" name="SLA%" fill={C.blue} radius={[3, 3, 0, 0]} />
              <Bar dataKey="target" name="Target" fill="rgba(255,255,255,0.1)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5" style={glass}>
          <SectionHeader title="Abandon Rate Trend" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weekData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gAband2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.red} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={C.red} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("day")} />
              <Area type="monotone" dataKey="abandoned" name="Abandoned" stroke={C.red} strokeWidth={2} fill="url(#gAband2)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function CampaignAnalytics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Active Campaigns" value="3" icon={Megaphone} color={C.blue} />
        <KPICard label="Total Contacts" value="14,300" trend={5.2} icon={Users} color={C.green} />
        <KPICard label="Avg Conversion" value="16.1" suffix="%" trend={2.8} icon={Target} color={C.purple} />
        <KPICard label="Revenue Generated" value="$284K" trend={11.4} icon={Zap} color={C.amber} />
      </div>
      <div className="p-5" style={glass}>
        <SectionHeader title="Campaign Overview" actions={<><Btn variant="primary" size="xs"><Plus size={11} />New Campaign</Btn></>} />
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                {["Campaign", "Type", "Total", "Contacted", "Converted", "Rate", "Status", "Actions"].map((h) => (
                  <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {campaignData.map((c) => (
                <tr key={c.name} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors">
                  <td className="py-3 pr-4 text-white font-medium">{c.name}</td>
                  <td className="py-3 pr-4"><Badge color="blue">{c.type}</Badge></td>
                  <td className="py-3 pr-4 text-[#A0AEC0]" style={mono}>{c.total.toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                        <div className="h-full rounded-full bg-[#0066CC]" style={{ width: `${(c.contacted / c.total) * 100}%` }} />
                      </div>
                      <span className="text-[#A0AEC0]" style={mono}>{c.contacted.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-[#00C17C]" style={mono}>{c.converted.toLocaleString()}</td>
                  <td className="py-3 pr-4 font-semibold" style={{ ...mono, color: parseFloat(c.rate) > 15 ? C.green : C.amber }}>{c.rate}</td>
                  <td className="py-3 pr-4">
                    <Badge color={c.status === "active" ? "green" : c.status === "paused" ? "amber" : "gray"}>{c.status}</Badge>
                  </td>
                  <td className="py-3">
                    <Btn variant="ghost" size="xs"><Eye size={11} /></Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function AIInsightsDashboard() {
  return (
    <div className="space-y-6">
      {/* Header banner */}
      <div
        className="p-5 rounded-xl flex items-center gap-4"
        style={{ background: "linear-gradient(135deg, rgba(0,102,204,0.2) 0%, rgba(139,92,246,0.15) 100%)", border: "1px solid rgba(0,102,204,0.3)" }}
      >
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "rgba(0,102,204,0.3)" }}>
          <Brain size={22} className="text-[#3399FF]" />
        </div>
        <div>
          <h2 className="text-white font-semibold">AI Insights Engine</h2>
          <p className="text-[12px] text-[#A0AEC0] mt-0.5">
            Powered by predictive analytics · <span className="text-[#3399FF]">14 models active</span> · Last inference: 23s ago
          </p>
        </div>
        <div className="ml-auto flex gap-2">
          <Btn variant="outline" size="sm"><RefreshCw size={12} />Retrain</Btn>
          <Btn variant="primary" size="sm"><Download size={12} />Export Report</Btn>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Active Recommendations" value="14" icon={AlertCircle} color={C.blue} />
        <KPICard label="Avg Confidence Score" value="88.4" suffix="%" trend={2.1} icon={Target} color={C.green} />
        <KPICard label="Actions Taken" value="31" icon={CheckCircle} color={C.purple} subvalue="This week" />
        <KPICard label="Estimated Savings" value="$42K" trend={18.3} icon={Zap} color={C.amber} subvalue="From AI actions" />
      </div>

      {/* Insights cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {aiInsights.map((ins, i) => (
          <div
            key={i}
            className="p-5 rounded-xl"
            style={{
              background: ins.type === "critical" ? "rgba(255,71,87,0.07)" : ins.type === "warning" ? "rgba(255,184,0,0.07)" : ins.type === "opportunity" ? "rgba(0,193,124,0.07)" : "rgba(0,102,204,0.07)",
              border: `1px solid ${ins.type === "critical" ? "rgba(255,71,87,0.25)" : ins.type === "warning" ? "rgba(255,184,0,0.25)" : ins.type === "opportunity" ? "rgba(0,193,124,0.25)" : "rgba(0,102,204,0.25)"}`,
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertCircle
                  size={16}
                  style={{ color: ins.type === "critical" ? C.red : ins.type === "warning" ? C.amber : ins.type === "opportunity" ? C.green : C.blue }}
                />
                <span className="font-semibold text-white text-[13px]">{ins.title}</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge color={ins.impact === "High" ? "red" : "amber"}>{ins.impact} Impact</Badge>
                <span className="text-[11px] text-[#718096]" style={mono}>{ins.confidence}% conf.</span>
              </div>
            </div>
            <p className="text-[12px] text-[#A0AEC0] leading-relaxed mb-4">{ins.description}</p>
            <div
              className="flex items-center gap-2 p-2.5 rounded-lg text-[11px]"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <Zap size={12} className="text-[#3399FF] flex-shrink-0" />
              <span className="text-[#A0AEC0]">Recommended action:</span>
              <span className="text-white font-medium">{ins.action}</span>
              <Btn variant="primary" size="xs" className="ml-auto flex-shrink-0">Apply</Btn>
            </div>
          </div>
        ))}
      </div>

      {/* Sentiment chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5" style={glass}>
          <SectionHeader title="Customer Sentiment — Today" subtitle="NLP analysis across all channels" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={sentimentData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="gPos" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.green} stopOpacity={0.4} />
                  <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gNeg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.red} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={C.red} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("time")} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
              <Area type="monotone" dataKey="positive" name="Positive" stroke={C.green} strokeWidth={2} fill="url(#gPos)" />
              <Area type="monotone" dataKey="neutral" name="Neutral" stroke={C.amber} strokeWidth={2} fill="none" strokeDasharray="4 2" />
              <Area type="monotone" dataKey="negative" name="Negative" stroke={C.red} strokeWidth={2} fill="url(#gNeg)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Topic clusters */}
        <div className="p-5" style={glass}>
          <SectionHeader title="Top Call Topics" subtitle="AI-extracted intent clusters" />
          <div className="space-y-3 mt-2">
            {[
              { topic: "Password Reset / Account Access", count: 312, pct: 23, color: C.blue },
              { topic: "Billing Dispute", count: 187, pct: 14, color: C.red },
              { topic: "Product Return / Refund", count: 156, pct: 11, color: C.amber },
              { topic: "Technical Troubleshooting", count: 142, pct: 10, color: C.purple },
              { topic: "New Feature Inquiry", count: 98, pct: 7, color: C.green },
              { topic: "Account Upgrade", count: 87, pct: 6, color: C.teal },
              { topic: "Other", count: 389, pct: 29, color: "#718096" },
            ].map((t) => (
              <div key={t.topic}>
                <div className="flex items-center justify-between mb-1 text-[11px]">
                  <span className="text-[#A0AEC0] truncate mr-2">{t.topic}</span>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-[#718096]" style={mono}>{t.count}</span>
                    <span className="font-semibold" style={{ color: t.color, ...mono }}>{t.pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width: `${t.pct}%`, background: t.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EmailAnalytics() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Emails Today" value="8,039" trend={4.2} icon={Mail} color={C.blue} />
        <KPICard label="First Response Time" value="2:14h" trend={-8.1} icon={Clock} color={C.green} />
        <KPICard label="Resolution Rate" value="87.3" suffix="%" trend={1.4} icon={CheckCircle} color={C.purple} />
        <KPICard label="Pending / Backlog" value="584" trend={12.3} icon={Inbox} color={C.amber} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5" style={glass}>
          <SectionHeader title="Email Volume — 7 Days" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={emailData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("day")} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
              <Bar dataKey="received" name="Received" fill={C.blue} radius={[2, 2, 0, 0]} />
              <Bar dataKey="resolved" name="Resolved" fill={C.green} radius={[2, 2, 0, 0]} />
              <Bar dataKey="pending" name="Pending" fill={C.amber} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5" style={glass}>
          <SectionHeader title="Email Queue Status" />
          <div className="space-y-3 mt-2">
            {[
              { queue: "General Inbox", pending: 234, sla: 92.1, color: C.blue },
              { queue: "Support Tickets", pending: 187, sla: 88.4, color: C.purple },
              { queue: "Billing Queries", pending: 98, sla: 76.2, color: C.amber },
              { queue: "VIP / Enterprise", pending: 12, sla: 98.7, color: C.green },
              { queue: "Escalations", pending: 53, sla: 81.3, color: C.red },
            ].map((q) => (
              <div key={q.queue} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-8 rounded-full" style={{ background: q.color }} />
                  <div>
                    <div className="text-[12px] text-white font-medium">{q.queue}</div>
                    <div className="text-[11px] text-[#718096]">{q.pending} pending</div>
                  </div>
                </div>
                <span className="font-semibold text-[12px]" style={{ ...mono, color: q.sla >= 90 ? C.green : q.sla >= 80 ? C.amber : C.red }}>{q.sla}% SLA</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MultiTenantManagement() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Tenants" value="6" icon={Building2} color={C.blue} subvalue="3 enterprise" />
        <KPICard label="Total Agents" value="812" trend={8.2} icon={Users} color={C.green} subvalue="Across all tenants" />
        <KPICard label="Monthly Revenue" value="$103.5K" trend={14.1} icon={CreditCard} color={C.purple} />
        <KPICard label="Avg Uptime" value="99.94" suffix="%" icon={Activity} color={C.teal} subvalue="Last 30 days" />
      </div>

      <div className="p-5" style={glass}>
        <SectionHeader
          title="Tenant Management"
          subtitle="Multi-tenant overview — all organizations"
          actions={
            <>
              <Btn variant="ghost" size="xs"><Filter size={11} />Filter</Btn>
              <Btn variant="primary" size="xs"><Plus size={11} />Add Tenant</Btn>
            </>
          }
        />
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                {["Organization", "Plan", "Agents", "Calls (MTD)", "SLA%", "MRR", "Status", "Actions"].map((h) => (
                  <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-5 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tenantsData.map((t) => (
                <tr key={t.name} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.05)] transition-colors">
                  <td className="py-3 pr-5 text-white font-medium">{t.name}</td>
                  <td className="py-3 pr-5">
                    <Badge color={t.plan.includes("+") ? "purple" : t.plan === "Enterprise" ? "blue" : t.plan === "Business" ? "teal" as any : "gray"}>{t.plan}</Badge>
                  </td>
                  <td className="py-3 pr-5 text-[#A0AEC0]" style={mono}>{t.agents}</td>
                  <td className="py-3 pr-5 text-[#A0AEC0]" style={mono}>{t.calls}</td>
                  <td className="py-3 pr-5" style={mono}>
                    <span style={{ color: t.sla >= 95 ? C.green : t.sla >= 85 ? C.amber : C.red }}>{t.sla}%</span>
                  </td>
                  <td className="py-3 pr-5 text-[#00C17C] font-semibold" style={mono}>{t.mrr}</td>
                  <td className="py-3 pr-5">
                    <div className="flex items-center gap-1.5">
                      <StatusDot status={t.status} />
                      <span className="text-[#A0AEC0] capitalize">{t.status}</span>
                    </div>
                  </td>
                  <td className="py-3 flex gap-1">
                    <Btn variant="ghost" size="xs"><Eye size={11} /></Btn>
                    <Btn variant="ghost" size="xs"><Settings size={11} /></Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5" style={glass}>
          <SectionHeader title="Revenue by Tenant" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={tenantsData.map((t) => ({ name: t.name.split(" ")[0], mrr: parseFloat(t.mrr.replace(/[$K,]/g, "")) * (t.mrr.includes("K") ? 1000 : 1) }))} layout="vertical" margin={{ top: 4, right: 30, bottom: 0, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} />
              <YAxis dataKey="name" type="category" tick={{ fill: "#A0AEC0", fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
              <Tooltip {...customTooltip("name")} formatter={(v: any) => [`$${(v / 1000).toFixed(1)}K`, "MRR"]} />
              <Bar dataKey="mrr" fill={C.blue} radius={[0, 3, 3, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5" style={glass}>
          <SectionHeader title="Plan Distribution" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: "Enterprise+", value: 2, color: C.purple },
                  { name: "Enterprise", value: 1, color: C.blue },
                  { name: "Business", value: 2, color: C.teal },
                  { name: "Starter", value: 1, color: "#718096" },
                ]}
                cx="50%" cy="50%" outerRadius={75} dataKey="value" strokeWidth={0}
              >
                {[C.purple, C.blue, C.teal, "#718096"].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "rgba(10,18,38,0.95)", border: "1px solid rgba(0,102,204,0.3)", borderRadius: 8, fontSize: 12, color: "#E2E8F4" }} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function Wallboard() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);

  const activeCalls = 189 + (tick % 7) - 3;
  const waiting = 23 + (tick % 5) - 2;

  return (
    <div className="space-y-4">
      <div
        className="text-center py-2 rounded-xl text-[11px] font-semibold tracking-widest uppercase"
        style={{ background: "rgba(0,102,204,0.1)", border: "1px solid rgba(0,102,204,0.2)", color: C.blueLight }}
      >
        WALLBOARD — LIVE CONTACT CENTER VIEW · {new Date().toLocaleTimeString()}
      </div>

      {/* Giant metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "ACTIVE CALLS", value: String(activeCalls), color: C.blue },
          { label: "IN QUEUE", value: String(waiting), color: waiting > 25 ? C.red : C.amber },
          { label: "AVAILABLE", value: "58", color: C.green },
          { label: "SLA TODAY", value: "92.3%", color: C.teal },
        ].map((m) => (
          <div key={m.label} className="p-6 text-center rounded-xl" style={glass}>
            <div className="text-5xl font-bold mb-2 tabular-nums" style={{ color: m.color, fontFamily: "'JetBrains Mono', monospace", textShadow: `0 0 30px ${m.color}55` }}>
              {m.value}
            </div>
            <div className="text-[11px] tracking-widest text-[#718096]">{m.label}</div>
          </div>
        ))}
      </div>

      {/* Queue status + agent grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 p-5" style={glass}>
          <div className="text-[11px] tracking-widest text-[#718096] mb-4">QUEUE STATUS</div>
          <div className="space-y-3">
            {queuesData.map((q) => (
              <div key={q.queue} className="flex items-center gap-4">
                <div className="w-32 text-[12px] text-[#A0AEC0] truncate">{q.queue}</div>
                <div className="flex-1 h-4 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${Math.min(100, (q.handling / (q.agents * 1.2)) * 100)}%`,
                      background: q.sla >= 95 ? C.green : q.sla >= 80 ? C.amber : C.red,
                    }}
                  />
                </div>
                <div className="flex items-center gap-3 text-[11px] flex-shrink-0" style={mono}>
                  <span className="text-[#A0AEC0]"><span className="text-white">{q.waiting}</span> wait</span>
                  <span style={{ color: q.sla >= 95 ? C.green : q.sla >= 80 ? C.amber : C.red }}>{q.sla}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5" style={glass}>
          <div className="text-[11px] tracking-widest text-[#718096] mb-4">AGENT BOARD</div>
          <div className="grid grid-cols-3 gap-2">
            {liveAgents.map((a) => (
              <div
                key={a.name}
                className="aspect-square rounded-lg flex flex-col items-center justify-center text-[10px] text-center p-2"
                style={{
                  background: a.status === "on-call" ? "rgba(0,102,204,0.15)" : a.status === "available" ? "rgba(0,193,124,0.1)" : a.status === "break" ? "rgba(255,184,0,0.1)" : "rgba(255,255,255,0.04)",
                  border: `1px solid ${a.status === "on-call" ? "rgba(0,102,204,0.3)" : a.status === "available" ? "rgba(0,193,124,0.25)" : a.status === "break" ? "rgba(255,184,0,0.25)" : "rgba(255,255,255,0.07)"}`,
                }}
              >
                <StatusDot status={a.status} />
                <span className="text-white mt-1 font-medium">{a.name.split(" ")[0]}</span>
                {a.status === "on-call" && <span className="text-[#3399FF]" style={mono}>{a.duration}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemHealth() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="System Status" value="Healthy" icon={CheckCircle} color={C.green} />
        <KPICard label="API Latency" value="28" suffix="ms" trend={-4.2} icon={Zap} color={C.blue} />
        <KPICard label="CPU Usage" value="47" suffix="%" icon={Activity} color={C.amber} />
        <KPICard label="Active Incidents" value="0" icon={AlertTriangle} color={C.red} subvalue="All systems nominal" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5" style={glass}>
          <SectionHeader title="System Metrics — Last Hour" />
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={systemMetrics} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip {...customTooltip("time")} />
              <Legend wrapperStyle={{ fontSize: 11, color: "#718096" }} />
              <Line type="monotone" dataKey="cpu" name="CPU%" stroke={C.blue} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="memory" name="Memory%" stroke={C.purple} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="latency" name="Latency(ms)" stroke={C.amber} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="p-5" style={glass}>
          <SectionHeader title="Service Status" />
          <div className="space-y-2 mt-2">
            {[
              { service: "Voice Gateway", status: "operational", latency: "12ms", uptime: "99.99%" },
              { service: "SIP Trunks (Primary)", status: "operational", latency: "8ms", uptime: "100%" },
              { service: "SIP Trunks (Secondary)", status: "operational", latency: "11ms", uptime: "99.98%" },
              { service: "WebRTC Gateway", status: "operational", latency: "19ms", uptime: "99.97%" },
              { service: "AI/ML Engine", status: "operational", latency: "45ms", uptime: "99.91%" },
              { service: "Recording Service", status: "degraded", latency: "230ms", uptime: "97.2%" },
              { service: "Database (Primary)", status: "operational", latency: "4ms", uptime: "100%" },
              { service: "API Gateway", status: "operational", latency: "28ms", uptime: "99.96%" },
            ].map((s) => (
              <div key={s.service} className="flex items-center justify-between p-3 rounded-lg text-[12px]" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="flex items-center gap-2">
                  <StatusDot status={s.status === "operational" ? "available" : "warning"} />
                  <span className="text-white">{s.service}</span>
                </div>
                <div className="flex items-center gap-4 text-[#718096]" style={mono}>
                  <span>{s.latency}</span>
                  <span className={s.uptime === "100%" ? "text-[#00C17C]" : parseFloat(s.uptime) >= 99 ? "text-[#A0AEC0]" : "text-[#FFB800]"}>{s.uptime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Administration Screen ─────────────────────────────────────────────────────
const adminUsers = [
  { name: "John Dawson",   email: "j.dawson@clearvoice.io",    role: "Super Admin",    status: "active",    lastLogin: "Just now", tenant: "All Tenants",       mfa: true,  wrapup: "—",  onlyAsync: false, email_ch: true  },
  { name: "Maria Santos",  email: "m.santos@clearvoice.io",    role: "Platform Admin", status: "active",    lastLogin: "2h ago",   tenant: "All Tenants",       mfa: true,  wrapup: "—",  onlyAsync: false, email_ch: true  },
  { name: "Kevin Osei",    email: "k.osei@acmecorp.com",       role: "Tenant Admin",   status: "active",    lastLogin: "14m ago",  tenant: "Acme Corporation",  mfa: true,  wrapup: "30s", onlyAsync: false, email_ch: true  },
  { name: "Lena Braun",    email: "l.braun@globaltech.io",     role: "Tenant Admin",   status: "active",    lastLogin: "1d ago",   tenant: "GlobalTech Ltd",    mfa: false, wrapup: "45s", onlyAsync: false, email_ch: false },
  { name: "Raj Sharma",    email: "r.sharma@nexus.co.uk",      role: "Supervisor",     status: "active",    lastLogin: "3h ago",   tenant: "Nexus Financial",   mfa: true,  wrapup: "30s", onlyAsync: false, email_ch: true  },
  { name: "Cynthia Moore", email: "c.moore@clearvoice.io",     role: "Read Only",      status: "inactive",  lastLogin: "8d ago",   tenant: "All Tenants",       mfa: false, wrapup: "—",  onlyAsync: false, email_ch: false },
  { name: "Dmitri Volkov", email: "d.volkov@cityhealth.org",   role: "Supervisor",     status: "active",    lastLogin: "5m ago",   tenant: "CityHealth Systems",mfa: true,  wrapup: "60s", onlyAsync: false, email_ch: true  },
  { name: "Anya Fischer",  email: "a.fischer@clearvoice.io",   role: "Platform Admin", status: "suspended", lastLogin: "30d ago",  tenant: "All Tenants",       mfa: false, wrapup: "—",  onlyAsync: false, email_ch: false },
  { name: "Yuki Tanaka",   email: "y.tanaka@cityhealth.org",   role: "Agent",          status: "active",    lastLogin: "8m ago",   tenant: "CityHealth Systems",mfa: true,  wrapup: "45s", onlyAsync: true,  email_ch: true  },
  { name: "Amir Hassan",   email: "a.hassan@acmecorp.com",     role: "Agent",          status: "active",    lastLogin: "2m ago",   tenant: "Acme Corporation",  mfa: false, wrapup: "30s", onlyAsync: false, email_ch: false },
];

const rolesData = [
  { name: "Super Admin",    users: 1,   color: C.red,     perms: ["All Permissions"] },
  { name: "Platform Admin", users: 2,   color: C.purple,  perms: ["Manage Tenants", "Manage Billing", "View All Reports", "Manage API Keys", "System Settings"] },
  { name: "Tenant Admin",   users: 14,  color: C.blue,    perms: ["Manage Agents", "View Reports", "Manage Queues", "Configure IVR", "View Audit Log"] },
  { name: "Supervisor",     users: 47,  color: C.teal,    perms: ["View Live Monitor", "View Reports", "Manage Agents", "View Queues"] },
  { name: "Agent",          users: 312, color: C.green,   perms: ["View Own Stats", "Update Own Status", "Handle Interactions"] },
  { name: "Read Only",      users: 8,   color: "#718096", perms: ["View Reports", "View Dashboards"] },
];

// Audit log: each entry has time, user, role, action, resource/field, oldVal, newVal, ip, severity
const auditLog = [
  { ts: "2025-01-15 15:42:11", user: "John Dawson",  role: "Super Admin",    action: "Updated",   resource: "API Rate Limit",      field: "Acme Corp limit",          oldVal: "800 req/min",   newVal: "1,000 req/min",        ip: "212.58.246.1",  severity: "medium" },
  { ts: "2025-01-15 15:38:04", user: "Maria Santos", role: "Platform Admin", action: "Created",   resource: "User Account",        field: "email",                    oldVal: "—",             newVal: "d.volkov@cityhealth.org", ip: "185.14.30.2",  severity: "low"    },
  { ts: "2025-01-15 15:21:55", user: "Kevin Osei",   role: "Tenant Admin",   action: "Deleted",   resource: "IVR Node",            field: "Node name",                oldVal: "Welcome Prompt v2", newVal: "—",                ip: "91.108.4.10",   severity: "high"   },
  { ts: "2025-01-15 14:59:03", user: "System",       role: "System",         action: "Suspended", resource: "User Account",        field: "status",                   oldVal: "active",        newVal: "suspended",            ip: "—",             severity: "high"   },
  { ts: "2025-01-15 14:33:47", user: "Raj Sharma",   role: "Supervisor",     action: "Exported",  resource: "Agent Report",        field: "Report name",              oldVal: "—",             newVal: "Weekly Perf Jan 8–14", ip: "195.20.11.8",   severity: "low"    },
  { ts: "2025-01-15 13:55:12", user: "John Dawson",  role: "Super Admin",    action: "Modified",  resource: "Role Permissions",    field: "Supervisor → Export Data", oldVal: "Disabled",      newVal: "Enabled",              ip: "212.58.246.1",  severity: "medium" },
  { ts: "2025-01-15 13:12:44", user: "Maria Santos", role: "Platform Admin", action: "Enabled",   resource: "SSO Provider",        field: "Okta (globaltech.io)",     oldVal: "Disabled",      newVal: "Enabled",              ip: "185.14.30.2",   severity: "medium" },
  { ts: "2025-01-15 12:48:22", user: "System",       role: "System",         action: "Alert",     resource: "Queue SLA",           field: "Billing Queue SLA",        oldVal: "95.0%",         newVal: "78.2%",                ip: "—",             severity: "high"   },
  { ts: "2025-01-15 11:30:05", user: "Kevin Osei",   role: "Tenant Admin",   action: "Updated",   resource: "Agent",               field: "Wrapup Time (Amir Hassan)", oldVal: "30s",          newVal: "45s",                  ip: "91.108.4.10",   severity: "low"    },
  { ts: "2025-01-15 10:55:18", user: "Lena Braun",   role: "Tenant Admin",   action: "Updated",   resource: "Group",               field: "Priority (Technical Help)", oldVal: "60",           newVal: "80",                   ip: "185.22.10.4",   severity: "low"    },
  { ts: "2025-01-15 10:22:04", user: "Maria Santos", role: "Platform Admin", action: "Updated",   resource: "User Account",        field: "Role (Anya Fischer)",       oldVal: "Tenant Admin", newVal: "Platform Admin",       ip: "185.14.30.2",   severity: "medium" },
  { ts: "2025-01-15 09:44:31", user: "System",       role: "System",         action: "Alert",     resource: "Agent Occupancy",     field: "Marcus Webb occupancy",     oldVal: "82%",          newVal: "96%",                  ip: "—",             severity: "medium" },
  { ts: "2025-01-15 09:10:17", user: "John Dawson",  role: "Super Admin",    action: "Created",   resource: "Tenant",              field: "Tenant name",               oldVal: "—",            newVal: "StartupX",             ip: "212.58.246.1",  severity: "low"    },
  { ts: "2025-01-15 08:55:02", user: "Dmitri Volkov",role: "Supervisor",     action: "Updated",   resource: "Agent",               field: "OnlyAsync (Yuki Tanaka)",   oldVal: "false",        newVal: "true",                 ip: "10.0.8.42",     severity: "low"    },
];

// Groups data (BI_ViewGrupos)
const groupsData = [
  { id: "GRP-001", name: "General Support",    reference: "GEN_SUPPORT", type: "ACD",     closed: false, priority: 50, visible: true,  agents: 18, agentList: ["Sarah Chen", "Emily Stone", "Devon Harris", "Rosa M.", "Liam T."] },
  { id: "GRP-002", name: "Technical Help",     reference: "TECH_HELP",   type: "ACD",     closed: false, priority: 80, visible: true,  agents: 10, agentList: ["Marcus Webb", "Carlos Rivera"] },
  { id: "GRP-003", name: "Billing & Accounts", reference: "BILLING",     type: "ACD",     closed: false, priority: 70, visible: true,  agents: 12, agentList: ["Priya Patel", "Aisha Nakamura"] },
  { id: "GRP-004", name: "Sales – Inbound",    reference: "SALES_IN",    type: "ACD",     closed: false, priority: 60, visible: true,  agents: 8,  agentList: ["Liam T.", "Omar S."] },
  { id: "GRP-005", name: "Enterprise VIP",     reference: "VIP",         type: "ACD",     closed: false, priority: 100,visible: true,  agents: 4,  agentList: ["Priya Patel", "Sarah Chen"] },
  { id: "GRP-006", name: "Complaints",         reference: "COMPLAINTS",  type: "ACD",     closed: false, priority: 65, visible: true,  agents: 7,  agentList: ["James O'Brien", "Devon Harris"] },
  { id: "GRP-007", name: "Night Queue",        reference: "NIGHT_ACD",   type: "ACD",     closed: true,  priority: 40, visible: false, agents: 0,  agentList: [] },
  { id: "GRP-008", name: "Email – Support",    reference: "EMAIL_SUP",   type: "EMAIL",   closed: false, priority: 50, visible: true,  agents: 5,  agentList: ["Emily Stone", "Yuki Tanaka"] },
  { id: "GRP-009", name: "WhatsApp Inbox",     reference: "WA_IN",       type: "CHAT",    closed: false, priority: 55, visible: true,  agents: 6,  agentList: ["Nadia K.", "Yuki Tanaka"] },
  { id: "GRP-010", name: "Outbound – Renewal", reference: "OB_RENEW",    type: "OUTBOUND",closed: false, priority: 60, visible: true,  agents: 8,  agentList: ["Amir Hassan", "Carlos Rivera"] },
];

function AdministrationScreen() {
  const [tab, setTab] = useState<"users" | "roles" | "audit" | "groups">("users");
  const [userSearch, setUserSearch] = useState("");
  const [auditSearch, setAuditSearch] = useState("");
  const [auditSeverity, setAuditSeverity] = useState<"all" | "high" | "medium" | "low">("all");
  const [userModal, setUserModal] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const filteredUsers = adminUsers.filter(
    (u) => u.name.toLowerCase().includes(userSearch.toLowerCase()) || u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const filteredAudit = auditLog.filter((e) => {
    if (auditSeverity !== "all" && e.severity !== auditSeverity) return false;
    if (auditSearch && ![e.user, e.resource, e.field, e.oldVal, e.newVal].some((v) => v.toLowerCase().includes(auditSearch.toLowerCase()))) return false;
    return true;
  });

  const roleColor: Record<string, string> = {
    "Super Admin": C.red, "Platform Admin": C.purple, "Tenant Admin": C.blue,
    Supervisor: C.teal, Agent: C.green, "Read Only": "#718096", System: "#4A5568",
  };
  const statusColor: Record<string, string> = { active: C.green, inactive: "#718096", suspended: C.red };
  const actionColor: Record<string, string> = {
    Updated: C.blue, Created: C.green, Deleted: C.red, Suspended: C.red,
    Exported: C.purple, Modified: C.amber, Enabled: C.green, Alert: C.red,
  };
  const sevColor = (s: string) => s === "high" ? C.red : s === "medium" ? C.amber : C.green;

  const tabs = [
    { id: "users"  as const, label: "Users & Access" },
    { id: "roles"  as const, label: "Roles" },
    { id: "audit"  as const, label: "Audit Log" },
    { id: "groups" as const, label: "Groups & Queues" },
  ];

  return (
    <div className="space-y-5">
      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Platform Users"   value="384" icon={Users}        color={C.blue}   subvalue="Across all tenants" />
        <KPICard label="Active Sessions"  value="247" icon={Activity}     color={C.green}  subvalue="Right now" />
        <KPICard label="MFA Enrolled"     value="71"  suffix="%" icon={Shield} color={C.purple} subvalue="271 of 384 users" />
        <KPICard label="Pending Invites"  value="12"  icon={AlertCircle}  color={C.amber}  subvalue="Awaiting acceptance" />
      </div>

      <TabBar tabs={tabs} active={tab} onChange={setTab} />

      {/* ── Users & Access ── */}
      {tab === "users" && (
        <div className="p-5 rounded-xl" style={glass}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold">User Directory</h3>
              <p className="text-[11px] text-[#718096] mt-0.5">{filteredUsers.length} users · sourced from BI_ViewUsuarios</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                <input value={userSearch} onChange={(e) => setUserSearch(e.target.value)} placeholder="Search users..." className="pl-8 pr-3 py-1.5 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none w-44" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
              </div>
              <Btn variant="primary" size="sm" onClick={() => setUserModal(!userModal)}><Plus size={12} />Invite User</Btn>
            </div>
          </div>

          {userModal && (
            <div className="mb-4 p-4 rounded-xl" style={{ background: "rgba(0,102,204,0.08)", border: "1px solid rgba(0,102,204,0.25)" }}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] font-semibold text-white">Invite New User</span>
                <button onClick={() => setUserModal(false)} className="text-[#718096] hover:text-white"><X size={14} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[{ label: "Email Address", placeholder: "user@company.com", type: "email" }, { label: "Full Name", placeholder: "First Last", type: "text" }].map((f) => (
                  <div key={f.label}>
                    <label className="block text-[11px] text-[#718096] mb-1">{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder} className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                  </div>
                ))}
                <div>
                  <label className="block text-[11px] text-[#718096] mb-1">Role</label>
                  <select className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {rolesData.map((r) => <option key={r.name}>{r.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 mt-3">
                <Btn variant="primary" size="sm"><Send size={11} />Send Invite</Btn>
                <Btn variant="ghost" size="sm" onClick={() => setUserModal(false)}>Cancel</Btn>
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.06)]">
                  {["User", "Role", "Tenant", "Status", "MFA", "Wrapup", "Channels", "Last Login", "Actions"].map((h) => (
                    <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-3 text-[11px] tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u, i) => (
                  <tr key={i} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.04)] transition-colors group">
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                          style={{ background: `linear-gradient(135deg,${roleColor[u.role] ?? C.blue}88,${roleColor[u.role] ?? C.blue}44)` }}>
                          {u.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <div className="text-white font-medium whitespace-nowrap">{u.name}</div>
                          <div className="text-[#718096] text-[10px]">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap" style={{ background: `${roleColor[u.role] ?? C.blue}20`, color: roleColor[u.role] ?? C.blue, border: `1px solid ${roleColor[u.role] ?? C.blue}35` }}>{u.role}</span>
                    </td>
                    <td className="py-3 pr-3 text-[#A0AEC0] whitespace-nowrap">{u.tenant}</td>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-1.5">
                        <StatusDot status={u.status} />
                        <span className="capitalize whitespace-nowrap" style={{ color: statusColor[u.status] }}>{u.status}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-3">
                      {u.mfa
                        ? <span className="text-[#00C17C] text-[10px] font-semibold flex items-center gap-1"><CheckCircle size={10} />On</span>
                        : <span className="text-[#718096] text-[10px] flex items-center gap-1"><XCircle size={10} />Off</span>}
                    </td>
                    <td className="py-3 pr-3 text-[#A0AEC0]" style={mono}>{u.wrapup}</td>
                    <td className="py-3 pr-3">
                      <div className="flex gap-1">
                        {u.onlyAsync && <span className="text-[9px] px-1.5 py-0.5 rounded font-bold" style={{ background: "rgba(139,92,246,0.2)", color: C.purple }}>ASYNC</span>}
                        {u.email_ch && <span className="text-[9px] px-1.5 py-0.5 rounded font-bold" style={{ background: "rgba(0,102,204,0.15)", color: C.blue }}>EMAIL</span>}
                      </div>
                    </td>
                    <td className="py-3 pr-3 text-[#718096] whitespace-nowrap" style={mono}>{u.lastLogin}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Btn variant="ghost" size="xs">Edit</Btn>
                        <Btn variant="ghost" size="xs">Reset PW</Btn>
                        {u.status !== "suspended" && <Btn variant="ghost" size="xs" className="hover:text-[#FF4757]">Suspend</Btn>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Roles (read-only) ── */}
      {tab === "roles" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-[12px]" style={{ background: "rgba(255,184,0,0.08)", border: "1px solid rgba(255,184,0,0.2)" }}>
            <Shield size={13} style={{ color: C.amber }} />
            <span className="text-[#FFB800] font-semibold">Read-only view.</span>
            <span className="text-[#718096]">Roles and permissions are defined at the system level and cannot be modified through this interface.</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1 space-y-3">
              {rolesData.map((r) => (
                <div key={r.name} className="p-4 rounded-xl" style={glass}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: r.color, boxShadow: `0 0 6px ${r.color}` }} />
                      <span className="text-[13px] font-semibold text-white">{r.name}</span>
                    </div>
                    <span className="text-[11px] text-[#718096]" style={mono}>{r.users} users</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {r.perms.map((p) => (
                      <span key={p} className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: `${r.color}15`, color: r.color, border: `1px solid ${r.color}25` }}>{p}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 p-5 rounded-xl" style={glass}>
              <SectionHeader title="Permission Matrix" subtitle="System-defined — read only" />
              <div className="overflow-x-auto">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-[rgba(255,255,255,0.06)]">
                      <th className="pb-2.5 text-left text-[#718096] font-medium pr-4">Permission</th>
                      {rolesData.map((r) => (
                        <th key={r.name} className="pb-2.5 text-center text-[#718096] font-medium px-2">
                          <div className="flex justify-center">
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold" style={{ background: `${r.color}20`, color: r.color }}>{r.name.split(" ")[0]}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      "View Dashboard", "Manage Agents", "Live Monitor", "View All Reports",
                      "Export Data", "Manage Queues", "Configure IVR", "Manage Tenants",
                      "Manage Billing", "Manage API Keys", "View Audit Log", "System Settings",
                    ].map((perm) => (
                      <tr key={perm} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.02)]">
                        <td className="py-2 pr-4 text-[#A0AEC0]">{perm}</td>
                        {rolesData.map((r) => {
                          const has = r.perms.includes("All Permissions") || r.perms.some((p) => perm.toLowerCase().includes(p.toLowerCase().split(" ").pop() ?? ""));
                          return (
                            <td key={r.name} className="py-2 px-2 text-center">
                              {has
                                ? <CheckCircle size={12} style={{ color: C.green, margin: "0 auto" }} />
                                : <span className="block w-3 h-px mx-auto" style={{ background: "rgba(255,255,255,0.1)" }} />}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Audit Log ── */}
      {tab === "audit" && (
        <div className="p-5 rounded-xl" style={glass}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-white font-semibold">System Audit Log</h3>
              <p className="text-[11px] text-[#718096] mt-0.5">Immutable · {filteredAudit.length} of {auditLog.length} entries shown</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
                <input value={auditSearch} onChange={(e) => setAuditSearch(e.target.value)} placeholder="Search log..." className="pl-8 pr-3 py-1.5 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none w-40" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
              </div>
              <div className="flex gap-1 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                {(["all","high","medium","low"] as const).map((s) => (
                  <button key={s} onClick={() => setAuditSeverity(s)} className="px-2.5 py-1 rounded text-[10px] font-semibold capitalize transition-all"
                    style={auditSeverity === s ? { background: sevColor(s === "all" ? "medium" : s), color: "#fff" } : { color: "#718096" }}>{s}</button>
                ))}
              </div>
              <Btn variant="outline" size="xs"><Download size={11} />Export</Btn>
            </div>
          </div>

          {/* Column headers */}
          <div className="grid gap-2 mb-2 px-2 text-[10px] font-semibold tracking-widest text-[#4A5568] uppercase"
            style={{ gridTemplateColumns: "140px 160px 120px 90px 1fr 120px 120px 90px" }}>
            <span>Timestamp</span><span>User</span><span>Role</span><span>Action</span>
            <span>Field / Resource</span><span>Old Value</span><span>New Value</span><span>IP</span>
          </div>

          <div className="space-y-1">
            {filteredAudit.map((entry, i) => (
              <div key={i} className="grid items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-[rgba(255,255,255,0.03)] transition-colors border border-transparent hover:border-[rgba(255,255,255,0.06)]"
                style={{ gridTemplateColumns: "140px 160px 120px 90px 1fr 120px 120px 90px" }}>

                {/* Timestamp */}
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: sevColor(entry.severity), boxShadow: `0 0 4px ${sevColor(entry.severity)}` }} />
                  <span className="text-[10px] text-[#718096]" style={mono}>{entry.ts.replace("2025-01-15 ", "")}</span>
                </div>

                {/* User */}
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0"
                    style={{ background: `${roleColor[entry.role] ?? "#4A5568"}66` }}>
                    {entry.user === "System" ? "SY" : entry.user.split(" ").map((n) => n[0]).join("").slice(0,2)}
                  </div>
                  <span className="text-[11px] text-white font-medium truncate">{entry.user}</span>
                </div>

                {/* Role */}
                <div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded font-semibold" style={{ background: `${roleColor[entry.role] ?? "#4A5568"}20`, color: roleColor[entry.role] ?? "#718096" }}>{entry.role}</span>
                </div>

                {/* Action */}
                <div>
                  <span className="text-[10px] px-2 py-0.5 rounded font-bold" style={{ background: `${actionColor[entry.action] ?? C.blue}20`, color: actionColor[entry.action] ?? C.blue, border: `1px solid ${actionColor[entry.action] ?? C.blue}30` }}>{entry.action}</span>
                </div>

                {/* Field / Resource */}
                <div className="min-w-0">
                  <div className="text-[11px] text-[#A0AEC0] truncate">{entry.resource}</div>
                  <div className="text-[10px] text-[#718096] truncate">{entry.field}</div>
                </div>

                {/* Old value */}
                <div className="min-w-0">
                  {entry.oldVal === "—"
                    ? <span className="text-[10px] text-[#4A5568]">—</span>
                    : <span className="text-[10px] px-1.5 py-0.5 rounded truncate block" style={{ background: "rgba(255,71,87,0.1)", color: "#FF4757", border: "1px solid rgba(255,71,87,0.2)", ...mono, textDecoration: "line-through", opacity: 0.8 }}>{entry.oldVal}</span>}
                </div>

                {/* New value */}
                <div className="min-w-0">
                  {entry.newVal === "—"
                    ? <span className="text-[10px] text-[#4A5568]">—</span>
                    : <span className="text-[10px] px-1.5 py-0.5 rounded truncate block" style={{ background: "rgba(0,193,124,0.1)", color: "#00C17C", border: "1px solid rgba(0,193,124,0.2)", ...mono }}>{entry.newVal}</span>}
                </div>

                {/* IP */}
                <div className="text-[10px] text-[#4A5568] truncate" style={mono}>{entry.ip}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between text-[11px] text-[#718096]">
            <span>Showing {filteredAudit.length} of 14,203 total entries · retained 3 years</span>
            <div className="flex gap-2">
              <Btn variant="ghost" size="xs">Previous</Btn>
              <Btn variant="ghost" size="xs">Next</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── Groups & Queues ── */}
      {tab === "groups" && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-[12px]" style={{ background: "rgba(0,102,204,0.07)", border: "1px solid rgba(0,102,204,0.2)" }}>
            <Database size={13} style={{ color: C.blue }} />
            <span className="text-[#3399FF] font-semibold">Read-only view.</span>
            <span className="text-[#718096]">Sourced from BI_ViewGrupos and BI_ViewUsuariosGrupos. Group configuration is managed in Fidelity.</span>
          </div>

          {/* Summary KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: "Total Groups", value: String(groupsData.length), color: C.blue },
              { label: "Active (Visible)", value: String(groupsData.filter((g) => g.visible).length), color: C.green },
              { label: "Closed Groups", value: String(groupsData.filter((g) => g.closed).length), color: C.amber },
              { label: "Avg Priority", value: String(Math.round(groupsData.reduce((s, g) => s + g.priority, 0) / groupsData.length)), color: C.purple },
            ].map((k) => (
              <div key={k.label} className="p-4 rounded-xl flex items-center gap-3" style={glass}>
                <div className="w-2 h-8 rounded-full flex-shrink-0" style={{ background: k.color }} />
                <div>
                  <div className="text-xl font-bold text-white" style={mono}>{k.value}</div>
                  <div className="text-[10px] text-[#718096]">{k.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl" style={glass}>
            <SectionHeader title="Group Directory" subtitle="BI_ViewGrupos · BI_ViewUsuariosGrupos" />
            <div className="space-y-2">
              {groupsData.map((g) => {
                const isOpen = expandedGroup === g.id;
                const typeColor: Record<string, string> = { ACD: C.blue, EMAIL: C.purple, CHAT: C.teal, OUTBOUND: C.green };
                return (
                  <div key={g.id} className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <button onClick={() => setExpandedGroup(isOpen ? null : g.id)} className="w-full flex items-center gap-4 p-3.5 hover:bg-[rgba(0,102,204,0.04)] transition-colors text-left">
                      <ChevronRight size={13} className="text-[#718096] flex-shrink-0 transition-transform" style={{ transform: isOpen ? "rotate(90deg)" : "none" }} />

                      {/* Priority bar */}
                      <div className="w-1 h-8 rounded-full flex-shrink-0 relative overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
                        <div className="absolute bottom-0 left-0 right-0 rounded-full transition-all" style={{ height: `${g.priority}%`, background: g.priority >= 80 ? C.green : g.priority >= 60 ? C.blue : C.amber }} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-semibold text-white">{g.name}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded font-bold" style={{ background: `${typeColor[g.type] ?? C.blue}20`, color: typeColor[g.type] ?? C.blue }}>{g.type}</span>
                          {!g.visible && <Badge color="gray">HIDDEN</Badge>}
                          {g.closed && <Badge color="amber">CLOSED</Badge>}
                        </div>
                        <div className="text-[10px] text-[#718096] mt-0.5" style={mono}>{g.reference}</div>
                      </div>

                      <div className="hidden md:flex items-center gap-5 text-[11px] flex-shrink-0">
                        <div className="text-center">
                          <div className="font-bold text-white" style={mono}>{g.priority}</div>
                          <div className="text-[#718096]">Priority</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold text-white" style={mono}>{g.agents}</div>
                          <div className="text-[#718096]">Agents</div>
                        </div>
                        <div className="text-center">
                          <div className="font-bold" style={{ color: g.visible ? C.green : "#718096", ...mono }}>{g.visible ? "Visible" : "Hidden"}</div>
                          <div className="text-[#718096]">ACD Status</div>
                        </div>
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 border-t border-[rgba(255,255,255,0.05)]">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-3 mb-3">
                          {[
                            { label: "Group ID", value: g.id },
                            { label: "Reference", value: g.reference },
                            { label: "Type", value: g.type },
                            { label: "Priority (0–100)", value: String(g.priority) },
                          ].map((m) => (
                            <div key={m.label}>
                              <div className="text-[10px] text-[#4A5568] mb-0.5">{m.label}</div>
                              <div className="text-[12px] text-white font-medium" style={mono}>{m.value}</div>
                            </div>
                          ))}
                        </div>
                        {g.agentList.length > 0 && (
                          <>
                            <div className="text-[10px] text-[#718096] font-semibold tracking-widest uppercase mb-2">Assigned Agents (BI_ViewUsuariosGrupos)</div>
                            <div className="flex flex-wrap gap-2">
                              {g.agentList.map((a) => (
                                <span key={a} className="flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg text-[#A0AEC0]" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                                  <div className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[8px] font-bold flex-shrink-0" style={{ background: C.blue }}>{a.split(" ").map((n) => n[0]).join("").slice(0,2)}</div>
                                  {a}
                                </span>
                              ))}
                            </div>
                          </>
                        )}
                        {g.agentList.length === 0 && <div className="text-[11px] text-[#4A5568]">No agents currently assigned to this group.</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ─── Billing Screen ────────────────────────────────────────────────────────────
const invoices = [
  { id: "INV-2025-0114", tenant: "CityHealth Systems", plan: "Enterprise+", amount: "$41,500", date: "Jan 1, 2025", due: "Jan 31, 2025", status: "paid" },
  { id: "INV-2025-0113", tenant: "Nexus Financial", plan: "Enterprise+", amount: "$28,200", date: "Jan 1, 2025", due: "Jan 31, 2025", status: "paid" },
  { id: "INV-2025-0112", tenant: "Acme Corporation", plan: "Enterprise", amount: "$18,400", date: "Jan 1, 2025", due: "Jan 31, 2025", status: "pending" },
  { id: "INV-2025-0111", tenant: "GlobalTech Ltd", plan: "Business", amount: "$9,600", date: "Jan 1, 2025", due: "Jan 31, 2025", status: "paid" },
  { id: "INV-2025-0110", tenant: "RetailPro Inc", plan: "Business", amount: "$5,800", date: "Jan 1, 2025", due: "Jan 15, 2025", status: "overdue" },
  { id: "INV-2025-0109", tenant: "StartupX", plan: "Starter Trial", amount: "$0.00", date: "Jan 1, 2025", due: "Jan 31, 2025", status: "trial" },
  { id: "INV-2024-0214", tenant: "CityHealth Systems", plan: "Enterprise+", amount: "$41,500", date: "Dec 1, 2024", due: "Dec 31, 2024", status: "paid" },
  { id: "INV-2024-0213", tenant: "Nexus Financial", plan: "Enterprise+", amount: "$28,200", date: "Dec 1, 2024", due: "Dec 31, 2024", status: "paid" },
];

const usageByTenant = [
  { name: "CityHealth", calls: 24112, agents: 312, storage: 84, limit: 100 },
  { name: "Nexus Fin.", calls: 18902, agents: 203, storage: 67, limit: 100 },
  { name: "Acme Corp.", calls: 12445, agents: 142, storage: 45, limit: 80 },
  { name: "GlobalTech", calls: 8231, agents: 87, storage: 32, limit: 60 },
  { name: "RetailPro", calls: 5102, agents: 56, storage: 21, limit: 40 },
  { name: "StartupX", calls: 890, agents: 12, storage: 4, limit: 20 },
];

const mrrData = [
  { month: "Aug", mrr: 82400 }, { month: "Sep", mrr: 88100 },
  { month: "Oct", mrr: 91600 }, { month: "Nov", mrr: 95200 },
  { month: "Dec", mrr: 99800 }, { month: "Jan", mrr: 103500 },
];

function BillingScreen() {
  const [billingTab, setBillingTab] = useState<"invoices" | "plans" | "usage">("invoices");

  const invoiceStatus: Record<string, { color: string; label: string }> = {
    paid: { color: C.green, label: "Paid" },
    pending: { color: C.amber, label: "Pending" },
    overdue: { color: C.red, label: "Overdue" },
    trial: { color: C.purple, label: "Trial" },
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Monthly Revenue" value="$103.5K" trend={3.7} icon={TrendingUp} color={C.green} subvalue="MRR Jan 2025" />
        <KPICard label="Active Subscriptions" value="5" icon={CheckCircle} color={C.blue} subvalue="1 trial" />
        <KPICard label="Overdue Invoices" value="1" icon={AlertTriangle} color={C.red} subvalue="$5,800 at risk" />
        <KPICard label="Annual Run Rate" value="$1.24M" trend={12.1} icon={BarChart2} color={C.purple} subvalue="Projected ARR" />
      </div>

      {/* MRR chart + tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl lg:col-span-1" style={glass}>
          <SectionHeader title="MRR Growth" subtitle="Last 6 months" />
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={mrrData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <defs>
                <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={C.green} stopOpacity={0.35} />
                  <stop offset="95%" stopColor={C.green} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#718096", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#718096", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
              <Tooltip {...customTooltip("month")} formatter={(v: number) => [`$${v.toLocaleString()}`, "MRR"]} />
              <Area type="monotone" dataKey="mrr" stroke={C.green} strokeWidth={2} fill="url(#mrrGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-2 p-5 rounded-xl" style={glass}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-1 p-1 rounded-lg" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
              {(["invoices", "plans", "usage"] as const).map((t) => (
                <button key={t} onClick={() => setBillingTab(t)} className="px-3 py-1.5 rounded text-[11px] font-medium capitalize transition-all" style={billingTab === t ? { background: C.blue, color: "#fff" } : { color: "#718096" }}>{t}</button>
              ))}
            </div>
            <Btn variant="outline" size="xs"><Download size={11} />Export</Btn>
          </div>

          {billingTab === "invoices" && (
            <div className="overflow-x-auto">
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.06)]">
                    {["Invoice", "Tenant", "Plan", "Amount", "Due Date", "Status", ""].map((h) => (
                      <th key={h} className="pb-2.5 text-left text-[#718096] font-medium pr-3 text-[11px]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => {
                    const s = invoiceStatus[inv.status];
                    return (
                      <tr key={inv.id} className="border-b border-[rgba(255,255,255,0.03)] hover:bg-[rgba(0,102,204,0.04)] transition-colors group">
                        <td className="py-2.5 pr-3 text-[#A0AEC0]" style={mono}>{inv.id}</td>
                        <td className="py-2.5 pr-3 text-white font-medium">{inv.tenant}</td>
                        <td className="py-2.5 pr-3 text-[#718096]">{inv.plan}</td>
                        <td className="py-2.5 pr-3 font-bold text-white" style={mono}>{inv.amount}</td>
                        <td className="py-2.5 pr-3 text-[#718096]">{inv.due}</td>
                        <td className="py-2.5 pr-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: `${s.color}18`, color: s.color, border: `1px solid ${s.color}30` }}>{s.label}</span>
                        </td>
                        <td className="py-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Btn variant="ghost" size="xs"><Download size={10} />PDF</Btn>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {billingTab === "plans" && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { name: "Starter", price: "$299/mo", agents: "Up to 25", calls: "5,000/mo", features: ["Basic Analytics", "Email Support", "1 Queue"], color: "#718096", active: false },
                { name: "Business", price: "$1,900/mo", agents: "Up to 100", calls: "25,000/mo", features: ["Advanced Analytics", "Priority Support", "10 Queues", "AI Insights"], color: C.blue, active: false },
                { name: "Enterprise", price: "$4,600/mo", agents: "Up to 200", calls: "60,000/mo", features: ["Full Analytics Suite", "Dedicated CSM", "Unlimited Queues", "AI + BI"], color: C.purple, active: false },
                { name: "Enterprise+", price: "Custom", agents: "Unlimited", calls: "Unlimited", features: ["Everything in Enterprise", "White-label", "SLA Guarantee", "On-prem option"], color: C.green, active: true },
              ].map((plan) => (
                <div key={plan.name} className="p-4 rounded-xl relative" style={{ background: plan.active ? `linear-gradient(135deg, ${plan.color}18, rgba(10,18,38,0.9))` : "rgba(255,255,255,0.03)", border: `1px solid ${plan.active ? plan.color + "40" : "rgba(255,255,255,0.07)"}` }}>
                  {plan.active && <div className="absolute top-2 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: plan.color, color: "#fff" }}>CURRENT</div>}
                  <div className="text-[12px] font-bold text-white mb-1">{plan.name}</div>
                  <div className="text-[18px] font-bold mb-3" style={{ color: plan.color, ...mono }}>{plan.price}</div>
                  <div className="space-y-1 text-[10px] text-[#718096] mb-3">
                    <div>{plan.agents} agents</div>
                    <div>{plan.calls} calls</div>
                  </div>
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-1.5 text-[10px] text-[#A0AEC0] mb-1">
                      <CheckCircle size={9} style={{ color: plan.color }} />{f}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {billingTab === "usage" && (
            <div className="space-y-3">
              {usageByTenant.map((t) => (
                <div key={t.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-white font-medium">{t.name}</span>
                    <div className="flex gap-4 text-[11px] text-[#718096]">
                      <span style={mono}>{t.calls.toLocaleString()} calls</span>
                      <span style={mono}>{t.agents} agents</span>
                      <span style={{ color: t.storage / t.limit > 0.8 ? C.red : t.storage / t.limit > 0.6 ? C.amber : C.green, ...mono }}>{t.storage}/{t.limit} GB</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${(t.storage / t.limit) * 100}%`, background: t.storage / t.limit > 0.8 ? C.red : t.storage / t.limit > 0.6 ? C.amber : C.green }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="p-5 rounded-xl" style={glass}>
        <SectionHeader title="Payment Methods" subtitle="Platform billing configuration" actions={<Btn variant="primary" size="sm"><Plus size={12} />Add Method</Btn>} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { type: "Visa", last4: "4291", expiry: "09/26", primary: true },
            { type: "Mastercard", last4: "8834", expiry: "03/27", primary: false },
            { type: "ACH Direct", last4: "Bank ****7710", expiry: "—", primary: false },
          ].map((pm, i) => (
            <div key={i} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: pm.primary ? "rgba(0,102,204,0.1)" : "rgba(255,255,255,0.03)", border: `1px solid ${pm.primary ? "rgba(0,102,204,0.3)" : "rgba(255,255,255,0.07)"}` }}>
              <div className="w-10 h-7 rounded flex items-center justify-center flex-shrink-0" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <CreditCard size={14} className="text-[#A0AEC0]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] text-white font-medium">{pm.type} ···· {pm.last4}</span>
                  {pm.primary && <Badge color="blue">Primary</Badge>}
                </div>
                <div className="text-[10px] text-[#718096]">Exp {pm.expiry}</div>
              </div>
              <Btn variant="ghost" size="xs">Edit</Btn>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── API Management Screen ──────────────────────────────────────────────────────
const apiKeys = [
  { name: "Production API Key", key: "cv_live_xK9mP2nQ4rT6sV8wY1zA3bC5dE7fG0h", tenant: "Acme Corporation", created: "2024-11-12", lastUsed: "Just now", requests: "42,891", status: "active", scopes: ["read", "write", "events"] },
  { name: "Analytics Connector", key: "cv_live_aB1cD2eF3gH4iJ5kL6mN7oP8qR9sT0u", tenant: "Nexus Financial", created: "2024-09-03", lastUsed: "3m ago", requests: "128,440", status: "active", scopes: ["read", "analytics"] },
  { name: "CRM Integration", key: "cv_live_uV1wX2yZ3aA4bB5cC6dD7eE8fF9gG0h", tenant: "CityHealth Systems", created: "2025-01-02", lastUsed: "1h ago", requests: "8,203", status: "active", scopes: ["read", "write"] },
  { name: "Staging Key", key: "cv_test_hH1iI2jJ3kK4lL5mM6nN7oO8pP9qQ0r", tenant: "GlobalTech Ltd", created: "2024-12-18", lastUsed: "2d ago", requests: "3,120", status: "active", scopes: ["read"] },
  { name: "Legacy Connector", key: "cv_live_rR1sS2tT3uU4vV5wW6xX7yY8zZ9aA0b", tenant: "RetailPro Inc", created: "2024-07-20", lastUsed: "18d ago", requests: "512", status: "revoked", scopes: ["read", "write"] },
];

const webhooks = [
  { name: "CRM Sync — Call Events", url: "https://crm.acmecorp.com/hooks/clearvoice", events: ["call.completed", "call.missed"], status: "active", lastDelivery: "Just now", successRate: "99.8%" },
  { name: "BI Platform — Agent Status", url: "https://bi.nexusfinancial.co.uk/api/cc", events: ["agent.status_change"], status: "active", lastDelivery: "4m ago", successRate: "100%" },
  { name: "Slack Alerting", url: "https://hooks.slack.com/services/T02K/BXXX/xxxx", events: ["sla.breach", "queue.overflow"], status: "active", lastDelivery: "12m ago", successRate: "98.4%" },
  { name: "Helpdesk Ticket Create", url: "https://support.cityhealth.org/api/v2/webhook", events: ["call.escalated", "complaint.raised"], status: "error", lastDelivery: "2h ago", successRate: "71.2%" },
  { name: "Marketing Platform", url: "https://marketing.retailpro.com/webhooks", events: ["survey.completed"], status: "paused", lastDelivery: "4d ago", successRate: "95.1%" },
];

const apiUsageData = [
  { time: "08:00", requests: 1240, errors: 12 },
  { time: "09:00", requests: 2890, errors: 8 },
  { time: "10:00", requests: 4120, errors: 22 },
  { time: "11:00", requests: 3780, errors: 15 },
  { time: "12:00", requests: 3200, errors: 18 },
  { time: "13:00", requests: 4560, errors: 9 },
  { time: "14:00", requests: 5210, errors: 31 },
  { time: "15:00", requests: 4890, errors: 14 },
];

function ApiManagementScreen() {
  const [apiTab, setApiTab] = useState<"keys" | "webhooks" | "usage">("keys");
  const [showKey, setShowKey] = useState<Record<number, boolean>>({});

  const statusColor: Record<string, string> = { active: C.green, revoked: C.red, paused: C.amber, error: C.red };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Active API Keys" value="4" icon={Code2} color={C.blue} subvalue="1 revoked" />
        <KPICard label="Requests Today" value="186.4K" trend={8.2} icon={Activity} color={C.green} subvalue="Across all tenants" />
        <KPICard label="Error Rate" value="0.42" suffix="%" trend={-0.1} icon={AlertTriangle} color={C.amber} subvalue="Target <1%" />
        <KPICard label="Active Webhooks" value="5" icon={Zap} color={C.purple} subvalue="1 in error state" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl w-fit" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {(["keys", "webhooks", "usage"] as const).map((t) => (
          <button key={t} onClick={() => setApiTab(t)} className="px-4 py-2 rounded-lg text-[12px] font-medium capitalize transition-all" style={apiTab === t ? { background: C.blue, color: "#fff" } : { color: "#718096" }}>
            {t === "keys" ? "API Keys" : t === "webhooks" ? "Webhooks" : "Usage & Limits"}
          </button>
        ))}
      </div>

      {/* ── API Keys ── */}
      {apiTab === "keys" && (
        <div className="p-5 rounded-xl" style={glass}>
          <SectionHeader title="API Keys" subtitle="Manage tenant integration credentials" actions={<Btn variant="primary" size="sm"><Plus size={12} />Generate Key</Btn>} />
          <div className="space-y-3">
            {apiKeys.map((k, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: k.status === "revoked" ? "rgba(255,71,87,0.04)" : "rgba(255,255,255,0.03)", border: `1px solid ${k.status === "revoked" ? "rgba(255,71,87,0.15)" : "rgba(255,255,255,0.07)"}` }}>
                <div className="flex flex-wrap items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[13px] font-semibold text-white">{k.name}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: `${statusColor[k.status]}18`, color: statusColor[k.status], border: `1px solid ${statusColor[k.status]}30` }}>
                        {k.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[11px] text-[#718096]" style={mono}>{showKey[i] ? k.key : `${k.key.slice(0, 20)}${"•".repeat(16)}`}</span>
                      <button onClick={() => setShowKey((s) => ({ ...s, [i]: !s[i] }))} className="text-[#4A5568] hover:text-[#A0AEC0] transition-colors">
                        <Eye size={11} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-3 text-[11px] text-[#718096]">
                      <span>Tenant: <span className="text-[#A0AEC0]">{k.tenant}</span></span>
                      <span>Created: <span className="text-[#A0AEC0]">{k.created}</span></span>
                      <span>Last used: <span className="text-[#A0AEC0]">{k.lastUsed}</span></span>
                      <span>Requests: <span className="text-[#A0AEC0]" style={mono}>{k.requests}</span></span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="flex gap-1">
                      {k.scopes.map((s) => (
                        <span key={s} className="text-[10px] px-1.5 py-0.5 rounded text-[#3399FF] border border-[rgba(0,102,204,0.25)]" style={{ background: "rgba(0,102,204,0.1)" }}>{s}</span>
                      ))}
                    </div>
                    {k.status === "active" ? (
                      <>
                        <Btn variant="ghost" size="xs">Rotate</Btn>
                        <Btn variant="ghost" size="xs" className="hover:text-[#FF4757]">Revoke</Btn>
                      </>
                    ) : (
                      <Btn variant="ghost" size="xs">Delete</Btn>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Webhooks ── */}
      {apiTab === "webhooks" && (
        <div className="p-5 rounded-xl" style={glass}>
          <SectionHeader title="Webhooks" subtitle="Real-time event delivery endpoints" actions={<Btn variant="primary" size="sm"><Plus size={12} />Add Webhook</Btn>} />
          <div className="space-y-3">
            {webhooks.map((wh, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: wh.status === "error" ? "rgba(255,71,87,0.05)" : "rgba(255,255,255,0.03)", border: `1px solid ${wh.status === "error" ? "rgba(255,71,87,0.2)" : "rgba(255,255,255,0.07)"}` }}>
                <div className="flex flex-wrap items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <StatusDot status={wh.status === "active" ? "active" : wh.status === "error" ? "offline" : "break"} />
                      <span className="text-[13px] font-semibold text-white">{wh.name}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: `${statusColor[wh.status]}18`, color: statusColor[wh.status], border: `1px solid ${statusColor[wh.status]}30` }}>{wh.status.toUpperCase()}</span>
                    </div>
                    <div className="text-[11px] text-[#718096] mb-2 truncate">{wh.url}</div>
                    <div className="flex flex-wrap gap-3 text-[11px] text-[#718096]">
                      <span>Last delivery: <span className="text-[#A0AEC0]">{wh.lastDelivery}</span></span>
                      <span>Success rate: <span style={{ color: parseFloat(wh.successRate) >= 95 ? C.green : parseFloat(wh.successRate) >= 80 ? C.amber : C.red, ...mono }}>{wh.successRate}</span></span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {wh.events.map((e) => (
                        <span key={e} className="text-[10px] px-1.5 py-0.5 rounded text-[#718096] border border-[rgba(255,255,255,0.08)]" style={{ background: "rgba(255,255,255,0.04)" }}>{e}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Btn variant="ghost" size="xs">Test</Btn>
                    <Btn variant="ghost" size="xs">Edit</Btn>
                    {wh.status === "error" && <Btn variant="outline" size="xs">Retry</Btn>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Usage & Limits ── */}
      {apiTab === "usage" && (
        <div className="space-y-4">
          <div className="p-5 rounded-xl" style={glass}>
            <SectionHeader title="API Request Volume" subtitle="Today — hourly breakdown" />
            <ResponsiveContainer width="100%" height={200}>
              <ComposedChart data={apiUsageData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#718096", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...customTooltip("time")} />
                <Bar dataKey="requests" name="Requests" fill={C.blue} radius={[3, 3, 0, 0]} opacity={0.85} />
                <Line type="monotone" dataKey="errors" name="Errors" stroke={C.red} strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl" style={glass}>
              <SectionHeader title="Rate Limits per Tenant" subtitle="Requests per minute" />
              <div className="space-y-3">
                {[
                  { tenant: "CityHealth Systems", used: 820, limit: 1000 },
                  { tenant: "Nexus Financial", used: 650, limit: 1000 },
                  { tenant: "Acme Corporation", used: 480, limit: 800 },
                  { tenant: "GlobalTech Ltd", used: 310, limit: 600 },
                  { tenant: "RetailPro Inc", used: 95, limit: 400 },
                  { tenant: "StartupX", used: 12, limit: 100 },
                ].map((t) => {
                  const pct = (t.used / t.limit) * 100;
                  return (
                    <div key={t.tenant}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[12px] text-[#A0AEC0]">{t.tenant}</span>
                        <span className="text-[11px]" style={{ color: pct > 80 ? C.red : pct > 60 ? C.amber : C.green, ...mono }}>{t.used}/{t.limit} req/min</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: pct > 80 ? C.red : pct > 60 ? C.amber : C.blue }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="p-5 rounded-xl" style={glass}>
              <SectionHeader title="Endpoint Performance" subtitle="Top endpoints by volume" />
              <div className="space-y-2">
                {[
                  { endpoint: "GET /v2/calls", requests: "68,421", avgMs: "42ms", errors: "0.1%" },
                  { endpoint: "GET /v2/agents/status", requests: "41,203", avgMs: "28ms", errors: "0.0%" },
                  { endpoint: "POST /v2/interactions", requests: "28,912", avgMs: "85ms", errors: "0.4%" },
                  { endpoint: "GET /v2/queues/live", requests: "22,441", avgMs: "38ms", errors: "0.2%" },
                  { endpoint: "POST /v2/webhooks/test", requests: "8,103", avgMs: "212ms", errors: "1.8%" },
                  { endpoint: "GET /v2/reports/export", requests: "5,412", avgMs: "1.4s", errors: "0.7%" },
                ].map((e, i) => (
                  <div key={i} className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.04)]">
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] font-medium text-[#A0AEC0]" style={mono}>{e.endpoint}</div>
                    </div>
                    <div className="flex gap-4 text-[11px] flex-shrink-0">
                      <span className="text-[#718096]" style={mono}>{e.requests}</span>
                      <span className="text-[#718096]" style={mono}>{e.avgMs}</span>
                      <span style={{ color: parseFloat(e.errors) > 1 ? C.red : parseFloat(e.errors) > 0.3 ? C.amber : C.green, ...mono }}>{e.errors}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Settings Screen ────────────────────────────────────────────────────────────
function SettingsScreen() {
  const [settingsTab, setSettingsTab] = useState<"general" | "security" | "notifications" | "integrations" | "branding">("general");
  const [toggles, setToggles] = useState({
    twoFactor: true, ssoEnabled: true, ipAllowlist: false, auditEmails: true,
    slaBreach: true, agentAlerts: true, systemAlerts: true, weeklyDigest: true, newTenant: false,
    emailChannel: true, whatsapp: true, chat: true, facebook: false, instagram: false,
    customDomain: false, whiteLabel: true,
  });

  const toggle = (k: keyof typeof toggles) => setToggles((s) => ({ ...s, [k]: !s[k] }));

  const Toggle = ({ name }: { name: keyof typeof toggles }) => (
    <div
      className="w-9 h-5 rounded-full relative cursor-pointer transition-colors flex-shrink-0"
      style={{ background: toggles[name] ? C.blue : "rgba(255,255,255,0.1)" }}
      onClick={() => toggle(name)}
    >
      <div className="w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all" style={{ left: toggles[name] ? "calc(100% - 18px)" : "2px", boxShadow: "0 1px 3px rgba(0,0,0,0.4)" }} />
    </div>
  );

  const SettingRow = ({ label, description, children }: { label: string; description?: string; children: React.ReactNode }) => (
    <div className="flex items-center justify-between gap-6 py-3.5 border-b border-[rgba(255,255,255,0.05)] last:border-0">
      <div className="flex-1 min-w-0">
        <div className="text-[13px] text-white font-medium">{label}</div>
        {description && <div className="text-[11px] text-[#718096] mt-0.5">{description}</div>}
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );

  return (
    <div className="space-y-5">
      {/* Tab strip */}
      <div className="flex gap-1 p-1 rounded-xl w-fit flex-wrap" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
        {([
          { id: "general", label: "General" },
          { id: "security", label: "Security & SSO" },
          { id: "notifications", label: "Notifications" },
          { id: "integrations", label: "Integrations" },
          { id: "branding", label: "Branding" },
        ] as const).map((t) => (
          <button key={t.id} onClick={() => setSettingsTab(t.id)} className="px-4 py-2 rounded-lg text-[12px] font-medium transition-all" style={settingsTab === t.id ? { background: C.blue, color: "#fff" } : { color: "#718096" }}>
            {t.label}
          </button>
        ))}
      </div>

      {/* ── General ── */}
      {settingsTab === "general" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-4">Platform Identity</h3>
            <div className="space-y-4">
              {[
                { label: "Platform Name", value: "ClearVoice Analytics", type: "text" },
                { label: "Support Email", value: "support@clearvoice.io", type: "email" },
                { label: "Default Timezone", value: "UTC+0 (London)", type: "text" },
                { label: "Default Language", value: "English (UK)", type: "text" },
                { label: "Admin Contact", value: "j.dawson@clearvoice.io", type: "email" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[11px] text-[#718096] mb-1">{f.label}</label>
                  <input type={f.type} defaultValue={f.value} className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] outline-none focus:border-[rgba(0,102,204,0.5)] transition-colors" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
              <Btn variant="primary" size="sm">Save General Settings</Btn>
            </div>
          </div>

          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-4">Regional & Localisation</h3>
            <div className="space-y-4">
              {[
                { label: "Date Format", options: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"] },
                { label: "Time Format", options: ["24-hour", "12-hour AM/PM"] },
                { label: "Currency", options: ["GBP (£)", "USD ($)", "EUR (€)"] },
                { label: "Number Format", options: ["1,234.56", "1.234,56"] },
                { label: "Default SLA Target", options: ["80%", "85%", "90%", "95%"] },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[11px] text-[#718096] mb-1">{f.label}</label>
                  <select className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {f.options.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
              <Btn variant="primary" size="sm">Save Regional Settings</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── Security & SSO ── */}
      {settingsTab === "security" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-1">Authentication</h3>
            <p className="text-[11px] text-[#718096] mb-4">Control how users log in to the platform</p>
            <SettingRow label="Enforce MFA for All Admins" description="Require time-based OTP for admin accounts"><Toggle name="twoFactor" /></SettingRow>
            <SettingRow label="IP Allowlist Enforcement" description="Restrict platform access to approved IP ranges"><Toggle name="ipAllowlist" /></SettingRow>
            <SettingRow label="SSO / SAML 2.0" description="Allow users to sign in via your identity provider"><Toggle name="ssoEnabled" /></SettingRow>
            {toggles.ssoEnabled && (
              <div className="mt-3 p-3 rounded-lg space-y-3" style={{ background: "rgba(0,102,204,0.07)", border: "1px solid rgba(0,102,204,0.2)" }}>
                {[
                  { label: "IdP SSO URL", placeholder: "https://your-idp.com/sso/saml" },
                  { label: "Entity ID", placeholder: "https://clearvoice.io/saml" },
                  { label: "X.509 Certificate", placeholder: "Paste certificate PEM..." },
                ].map((f) => (
                  <div key={f.label}>
                    <label className="block text-[10px] text-[#718096] mb-1">{f.label}</label>
                    <input placeholder={f.placeholder} className="w-full px-3 py-1.5 rounded text-[11px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
                  </div>
                ))}
                <Btn variant="primary" size="xs">Test SSO Connection</Btn>
              </div>
            )}
          </div>

          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-1">Security Policies</h3>
            <p className="text-[11px] text-[#718096] mb-4">Platform-wide password and session rules</p>
            <div className="space-y-4">
              {[
                { label: "Minimum Password Length", value: "12", suffix: "characters" },
                { label: "Password Expiry", value: "90", suffix: "days" },
                { label: "Max Failed Logins", value: "5", suffix: "attempts" },
                { label: "Session Timeout (idle)", value: "30", suffix: "minutes" },
                { label: "JWT Token Expiry", value: "24", suffix: "hours" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-3">
                  <label className="flex-1 text-[12px] text-[#A0AEC0]">{f.label}</label>
                  <input defaultValue={f.value} className="w-16 px-2 py-1.5 rounded text-[12px] text-center text-[#A0AEC0] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                  <span className="text-[11px] text-[#718096] w-20">{f.suffix}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
              <Btn variant="primary" size="sm">Save Security Policy</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── Notifications ── */}
      {settingsTab === "notifications" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-1">Alert Types</h3>
            <p className="text-[11px] text-[#718096] mb-4">Control which events trigger platform notifications</p>
            <SettingRow label="SLA Breach Alerts" description="Notify when any queue drops below threshold"><Toggle name="slaBreach" /></SettingRow>
            <SettingRow label="Agent High-Occupancy Alerts" description="Alert when agent occupancy exceeds 90% for 30+ min"><Toggle name="agentAlerts" /></SettingRow>
            <SettingRow label="System Health Alerts" description="CPU, memory, latency threshold breaches"><Toggle name="systemAlerts" /></SettingRow>
            <SettingRow label="Weekly Performance Digest" description="Automated PDF report every Monday 08:00"><Toggle name="weeklyDigest" /></SettingRow>
            <SettingRow label="New Tenant Onboarding" description="Notify admins when a new tenant activates"><Toggle name="newTenant" /></SettingRow>
          </div>

          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-1">Delivery Channels</h3>
            <p className="text-[11px] text-[#718096] mb-4">Where notifications are sent</p>
            <div className="space-y-4 mb-4">
              {[
                { label: "Email Recipients", value: "j.dawson@clearvoice.io, m.santos@clearvoice.io", type: "text" },
                { label: "Slack Webhook URL", value: "https://hooks.slack.com/services/T02K/BXXX/xxxx", type: "text" },
                { label: "PagerDuty Integration Key", value: "••••••••••••••••••••••••••••••••", type: "password" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[11px] text-[#718096] mb-1">{f.label}</label>
                  <input type={f.type} defaultValue={f.value} className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                </div>
              ))}
            </div>
            <SettingRow label="Audit Digest Emails" description="Daily email with all platform audit events"><Toggle name="auditEmails" /></SettingRow>
            <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
              <Btn variant="primary" size="sm">Save Notification Settings</Btn>
            </div>
          </div>
        </div>
      )}

      {/* ── Integrations ── */}
      {settingsTab === "integrations" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl" style={glass}>
              <h3 className="text-white font-semibold mb-4">Channel Integrations</h3>
              <SettingRow label="Email Channel" description="SMTP/IMAP email integration"><Toggle name="emailChannel" /></SettingRow>
              <SettingRow label="WhatsApp Business API" description="Meta Cloud API integration"><Toggle name="whatsapp" /></SettingRow>
              <SettingRow label="Live Chat Widget" description="Website chat embedded widget"><Toggle name="chat" /></SettingRow>
              <SettingRow label="Facebook Messenger" description="Meta Business Suite integration"><Toggle name="facebook" /></SettingRow>
              <SettingRow label="Instagram DMs" description="Instagram Business messaging"><Toggle name="instagram" /></SettingRow>
            </div>

            <div className="p-5 rounded-xl" style={glass}>
              <h3 className="text-white font-semibold mb-4">CRM & Business Systems</h3>
              <div className="space-y-3">
                {[
                  { name: "Salesforce CRM", status: "connected", logo: "SF", color: "#00A1E0" },
                  { name: "HubSpot", status: "connected", logo: "HS", color: "#FF7A59" },
                  { name: "Zendesk", status: "disconnected", logo: "ZD", color: "#03363D" },
                  { name: "Microsoft Teams", status: "connected", logo: "MT", color: "#6264A7" },
                  { name: "Jira Service Mgmt", status: "disconnected", logo: "JR", color: "#0052CC" },
                  { name: "Power BI", status: "disconnected", logo: "BI", color: "#F2C811" },
                ].map((int) => (
                  <div key={int.name} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: int.color }}>
                      {int.logo}
                    </div>
                    <div className="flex-1">
                      <div className="text-[12px] text-white font-medium">{int.name}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusDot status={int.status === "connected" ? "active" : "offline"} />
                      <span className="text-[11px] text-[#718096]">{int.status}</span>
                      <Btn variant={int.status === "connected" ? "ghost" : "outline"} size="xs">
                        {int.status === "connected" ? "Configure" : "Connect"}
                      </Btn>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Branding ── */}
      {settingsTab === "branding" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-4">White-label Settings</h3>
            <SettingRow label="White-label Mode" description="Hide all ClearVoice branding from tenant portals"><Toggle name="whiteLabel" /></SettingRow>
            <SettingRow label="Custom Domain" description="Serve the portal from your own domain"><Toggle name="customDomain" /></SettingRow>
            {toggles.customDomain && (
              <div className="mt-3 p-3 rounded-lg" style={{ background: "rgba(0,102,204,0.07)", border: "1px solid rgba(0,102,204,0.2)" }}>
                <label className="block text-[10px] text-[#718096] mb-1">Custom Domain</label>
                <input placeholder="analytics.yourcompany.com" className="w-full px-3 py-1.5 rounded text-[11px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }} />
                <div className="mt-2 text-[10px] text-[#718096]">Point your DNS CNAME to <span style={mono} className="text-[#3399FF]">portal.clearvoice.io</span></div>
              </div>
            )}
            <div className="space-y-4 mt-4">
              {[
                { label: "Platform Display Name", value: "ClearVoice Analytics" },
                { label: "Support URL", value: "https://help.clearvoice.io" },
                { label: "Privacy Policy URL", value: "https://clearvoice.io/privacy" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[11px] text-[#718096] mb-1">{f.label}</label>
                  <input defaultValue={f.value} className="w-full px-3 py-2 rounded-lg text-[12px] text-[#A0AEC0] outline-none" style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }} />
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-xl" style={glass}>
            <h3 className="text-white font-semibold mb-4">Visual Identity</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] text-[#718096] mb-2">Logo Upload</label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: C.blue }}>
                    <Headphones size={20} className="text-white" />
                  </div>
                  <div>
                    <Btn variant="outline" size="sm"><Plus size={11} />Upload Logo</Btn>
                    <div className="text-[10px] text-[#718096] mt-1">SVG or PNG · 200×200px recommended</div>
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-[#718096] mb-2">Brand Colours</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Primary", value: "#0066CC" },
                    { label: "Accent", value: "#3399FF" },
                    { label: "Background", value: "#060B18" },
                    { label: "Success", value: "#00C17C" },
                  ].map((c) => (
                    <div key={c.label} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                      <div className="w-6 h-6 rounded-md flex-shrink-0" style={{ background: c.value, border: "1px solid rgba(255,255,255,0.15)" }} />
                      <div>
                        <div className="text-[10px] text-[#718096]">{c.label}</div>
                        <div className="text-[11px] text-[#A0AEC0]" style={mono}>{c.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[11px] text-[#718096] mb-2">Favicon</label>
                <Btn variant="outline" size="sm"><Plus size={11} />Upload Favicon</Btn>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.05)]">
              <Btn variant="primary" size="sm">Save Branding</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GenericScreen({ title, description, icon: Icon }: { title: string; description: string; icon: React.ElementType }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard label="Total Records" value="—" icon={Database} color={C.blue} />
        <KPICard label="Last Updated" icon={Clock} value="Just now" color={C.green} />
        <KPICard label="Active Items" value="—" icon={Activity} color={C.purple} />
        <KPICard label="Pending Actions" value="0" icon={AlertCircle} color={C.amber} />
      </div>
      <div className="p-12 text-center rounded-xl" style={glass}>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(0,102,204,0.15)", border: "1px solid rgba(0,102,204,0.3)" }}>
          <Icon size={28} className="text-[#3399FF]" />
        </div>
        <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
        <p className="text-[#718096] text-[13px] max-w-md mx-auto">{description}</p>
        <div className="flex items-center justify-center gap-3 mt-6">
          <Btn variant="primary" size="md"><Plus size={14} />Configure</Btn>
          <Btn variant="outline" size="md"><FileText size={14} />Documentation</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────
function Sidebar({ active, setActive, collapsed, setCollapsed }: { active: string; setActive: (id: string) => void; collapsed: boolean; setCollapsed: (v: boolean) => void }) {
  return (
    <div
      className="flex flex-col h-full flex-shrink-0 transition-all duration-300 overflow-hidden"
      style={{ width: collapsed ? 56 : 220, background: C.sidebarBg, borderRight: "1px solid rgba(0,102,204,0.12)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-14 border-b border-[rgba(0,102,204,0.12)] flex-shrink-0">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: C.blue }}>
          <Headphones size={14} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div className="text-[13px] font-bold text-white tracking-tight leading-none">ClearVoice</div>
            <div className="text-[10px] text-[#718096] tracking-wide">ANALYTICS</div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto w-6 h-6 flex items-center justify-center rounded text-[#718096] hover:text-white hover:bg-[rgba(255,255,255,0.06)] transition-colors"
        >
          {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
        </button>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
        {navSections.map((section) => (
          <div key={section.title} className="mb-3">
            {!collapsed && (
              <div className="px-2 py-1 text-[10px] font-semibold tracking-widest text-[#4A5568] uppercase mb-1">
                {section.title}
              </div>
            )}
            {section.items.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  title={collapsed ? item.label : undefined}
                  className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-[12px] transition-all mb-0.5 text-left ${
                    isActive ? "text-white" : "text-[#718096] hover:text-[#A0AEC0] hover:bg-[rgba(255,255,255,0.04)]"
                  }`}
                  style={isActive ? { background: "rgba(0,102,204,0.18)", border: "1px solid rgba(0,102,204,0.25)", color: "#3399FF" } : { border: "1px solid transparent" }}
                >
                  <item.icon size={14} className="flex-shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate font-medium">{item.label}</span>
                      {item.badge && (
                        <span
                          className="text-[9px] font-bold px-1.5 py-0.5 rounded"
                          style={{
                            background: item.badge === "LIVE" ? "rgba(0,193,124,0.2)" : "rgba(139,92,246,0.2)",
                            color: item.badge === "LIVE" ? C.green : C.purple,
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </div>
        ))}
        {/* Extra quick links */}
        {!collapsed && (
          <div className="mb-3">
            <div className="px-2 py-1 text-[10px] font-semibold tracking-widest text-[#4A5568] uppercase mb-1">Tools</div>
            {[
              { id: "wallboard", label: "Wallboard", icon: Monitor },
              { id: "system-health", label: "System Health", icon: Activity },
              { id: "report-builder", label: "Report Builder", icon: FileText },
            ].map((item) => {
              const isActive = active === item.id;
              return (
                <button key={item.id} onClick={() => setActive(item.id)} className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-lg text-[12px] transition-all mb-0.5 text-left ${isActive ? "text-white" : "text-[#718096] hover:text-[#A0AEC0] hover:bg-[rgba(255,255,255,0.04)]"}`} style={isActive ? { background: "rgba(0,102,204,0.18)", border: "1px solid rgba(0,102,204,0.25)", color: "#3399FF" } : { border: "1px solid transparent" }}>
                  <item.icon size={14} className="flex-shrink-0" />
                  <span className="flex-1 truncate font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-[rgba(0,102,204,0.12)] p-3 flex-shrink-0">
        <div className={`flex items-center gap-2 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-7 h-7 rounded-full bg-[#0066CC] flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-[11px] text-white font-medium truncate">John Dawson</div>
              <div className="text-[10px] text-[#718096]">Super Admin</div>
            </div>
          )}
          {!collapsed && (
            <button className="w-6 h-6 flex items-center justify-center text-[#718096] hover:text-[#FF4757] transition-colors">
              <LogOut size={12} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── TopBar ────────────────────────────────────────────────────────────────────
const screenTitles: Record<string, string> = {
  dashboard: "Executive Dashboard",
  "live-monitor": "Live Monitor",
  calls: "Calls Report",
  "call-journey": "Call Journey",
  "caller-journal": "Caller Journal",
  agents: "Agent Performance",
  "agent-journey": "Agent Journey",
  queues: "Queue Performance",
  campaigns: "Campaign Analytics",
  email: "Email Analytics",
  whatsapp: "WhatsApp Analytics",
  chats: "Chat Analytics",
  quality: "Quality Survey",
  reports: "Reports",
  "bi-analytics": "BI Analytics",
  "ai-insights": "AI Insights",
  "scheduled-reports": "Scheduled Reports",
  administration: "Administration",
  tenants: "Tenant Management",
  billing: "Billing",
  api: "API Management",
  settings: "Settings",
  wallboard: "Wallboard",
  "system-health": "System Health",
  "report-builder": "Report Builder",
};

function TopBar({ activeScreen }: { activeScreen: string }) {
  const [search, setSearch] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="flex items-center gap-3 px-5 h-14 flex-shrink-0 border-b border-[rgba(0,102,204,0.12)]" style={{ background: "rgba(7,16,30,0.9)", backdropFilter: "blur(10px)" }}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-[12px] mr-2">
        <span className="text-[#718096]">ClearVoice</span>
        <ChevronRight size={11} className="text-[#4A5568]" />
        <span className="text-white font-medium">{screenTitles[activeScreen] || activeScreen}</span>
      </div>

      {/* Tenant selector */}
      <button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-[#A0AEC0] hover:text-white transition-colors flex-shrink-0"
        style={{ background: "rgba(0,102,204,0.1)", border: "1px solid rgba(0,102,204,0.2)" }}
      >
        <Building2 size={11} />
        All Tenants
        <ChevronDown size={10} />
      </button>

      {/* Date range */}
      <button
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] text-[#A0AEC0] hover:text-white transition-colors flex-shrink-0"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Calendar size={11} />
        Jan 8–14, 2025
        <ChevronDown size={10} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-xs relative">
        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full pl-8 pr-3 py-1.5 rounded-lg text-[12px] text-[#A0AEC0] placeholder:text-[#4A5568] outline-none focus:border-[rgba(0,102,204,0.5)] transition-colors"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        />
      </div>

      <div className="ml-auto flex items-center gap-1">
        {/* Export */}
        <Btn variant="ghost" size="xs"><Download size={12} />Export</Btn>

        {/* AI Assistant */}
        <Btn variant="outline" size="xs">
          <Brain size={11} />AI Assistant
        </Btn>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-8 h-8 flex items-center justify-center rounded-lg text-[#718096] hover:text-white hover:bg-[rgba(255,255,255,0.06)] transition-colors"
          >
            <Bell size={15} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#FF4757]" />
          </button>
          {notifOpen && (
            <div
              className="absolute right-0 top-10 w-72 rounded-xl shadow-2xl z-50 p-3"
              style={{ background: "#0D1428", border: "1px solid rgba(0,102,204,0.25)" }}
            >
              <div className="text-[11px] text-[#718096] mb-3 font-semibold tracking-wide">NOTIFICATIONS</div>
              {[
                { msg: "Billing queue SLA at risk — 78.2%", type: "critical", time: "2m ago" },
                { msg: "Agent Marcus Webb: high occupancy alert", type: "warning", time: "8m ago" },
                { msg: "Scheduled report 'Weekly Executive' sent", type: "info", time: "1h ago" },
              ].map((n, i) => (
                <div key={i} className="flex items-start gap-2 p-2 rounded-lg mb-1 hover:bg-[rgba(255,255,255,0.04)] cursor-pointer transition-colors">
                  <AlertCircle size={12} style={{ color: n.type === "critical" ? C.red : n.type === "warning" ? C.amber : C.blue, marginTop: 2, flexShrink: 0 }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] text-[#A0AEC0]">{n.msg}</div>
                    <div className="text-[10px] text-[#4A5568] mt-0.5">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User */}
        <button className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-[rgba(255,255,255,0.06)] transition-colors ml-1">
          <div className="w-6 h-6 rounded-full bg-[#0066CC] flex items-center justify-center text-white text-[10px] font-bold">JD</div>
          <ChevronDown size={11} className="text-[#718096]" />
        </button>
      </div>
    </div>
  );
}

// ─── Screen router ─────────────────────────────────────────────────────────────
function renderScreen(id: string) {
  switch (id) {
    case "dashboard": return <ExecutiveDashboard />;
    case "live-monitor": return <LiveMonitor />;
    case "calls": return <CallsReport />;
    case "call-journey": return <CallJourney />;
    case "caller-journal": return <CallerJournal />;
    case "agents": return <AgentPerformance />;
    case "agent-journey": return <AgentJourney />;
    case "queues": return <QueuePerformance />;
    case "campaigns": return <CampaignAnalytics />;
    case "email": return <EmailAnalytics />;
    case "ai-insights": return <AIInsightsDashboard />;
    case "tenants": return <MultiTenantManagement />;
    case "wallboard": return <Wallboard />;
    case "system-health": return <SystemHealth />;
    case "whatsapp": return <GenericScreen title="WhatsApp Analytics" description="Monitor WhatsApp Business channel performance, message volumes, response times, and agent metrics." icon={MessageCircle} />;
    case "chats": return <GenericScreen title="Live Chat Analytics" description="Track website and in-app chat interactions, chatbot deflection rates, and agent chat performance." icon={MessageSquare} />;
    case "quality": return <GenericScreen title="Quality Survey Dashboard" description="Analyse CSAT, NPS, and CES survey results, quality scoring, and call recording evaluation workflows." icon={Star} />;
    case "reports": return <GenericScreen title="Reports Library" description="Browse and run pre-built operational and executive reports. Schedule delivery to stakeholders." icon={BarChart2} />;
    case "bi-analytics": return <GenericScreen title="BI Analytics" description="Connect to your data warehouse, build custom dimensions, and create multi-source analytical dashboards." icon={Database} />;
    case "scheduled-reports": return <GenericScreen title="Scheduled Reports" description="Manage automated report delivery schedules, recipients, formats, and delivery confirmations." icon={Calendar} />;
    case "administration": return <AdministrationScreen />;
    case "billing": return <BillingScreen />;
    case "api": return <ApiManagementScreen />;
    case "settings": return <SettingsScreen />;
    case "report-builder": return <GenericScreen title="Report Builder" description="Drag-and-drop custom report designer. Build pixel-perfect reports using any data dimension." icon={FileText} />;
    default: return <ExecutiveDashboard />;
  }
}

// ─── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeScreen, setActiveScreen] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div
      className="flex h-screen w-full overflow-hidden"
      style={{ background: "linear-gradient(135deg, #060B18 0%, #08101E 60%, #0A1228 100%)", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Sidebar
        active={activeScreen}
        setActive={setActiveScreen}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <TopBar activeScreen={activeScreen} />
        <main className="flex-1 overflow-y-auto p-5">
          {renderScreen(activeScreen)}
        </main>
      </div>
    </div>
  );
}
