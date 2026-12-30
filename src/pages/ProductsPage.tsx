import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  ChevronRight,
  Database,
  MessageSquareText,
  Mic,
  Play,
  Presentation,
  ShoppingBag,
} from 'lucide-react';
import { PRODUCTS_DATA, ProductItem } from '../data/cloudrData';
import aiWorkspaceImg from '../assets/images/product_innovation_lab_1798624661259.jpg';
import companyTeamImg from '../assets/images/company_team_vibrant_1798624387228.jpg';
import opsCenterImg from '../assets/images/enterprise_operations_center_1798624020058.jpg';

interface ProductsPageProps {
  onOpenQuote: () => void;
}

const iconMap: Record<ProductItem['icon'], React.ElementType> = {
  Mic,
  Database,
  MessageSquareText,
  Bot,
  Presentation,
  ShoppingBag,
};

const InteractiveProductDemo: React.FC<{ demoType: ProductItem['demoType'] }> = ({ demoType }) => {
  const [voiceStep, setVoiceStep] = useState(0);
  const [analyticsQuery, setAnalyticsQuery] = useState(0);
  const [agentRun, setAgentRun] = useState(2);
  const [selectedPersona, setSelectedPersona] = useState('Executive');
  const [selectedRegion, setSelectedRegion] = useState('North America');

  if (demoType === 'voice') {
    const prompts = [
      {
        label: 'Reschedule Appointment',
        caller: 'Hi, I need to move my cloud architecture review from Tuesday to Thursday morning.',
        agent: 'I found your architecture review on Tuesday at 10:00 AM. Thursday at 9:30 AM and 11:00 AM are open—would you like me to confirm 9:30 AM and send updated invites?',
        latency: '420ms',
        action: 'CRM Calendar Sync · Verified',
      },
      {
        label: 'Order Status Check',
        caller: 'Can you check the shipment status for enterprise order #CR-4821?',
        agent: 'Order #CR-4821 cleared regional dispatch at 06:15 AM and is scheduled for delivery tomorrow by 2:00 PM. I have also texted the live tracking link to your mobile number.',
        latency: '390ms',
        action: 'ERP Order Lookup · Authenticated',
      },
      {
        label: 'Urgent Incident Triage',
        caller: 'Our production API latency spiked in eu-west-1.',
        agent: 'I detected elevated p95 latency on cluster eu-west-1 starting 4 minutes ago. I opened high-priority ticket INC-9042 and am transferring you now with full trace context to our on-call SRE.',
        latency: '510ms',
        action: 'ITSM Escalation · Warm Transfer Ready',
      },
    ];
    const current = prompts[voiceStep];
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          {prompts.map((p, idx) => (
            <button
              key={p.label}
              onClick={() => setVoiceStep(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                voiceStep === idx
                  ? 'bg-[#1D54A6] text-white'
                  : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="space-y-3 bg-[#F4F7FB] dark:bg-[#0B1D36] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-700/60">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Caller Transcript</div>
          <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">"{current.caller}"</p>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-mono text-[#1D54A6] dark:text-sky-300 font-bold mb-1">
              <span>Smart Voice Agent Response</span>
              <span>{current.latency}</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">"{current.agent}"</p>
          </div>
          <div className="pt-2 text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-bold">
            Action: {current.action}
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'data') {
    const pipelines = [
      { source: 'PostgreSQL Core OLTP', mode: 'CDC Stream', throughput: '4.2M/hr', quality: '99.8%' },
      { source: 'Salesforce & ERP APIs', mode: 'Incremental', throughput: '1.8M/hr', quality: '99.6%' },
      { source: 'IoT Edge Telemetry', mode: 'Kafka → Lake', throughput: '6.1M/hr', quality: '99.4%' },
    ];
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Hourly Ingestion</div>
            <div className="text-2xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 mt-1">12.1M</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Schema Freshness</div>
            <div className="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 mt-1">99.6%</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Active Tables</div>
            <div className="text-2xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 mt-1">418</div>
          </div>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-500 dark:text-slate-400 font-mono uppercase">
              <tr>
                <th className="px-4 py-3">Pipeline Source</th>
                <th className="px-4 py-3">Sync Mode</th>
                <th className="px-4 py-3">Throughput</th>
                <th className="px-4 py-3">Quality</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {pipelines.map((row) => (
                <tr key={row.source}>
                  <td className="px-4 py-3 font-bold text-slate-800 dark:text-slate-100">{row.source}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.mode}</td>
                  <td className="px-4 py-3 font-mono text-[#1D54A6] dark:text-sky-300 font-bold">{row.throughput}</td>
                  <td className="px-4 py-3 font-mono text-emerald-600 dark:text-emerald-400 font-bold">{row.quality}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (demoType === 'analytics') {
    const questions = [
      {
        q: 'Which regions led margin growth in Q4?',
        sql: "SELECT region, ROUND(gross_margin_pct, 1) AS margin\nFROM semantic_retail_kpis\nWHERE fiscal_quarter = '2025-Q4'\nORDER BY margin DESC;",
        bars: [
          { label: 'Midwest', value: 84, text: '+6.2%' },
          { label: 'Northeast', value: 72, text: '+4.8%' },
          { label: 'West', value: 64, text: '+3.9%' },
        ],
        summary: 'Midwest led Q4 gross margin expansion (+6.2%), driven by faster shelf replenishment on seasonal categories.',
      },
      {
        q: 'Show cloud spend savings after FinOps rightsizing',
        sql: "SELECT service_group, savings_pct\nFROM finops_savings_summary\nWHERE period = 'Last_90_Days'\nORDER BY savings_pct DESC;",
        bars: [
          { label: 'Kubernetes Compute', value: 88, text: '-38%' },
          { label: 'Idle Storage Tiers', value: 69, text: '-29%' },
          { label: 'Analytics Warehouses', value: 58, text: '-24%' },
        ],
        summary: 'Total infrastructure run-rate decreased 35% quarter-over-quarter with zero degradation in p95 SLA compliance.',
      },
    ];
    const current = questions[analyticsQuery];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {questions.map((item, idx) => (
            <button
              key={item.q}
              onClick={() => setAnalyticsQuery(idx)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                analyticsQuery === idx
                  ? 'bg-[#1D54A6] text-white'
                  : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {item.q}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <pre className="p-4 rounded-2xl bg-[#0B1D36] text-sky-200 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-700">
            {current.sql}
          </pre>
          <div className="p-5 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1D54A6] dark:text-sky-300">
              <BarChart3 className="w-4 h-4" />
              Governed KPI Summary
            </div>
            <div className="space-y-2.5">
              {current.bars.map((bar) => (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{bar.label}</span>
                    <span className="font-mono text-[#1D54A6] dark:text-sky-300">{bar.text}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB]"
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 pt-1">{current.summary}</p>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'agent') {
    const steps = [
      { title: '1. Ingest Incident Alert', detail: 'Parsed ServiceNow payload & correlated Datadog logs.' },
      { title: '2. Retrieve Runbook Context', detail: 'Matched approved rollback policy v4.2 from RAG store.' },
      { title: '3. Human Approval Gate', detail: 'Requested change-owner sign-off for prod node scale-out.' },
      { title: '4. Execute & Verify SLO', detail: 'Applied Terraform action; p95 latency recovered in 48s.' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Autonomous Workflow Execution Trace
          </span>
          <button
            onClick={() => setAgentRun((prev) => (prev + 1) % (steps.length + 1))}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#1D54A6] text-white text-xs font-bold hover:bg-[#164178] transition-colors"
          >
            <Play className="w-3.5 h-3.5" />
            Step Workflow
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {steps.map((s, idx) => {
            const done = idx <= agentRun;
            return (
              <div
                key={s.title}
                className={`p-4 rounded-2xl border transition-all ${
                  done
                    ? 'bg-[#F4F7FB] dark:bg-[#0B1D36] border-[#1D54A6]/50'
                    : 'bg-white/50 dark:bg-[#0B1D36]/40 border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{s.title}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{s.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (demoType === 'demonstrator') {
    const personas: Record<string, { headline: string; bullets: string[] }> = {
      Executive: {
        headline: 'Strategic ROI & Transformation Velocity',
        bullets: [
          'Executive KPI dashboard connecting cloud spend directly to product revenue',
          '98% client retention supported by SLA-backed 24/7 managed operations',
          'Accelerated deployment cycles across multi-region business units',
        ],
      },
      'IT Leader': {
        headline: 'Security, Governance & Operational Control',
        bullets: [
          'Zero-trust landing zones with automated policy-as-code compliance checks',
          'Role-scoped AI agent connectors with complete audit trace logs',
          'Predictable FinOps budgeting and automated anomaly alerting',
        ],
      },
      'Solution Architect': {
        headline: 'Composable Multi-Cloud & Data Blueprints',
        bullets: [
          'CDC streaming into Snowflake and BigQuery semantic metric layers',
          'GitOps Kubernetes orchestration across AWS, Azure, and GCP',
          'Low-latency RAG retrieval with groundedness evaluation pipelines',
        ],
      },
    };
    const active = personas[selectedPersona];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {Object.keys(personas).map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPersona(p)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedPersona === p
                  ? 'bg-[#1D54A6] text-white'
                  : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
              }`}
            >
              {p} View
            </button>
          ))}
        </div>
        <div className="p-6 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700 space-y-3">
          <h4 className="text-lg font-bold text-[#1D54A6] dark:text-sky-300">{active.headline}</h4>
          <ul className="space-y-2">
            {active.bullets.map((b) => (
              <li key={b} className="text-sm text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // revcognix
  const regionData: Record<string, { osa: string; alerts: number; margin: string; items: string[] }> = {
    'North America': {
      osa: '97.4%',
      alerts: 14,
      margin: '+14.2%',
      items: ['Store #104 · Beverage Endcap Low Stock', 'Store #219 · Planogram Drift Detected'],
    },
    Europe: {
      osa: '96.9%',
      alerts: 9,
      margin: '+11.8%',
      items: ['Store #412 · Seasonal Display Restock Needed', 'Store #428 · Reorder Trigger Queued'],
    },
    APAC: {
      osa: '98.1%',
      alerts: 6,
      margin: '+15.4%',
      items: ['Store #708 · Fast-Mover SKU Forecast Spike'],
    },
  };
  const activeRegion = regionData[selectedRegion];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(regionData).map((region) => (
          <button
            key={region}
            onClick={() => setSelectedRegion(region)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedRegion === region
                ? 'bg-[#1D54A6] text-white'
                : 'bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {region}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">On-Shelf Availability</div>
          <div className="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 mt-1">{activeRegion.osa}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Open Shelf Alerts</div>
          <div className="text-2xl font-extrabold font-mono text-amber-600 dark:text-amber-400 mt-1">{activeRegion.alerts}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#0B1D36] border border-slate-200 dark:border-slate-700">
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Inventory Margin Lift</div>
          <div className="text-2xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 mt-1">{activeRegion.margin}</div>
        </div>
      </div>
      <div className="space-y-2">
        {activeRegion.items.map((alert) => (
          <div
            key={alert}
            className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs font-medium text-amber-900 dark:text-amber-200"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{alert}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ProductsPage: React.FC<ProductsPageProps> = ({ onOpenQuote }) => {
  const { slug } = useParams<{ slug?: string }>();
  const product = slug ? PRODUCTS_DATA.find((p) => p.slug === slug) : undefined;

  if (!slug || !product) {
    return (
      <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">Products Hub</span>
          </nav>

          <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold">
                Zion Logic Product Suite
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
                Intelligence, put to work.
              </h1>
              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                Explore enterprise-ready AI, voice, analytics, and retail intelligence platforms engineered for rapid deployment and interactive demonstration.
              </p>
            </div>
            <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
              <img
                src={aiWorkspaceImg}
                alt="Zion Logic product engineering studio"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS_DATA.map((item, idx) => {
              const Icon = iconMap[item.icon] || Bot;
              return (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                >
                  <Link
                    to={`/products/${item.slug}`}
                    className="h-full bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg hover:-translate-y-1.5 hover:border-[#1D54A6]/50 transition-all duration-300 flex flex-col justify-between group"
                  >
                    <div className="h-44 overflow-hidden bg-[#1B314E] relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 flex items-center gap-2 text-white">
                        <div className="w-9 h-9 rounded-xl bg-[#1D54A6] flex items-center justify-center shadow">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-sky-200 font-bold">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors">
                          {item.name}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.shortDesc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                        <span>Open Interactive Demo</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const Icon = iconMap[product.icon] || Bot;

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to="/products" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{product.name}</span>
          </nav>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Products Hub
          </Link>
        </div>

        {/* Hero */}
        <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-3xl overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-9 sm:p-12 space-y-6">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
              <Icon className="w-4 h-4" />
              <span>{product.category}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{product.name}</h1>
            <h2 className="text-lg sm:text-xl font-semibold text-sky-200">{product.headline}</h2>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">{product.description}</p>
            <button
              onClick={onOpenQuote}
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#18458B] to-[#2563EB] hover:from-[#1E40AF] hover:to-[#1D54A6] text-white font-bold text-sm shadow-lg inline-flex items-center gap-2 transition-all"
            >
              <span>Request Product Walkthrough</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-5 relative min-h-[260px]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {product.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white dark:bg-[#112847] rounded-3xl p-7 border border-slate-200/80 dark:border-slate-700/60 shadow-lg text-center"
            >
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-[#1D54A6] dark:text-sky-300 tabular-nums">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Demo Panel */}
        <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700/60 shadow-xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[#1D54A6] dark:text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
                <Activity className="w-4 h-4" />
                <span>Interactive Product Preview</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {product.name} Live Simulation
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Select options below to explore capabilities
            </span>
          </div>

          <InteractiveProductDemo demoType={product.demoType} />
        </div>

        {/* Visual Deployment Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative h-56 rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-700/60 bg-[#0B1D36] group">
            <img
              src={companyTeamImg}
              alt="Collaborative enterprise deployment team"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/85 via-[#0B1D36]/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                Guided Rollout
              </span>
              <span className="text-lg font-bold">Tailored to Your Enterprise Stack</span>
            </div>
          </div>
          <div className="relative h-56 rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 dark:border-slate-700/60 bg-[#0B1D36] group">
            <img
              src={opsCenterImg}
              alt="Production monitoring and reliability center"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/85 via-[#0B1D36]/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <span className="text-[11px] font-mono uppercase tracking-widest text-sky-300 font-bold block">
                Managed Reliability
              </span>
              <span className="text-lg font-bold">Backed by 24/7 SRE & Governance</span>
            </div>
          </div>
        </div>

        {/* Modules & Capabilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Product Modules</h2>
            <div className="space-y-4">
              {product.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="bg-white dark:bg-[#112847] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-1.5"
                >
                  <h3 className="font-bold text-slate-900 dark:text-white">{mod.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{mod.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white dark:bg-[#112847] rounded-3xl p-8 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-6">
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">Key Capabilities</h2>
              <ul className="space-y-2.5">
                {product.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Measured Outcomes</h3>
              <ul className="space-y-2.5">
                {product.outcomes.map((out) => (
                  <li key={out} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <ArrowRight className="w-4 h-4 text-[#1D54A6] dark:text-sky-300 shrink-0 mt-0.5" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
