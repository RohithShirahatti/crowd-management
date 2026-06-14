import { BarChart3, FileText, Download, ShieldAlert, TrendingUp, Clock3, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Reports - AI Crowd Monitoring',
  description: 'Operational reports and summaries for crowd monitoring activity',
}

const summaryCards = [
  {
    title: 'Reports Generated',
    value: '24',
    detail: 'Last 24 hours',
    icon: FileText,
    gradient: 'from-cyan-400 to-blue-500',
  },
  {
    title: 'Export Ready',
    value: '18',
    detail: 'PDF and CSV available',
    icon: Download,
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    title: 'Risk Reviews',
    value: '6',
    detail: 'Requires follow-up',
    icon: ShieldAlert,
    gradient: 'from-orange-400 to-red-500',
  },
  {
    title: 'Trend Delta',
    value: '+12%',
    detail: 'Compared to last period',
    icon: TrendingUp,
    gradient: 'from-purple-400 to-pink-500',
  },
]

const reportRows = [
  {
    name: 'Daily Crowd Overview',
    status: 'Complete',
    time: 'Just now',
    format: 'PDF',
    note: 'Consolidated summary for all monitored zones.',
  },
  {
    name: 'Peak Density Analysis',
    status: 'Complete',
    time: '10 min ago',
    format: 'CSV',
    note: 'Hourly density spikes and congestion points.',
  },
  {
    name: 'Alert Response Log',
    status: 'Processing',
    time: '18 min ago',
    format: 'PDF',
    note: 'Incident timeline with operator response notes.',
  },
  {
    name: 'Camera Health Audit',
    status: 'Complete',
    time: '1 hr ago',
    format: 'XLSX',
    note: 'Signal quality, uptime, and maintenance flags.',
  },
]

const insights = [
  'Zone A remained the highest-density area during the reporting window.',
  'Alert volume dropped after targeted flow control measures were applied.',
  'All core cameras stayed online with no sustained signal loss.',
]

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-cyan-600/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-glow-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10">
        <div className="border-b border-slate-800/50 backdrop-blur-sm sticky top-0 z-20 bg-slate-950/80">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
                  Reports
                </h1>
                <p className="text-slate-400 mt-1">Operational summaries and exported monitoring reports</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-slate-400">Last generated</p>
                <p className="text-white font-medium">Just now</p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {summaryCards.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.title} className="dashboard-card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="stat-label mb-2">{card.title}</p>
                      <div className="flex items-baseline gap-2">
                        <span className="counter-text text-3xl">{card.value}</span>
                      </div>
                      <p className="text-sm text-slate-400 mt-2">{card.detail}</p>
                    </div>
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-[0_0_20px_rgba(34,211,238,0.15)]`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              )
            })}
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 dashboard-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-white">Generated Reports</h2>
                  <p className="text-sm text-slate-400">Latest outputs ready for review and export</p>
                </div>
                <div className="flex items-center gap-2 text-cyan-400 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Synced
                </div>
              </div>

              <div className="space-y-4">
                {reportRows.map((report) => (
                  <div key={report.name} className="rounded-xl border border-slate-800/70 bg-slate-950/40 p-4 hover:border-cyan-400/30 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white">{report.name}</h3>
                          <span className="text-[10px] uppercase tracking-wider text-cyan-300 border border-cyan-400/20 rounded-full px-2 py-0.5">
                            {report.format}
                          </span>
                        </div>
                        <p className="text-sm text-slate-400">{report.note}</p>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="flex items-center gap-1 text-slate-400">
                          <Clock3 className="w-4 h-4" />
                          {report.time}
                        </div>
                        <span
                          className={`text-xs font-semibold px-3 py-1 rounded-full ${
                            report.status === 'Complete'
                              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                              : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
                          }`}
                        >
                          {report.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <BarChart3 className="w-5 h-5 text-cyan-400" />
                <h2 className="text-lg font-semibold text-white">Key Findings</h2>
              </div>
              <div className="space-y-4">
                {insights.map((item) => (
                  <div key={item} className="rounded-xl border border-slate-800/70 bg-slate-950/40 p-4">
                    <p className="text-sm text-slate-300 leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
