import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, CheckCircle2, ChevronRight, Clock, KeyRound, MapPin, Plus, ShoppingCart, Trash2,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Badge, Rating } from '../../components/ui/Badge'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { marketRuns, marketRunStatus } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

export default function MarketRunDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()

  const run = marketRuns.find((r) => r.id === id) || marketRuns[0]
  const [items, setItems] = useState([
    { name: 'Fresh Tomatoes', qty: '1 kg', brand: 'Farm fresh' },
    { name: 'Coriander & Chillies', qty: '1 bunch', brand: 'Any' },
  ])
  const [submitted, setSubmitted] = useState(false)

  const addItem = () => setItems((it) => [...it, { name: '', qty: '', brand: '' }])
  const rmItem = (i) => setItems((it) => it.filter((_, idx) => idx !== i))
  const setItem = (i, k, v) => setItems((it) => it.map((x, idx) => (idx === i ? { ...x, [k]: v } : x)))

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Badge tone={run.slots - run.used > 0 ? 'success' : 'danger'}>
          {run.slots - run.used} slots left
        </Badge>
      </div>

      {/* Trip Summary Card */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-success to-[#0f7d50] p-5 text-white">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar name={run.person} size="lg" className="ring-2 ring-white/30" />
              <div>
                <h1 className="text-xl font-extrabold text-white">{run.runner}</h1>
                <p className="text-xs text-white/80">Runner: {run.person}</p>
                <div className="mt-1"><Rating value={run.rating} className="text-white" /></div>
              </div>
            </div>
            <img src="/media/courier-route.gif" alt="" className="hidden h-14 w-20 rounded-xl bg-white/15 p-1 sm:block" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-4 text-sm sm:grid-cols-4 sm:p-5">
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center gap-1 text-xs text-ink-soft"><MapPin className="h-3.5 w-3.5 text-success" /> Market</p>
            <p className="mt-0.5 font-bold text-ink">{run.destination}</p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center gap-1 text-xs text-ink-soft"><Clock className="h-3.5 w-3.5 text-primary" /> Leaving</p>
            <p className="mt-0.5 font-bold text-ink">{run.leaving}</p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="text-xs text-ink-soft">Back by</p>
            <p className="mt-0.5 font-bold text-ink">{run.back}</p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="text-xs text-ink-soft">Service fee</p>
            <p className="tabular mt-0.5 font-extrabold text-success">{inr(run.fee)}</p>
          </div>
        </div>
      </div>

      {/* Interactive Shopping List Builder */}
      <div className="card p-5">
        <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-ink">
          <ShoppingCart className="h-5 w-5 text-success" /> Your Shopping List
        </h2>

        {submitted ? (
          <div className="rounded-2xl border border-success/30 bg-success/[0.06] p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
            <h3 className="mt-2 text-base font-bold text-ink">List sent to {run.person}</h3>
            <p className="mt-1 text-xs text-ink-soft">You'll receive a bill photo once shopping is done. Handover OTP: 5218</p>
            <Button size="sm" variant="outline" className="mt-4" onClick={() => setSubmitted(false)}>Edit list</Button>
          </div>
        ) : (
          <div className="grid gap-3">
            {items.map((it, i) => (
              <div key={i} className="flex items-end gap-2">
                <div className="flex-1"><Field label={i === 0 ? 'Item' : ''}><Input placeholder="Tomatoes" value={it.name} onChange={(e) => setItem(i, 'name', e.target.value)} /></Field></div>
                <div className="w-20"><Field label={i === 0 ? 'Qty' : ''}><Input placeholder="1 kg" value={it.qty} onChange={(e) => setItem(i, 'qty', e.target.value)} /></Field></div>
                <div className="hidden w-28 sm:block"><Field label={i === 0 ? 'Brand' : ''}><Input placeholder="Any" value={it.brand} onChange={(e) => setItem(i, 'brand', e.target.value)} /></Field></div>
                {items.length > 1 && (
                  <button onClick={() => rmItem(i)} className="mb-2 rounded-lg p-2 text-danger hover:bg-danger/10" aria-label="Remove item">
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <div>
              <Button variant="soft" size="sm" onClick={addItem}><Plus className="h-4 w-4" /> Add item</Button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-4">
              <Field label="Max budget (₹)"><Input inputMode="numeric" defaultValue="500" /></Field>
              <Field label="Runner tip (₹)"><Input inputMode="numeric" defaultValue={String(run.fee)} /></Field>
            </div>
            <Field label="Handover notes"><Textarea rows={2} placeholder="Flat 302, call on gate arrival…" /></Field>
            <Button full size="lg" onClick={() => { setSubmitted(true); toast('Shopping list sent to runner!', { type: 'success' }) }}>
              Send Shopping List to {run.person}
            </Button>
          </div>
        )}
      </div>

      {/* Live Order Flow */}
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Trip Tracking Flow</h3>
          <span className="flex items-center gap-1 text-xs font-semibold text-primary"><KeyRound className="h-3.5 w-3.5" /> Bill + OTP verified</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {marketRunStatus.map((s, i) => (
            <div key={s} className="flex items-center gap-1.5">
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', i <= (submitted ? 1 : 0) ? 'bg-primary text-white' : 'bg-canvas text-ink-soft')}>
                {s}
              </span>
              {i < marketRunStatus.length - 1 && <ChevronRight className="h-3 w-3 text-ink-soft/40" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
