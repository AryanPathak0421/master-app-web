import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus, Clock, MapPin, MessageCircle, Check, HandCoins, HelpCircle,
  ShieldAlert, Radio, ChevronRight, Siren, Flame, HeartHandshake, Sparkles,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Avatar from '../../components/ui/Avatar'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { EmptyState } from '../../components/ui/Misc'
import { Field, Input, Textarea, Select, ChipSelect, ImageUpload } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { useApp } from '../../context/AppContext'
import { sosRequests, sosCategories, sosStatusFlow } from '../../mock/data'
import { cn, inr, timeAgo } from '../../lib/cn'

const urgencyTone = { Emergency: 'danger', Urgent: 'secondary', Normal: 'neutral' }

function RequestCard({ r, onOpen }) {
  const toast = useToast()
  const isEmergency = r.urgency === 'Emergency'
  return (
    <div className={cn('card-interactive overflow-hidden', isEmergency && 'border-danger/40')}>
      <div className={cn('h-1', isEmergency ? 'bg-gradient-to-r from-danger to-secondary' : r.urgency === 'Urgent' ? 'bg-secondary' : 'bg-line')} />
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Avatar name={r.requester} size="sm" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="truncate text-sm font-bold text-ink">{r.requester}</span>
                <Badge tone={urgencyTone[r.urgency]} dot={isEmergency}>{r.urgency}</Badge>
              </div>
              <p className="truncate text-xs font-medium text-ink-soft">{r.category}</p>
            </div>
          </div>

          <div className="tabular flex shrink-0 items-center gap-1 rounded-xl border border-danger/20 bg-danger/5 px-2.5 py-1 text-xs font-bold text-danger">
            <Clock className="h-3.5 w-3.5" /> {r.expiresIn}
          </div>
        </div>

        <Link to={`/app/sos/${r.id}`} className="mt-3 block">
          <h3 className="text-base font-extrabold leading-snug text-ink transition hover:text-primary">{r.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{r.description}</p>
        </Link>

        <div className="mt-3.5 flex flex-wrap items-center gap-2.5 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2 py-1 font-semibold text-ink">
            <MapPin className="h-3.5 w-3.5 text-primary" /> {r.distance}
          </span>
          <span>{timeAgo(r.time)}</span>
          {r.tip > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-success/10 px-2 py-1 font-bold text-success">
              <HandCoins className="h-3.5 w-3.5" /> {inr(r.tip)} tip
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-2 py-1 font-semibold text-primary">
              <HeartHandshake className="h-3.5 w-3.5" /> Community Help
            </span>
          )}
          <StatusBadge status={r.status} />
          <span className="ml-auto inline-flex items-center gap-1 font-semibold text-success">
            <Radio className="h-3 w-3" /> {r.helpers} helping
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3.5">
          <Button
            size="sm"
            variant={isEmergency ? 'danger' : 'primary'}
            className="flex-1"
            onClick={() => toast('You accepted this request — chat opened', { type: 'success' })}
          >
            <Check className="h-4 w-4" /> Accept
          </Button>
          <Button size="sm" variant="outline" onClick={() => onOpen(r)}>
            <HandCoins className="h-4 w-4" /> Offer
          </Button>
          <Button size="sm" variant="soft" as={Link} to="/app/chat" aria-label="Chat">
            <MessageCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Chat</span>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => toast('Question sent to requester', { type: 'info' })}
            aria-label="Ask question"
            className="h-9 w-9 shrink-0"
          >
            <HelpCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function SOS() {
  const { neighbourhood } = useApp()
  const toast = useToast()
  const [tab, setTab] = useState('All')
  const [createOpen, setCreateOpen] = useState(false)
  const [counter, setCounter] = useState(null)
  const [form, setForm] = useState({ title: '', category: 'Groceries', description: '', qty: '', amount: '', urgency: 'Normal', by: '', delivery: 'Pickup', imgs: [] })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const filterTabs = ['All', 'Emergency', ...sosCategories.slice(0, 6)]
  const list = tab === 'All' ? sosRequests : sosRequests.filter((r) => r.category === tab || (tab === 'Emergency' && r.urgency === 'Emergency'))

  return (
    <div className="grid min-w-0 w-full grid-cols-1 gap-5">
      {/* Immersive Full-Width SOS Hero Banner */}
      <section className="-mx-3 -mt-5 w-[calc(100%+1.5rem)] overflow-hidden rounded-b-[28px] bg-gradient-to-br from-[#2B1218] via-[#4A1824] to-[#1D142C] p-4 pb-5 text-white shadow-pop sm:-mx-5 sm:w-[calc(100%+2.5rem)] sm:p-6 lg:mx-0 lg:mt-0 lg:w-full lg:rounded-3xl">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <img src="/media/radar-live.gif" alt="" className="h-12 w-12 shrink-0 rounded-2xl border border-white/15 bg-white/10 p-1 backdrop-blur-md" />
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#fca5a5]">
                <Radio className="h-3 w-3 text-[#86efac]" /> Live Matching • {neighbourhood.name}
              </span>
              <h1 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Instant Requirement &amp; SOS
              </h1>
              <p className="mt-0.5 text-xs text-white/75 sm:text-sm">
                Urgent help &amp; essentials matched with verified neighbours in real time
              </p>
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={() => setCreateOpen(true)} className="shadow-md">
            <Plus className="h-4 w-4" /> New request
          </Button>
        </div>

        {/* Unified Frosted Glass Metrics Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-2.5 text-center backdrop-blur-md sm:gap-3 sm:p-3">
          <div className="rounded-xl bg-dark/30 px-2 py-2">
            <p className="tabular text-lg font-extrabold text-[#fca5a5] sm:text-xl">{sosRequests.length}</p>
            <p className="text-[10px] font-semibold text-white/75 sm:text-xs">Urgent near you</p>
          </div>
          <div className="rounded-xl bg-dark/30 px-2 py-2">
            <p className="tabular text-lg font-extrabold text-[#86efac] sm:text-xl">{neighbourhood.active}</p>
            <p className="text-[10px] font-semibold text-white/75 sm:text-xs">Neighbours online</p>
          </div>
          <div className="rounded-xl bg-dark/30 px-2 py-2">
            <p className="tabular text-lg font-extrabold text-white sm:text-xl">18</p>
            <p className="text-[10px] font-semibold text-white/75 sm:text-xs">Helped this week</p>
          </div>
        </div>
      </section>

      {/* Scrollable Pill Category Filters */}
      <div className="flex min-w-0 w-full items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        {filterTabs.map((t) => {
          const active = tab === t
          return (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition',
                active
                  ? t === 'Emergency'
                    ? 'border-danger bg-danger text-white shadow-sm shadow-danger/25'
                    : 'border-primary bg-primary text-white shadow-sm shadow-primary/25'
                  : 'border-line bg-surface text-ink-soft hover:border-primary/30 hover:text-ink',
              )}
            >
              {t === 'Emergency' && <Flame className="h-3.5 w-3.5" />}
              {t === 'All' && <Sparkles className="h-3.5 w-3.5" />}
              {t}
            </button>
          )
        })}
      </div>

      {/* Request Cards */}
      {list.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {list.map((r) => <RequestCard key={r.id} r={r} onOpen={setCounter} />)}
        </div>
      ) : (
        <EmptyState
          icon={Siren}
          title="No active requests in this category"
          message="Switch filter or create a new request if you need urgent help nearby."
          action={<Button variant="outline" onClick={() => setTab('All')}>Show all requests</Button>}
        />
      )}

      {/* Status flow explainer */}
      <div className="card p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-ink">How a request flows</h3>
          <Badge tone="success">OTP Verified Handover</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {sosStatusFlow.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-line bg-canvas/80 px-3 py-1.5 text-xs font-semibold text-ink">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{i + 1}</span>
                {s}
              </span>
              {i < sosStatusFlow.length - 1 && <ChevronRight className="h-4 w-4 text-ink-soft/50" />}
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-ink-soft">
          Handover is confirmed with a one-time OTP. Unmatched requests re-broadcast automatically and expire when fulfilled.
        </p>
      </div>

      {/* Create request modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="Create a help request" subtitle="Nearby neighbours will be notified instantly" size="md"
        footer={<><Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { if (!form.title.trim()) return toast('Add a title', { type: 'warning' }); toast('Request posted — matching neighbours now', { type: 'success' }); setCreateOpen(false) }}>Post request</Button></>}>
        <div className="grid gap-4">
          <Field label="What do you need?" required><Input placeholder="e.g. Need a vehicle to reach hospital" value={form.title} onChange={(e) => set('title', e.target.value)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category"><Select value={form.category} onChange={(e) => set('category', e.target.value)}>{sosCategories.map((c) => <option key={c}>{c}</option>)}</Select></Field>
            <Field label="Quantity"><Input placeholder="e.g. 2 packets" value={form.qty} onChange={(e) => set('qty', e.target.value)} /></Field>
          </div>
          <Field label="Description"><Textarea rows={3} placeholder="Add details that help neighbours respond…" value={form.description} onChange={(e) => set('description', e.target.value)} /></Field>
          <Field label="Urgency"><ChipSelect options={['Normal', 'Urgent', 'Emergency']} value={form.urgency} onChange={(v) => set('urgency', v)} /></Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Offered amount / tip (optional)"><Input inputMode="numeric" placeholder="₹" value={form.amount} onChange={(e) => set('amount', e.target.value)} /></Field>
            <Field label="Required by"><Input placeholder="e.g. Within 30 min" value={form.by} onChange={(e) => set('by', e.target.value)} /></Field>
          </div>
          <Field label="Pickup or delivery"><ChipSelect options={['Pickup', 'Delivery']} value={form.delivery} onChange={(v) => set('delivery', v)} /></Field>
          <Field label="Photo (optional)"><ImageUpload max={1} value={form.imgs} onChange={(v) => set('imgs', v)} /></Field>
          <div className="flex items-start gap-2 rounded-xl bg-canvas p-3 text-xs text-ink-soft">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" /> Medicines and prescription drugs are not supported. For medical emergencies, call 112 / 108.
          </div>
        </div>
      </Modal>

      {/* Counter offer modal */}
      <Modal open={!!counter} onClose={() => setCounter(null)} title="Make a counter offer" size="sm"
        footer={<><Button variant="outline" onClick={() => setCounter(null)}>Cancel</Button><Button onClick={() => { toast('Counter offer sent', { type: 'success' }); setCounter(null) }}>Send offer</Button></>}>
        {counter && (
          <div className="grid gap-4">
            <div className="rounded-xl bg-canvas p-3"><p className="text-sm font-semibold text-ink">{counter.title}</p><p className="text-xs text-ink-soft">{counter.requester} • {counter.distance}</p></div>
            <Field label="Your offer amount"><Input inputMode="numeric" placeholder={`Current: ${inr(counter.tip)}`} /></Field>
            <Field label="Message"><Textarea rows={2} placeholder="I can help — can do this for…" /></Field>
          </div>
        )}
      </Modal>
    </div>
  )
}
