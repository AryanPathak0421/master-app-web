import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, CalendarDays, CheckCircle2, Lock, MapPin, MessageCircle,
  ShieldCheck, Users, UtensilsCrossed,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Modal from '../../components/ui/Modal'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import { Textarea, Field } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { parties } from '../../mock/data'
import { inr } from '../../lib/cn'

const guestNames = ['Ananya I.', 'Rohan D.', 'Kavya N.', 'Arjun P.', 'Sneha M.', 'Vikram R.']
const typeTone = { Paid: 'primary', Potluck: 'secondary', Free: 'success' }

export default function PartyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const [joinOpen, setJoinOpen] = useState(false)
  const [requested, setRequested] = useState(false)

  const party = parties.find((p) => p.id === id) || parties[0]
  const pct = Math.min(100, Math.round(((party.joined + (requested ? 1 : 0)) / party.seats) * 100))

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Badge tone={typeTone[party.type]}>
          {party.type}{party.type === 'Paid' ? ` • ${inr(party.fee)}` : ''}
        </Badge>
      </div>

      <div className="card overflow-hidden">
        <div className="relative h-60 bg-canvas sm:h-72">
          <img src={party.image} alt={party.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/75 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary-300">
              <CalendarDays className="h-3.5 w-3.5" /> {party.date} • {party.time}
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-white">{party.name}</h1>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {/* Host Card */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/60 p-3.5">
            <div className="flex items-center gap-3">
              <Avatar name={party.host} size="md" />
              <div>
                <p className="flex items-center gap-1 text-sm font-bold text-ink">
                  Hosted by {party.host} {party.verified && <VerifiedBadge />}
                </p>
                <p className="text-xs text-ink-soft">Verified neighbourhood host</p>
              </div>
            </div>
            <Button size="sm" variant="outline" as={Link} to="/app/chat">
              <MessageCircle className="h-4 w-4" /> Message Host
            </Button>
          </div>

          {/* Location Privacy Box */}
          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-xs text-primary">
            <Lock className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-bold">Approximate area: {party.area}</p>
              <p className="mt-0.5 text-primary/80">Exact flat number and gate instructions are shared only after the host approves your request.</p>
            </div>
          </div>

          {/* Capacity & Who's Going */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1.5 font-bold text-ink">
                <Users className="h-4 w-4 text-primary" /> Guests ({party.joined + (requested ? 1 : 0)}/{party.seats})
              </span>
              <span className="tabular font-bold text-primary">{pct}% full</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: `${pct}%` }} />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <div className="flex -space-x-2">
                {guestNames.map((n) => <Avatar key={n} name={n} size="sm" ring />)}
              </div>
              <span className="text-xs font-medium text-ink-soft">+{party.joined - guestNames.length} neighbours attending</span>
            </div>
          </div>

          {/* House Rules & Details */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-line p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-soft">
                <UtensilsCrossed className="h-3.5 w-3.5 text-secondary-600" /> Food &amp; Vibe
              </p>
              <p className="mt-1 text-sm text-ink">
                {party.type === 'Potluck' ? 'Bring one homemade dish or dessert to share.' : 'Light snacks, music, and warm conversations.'}
              </p>
            </div>
            <div className="rounded-xl border border-line p-3.5">
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ink-soft">
                <ShieldCheck className="h-3.5 w-3.5 text-success" /> House Guidelines
              </p>
              <p className="mt-1 text-sm text-ink">Verified neighbours only. Respect quiet hours after 10:30 PM.</p>
            </div>
          </div>

          <div className="mt-6">
            {requested ? (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-success/30 bg-success/10 py-3 text-sm font-bold text-success">
                <CheckCircle2 className="h-5 w-5" /> Join request sent — awaiting host approval
              </div>
            ) : (
              <Button full size="lg" variant="secondary" onClick={() => setJoinOpen(true)}>
                {party.type === 'Paid' ? `Pay ${inr(party.fee)} & Request to Join` : 'Request to Join Party'}
              </Button>
            )}
          </div>
        </div>
      </div>

      <Modal open={joinOpen} onClose={() => setJoinOpen(false)} title="Confirm join request" subtitle={party.name} size="sm"
        footer={<><Button variant="outline" onClick={() => setJoinOpen(false)}>Cancel</Button><Button variant="secondary" onClick={() => { setRequested(true); setJoinOpen(false); toast('Join request sent to host!', { type: 'success' }) }}>Send Request</Button></>}>
        <div className="grid gap-3">
          <div className="rounded-xl bg-canvas p-3 text-sm">
            <p className="font-bold text-ink">{party.date} • {party.time}</p>
            <p className="flex items-center gap-1 text-xs text-ink-soft"><MapPin className="h-3.5 w-3.5" /> {party.area}</p>
          </div>
          <Field label="Note to host (optional)">
            <Textarea rows={2} placeholder="Hi! Looking forward to joining…" />
          </Field>
        </div>
      </Modal>
    </div>
  )
}
