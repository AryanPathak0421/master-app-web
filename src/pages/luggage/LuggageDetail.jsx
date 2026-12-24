import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  AlertTriangle, ArrowLeft, CalendarDays, CheckCircle2, ChevronRight, KeyRound,
  MessageCircle, Package, Plane, ShieldCheck, Train, Weight,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Badge, Rating, VerifiedBadge } from '../../components/ui/Badge'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useToast } from '../../components/ui/Toast'
import { luggageTrips, luggageStatus } from '../../mock/data'
import { cn, inr } from '../../lib/cn'

export default function LuggageDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()

  const trip = luggageTrips.find((t) => t.id === id) || luggageTrips[0]
  const [weight, setWeight] = useState(2)
  const [booked, setBooked] = useState(false)

  const estTotal = Math.max(1, weight) * trip.price

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Badge tone={trip.kyc ? 'success' : 'warning'}>
          {trip.kyc ? 'KYC Verified Traveller' : 'Standard Verification'}
        </Badge>
      </div>

      {/* Route Hero */}
      <div className="card overflow-hidden">
        <div className="bg-gradient-to-br from-primary to-primary-800 p-5 text-white sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Avatar name={trip.traveller} size="lg" className="ring-2 ring-white/30" />
              <div>
                <p className="flex items-center gap-1.5 text-lg font-extrabold">
                  {trip.traveller} {trip.kyc && <VerifiedBadge className="text-white fill-white/20" />}
                </p>
                <div className="mt-0.5 flex items-center gap-2 text-xs text-white/80">
                  <Rating value={trip.rating} className="text-white" />
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    {trip.mode === 'Flight' ? <Plane className="h-3.5 w-3.5" /> : <Train className="h-3.5 w-3.5" />}
                    {trip.mode}
                  </span>
                </div>
              </div>
            </div>
            <img src="/media/courier-route.gif" alt="" className="hidden h-14 w-20 rounded-xl bg-white/15 p-1 sm:block" />
          </div>

          <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
            <div><p className="text-[10px] uppercase text-white/70">Origin</p><p className="font-extrabold">{trip.from}</p></div>
            <div className="flex-1 border-t-2 border-dashed border-white/40" />
            <ChevronRight className="h-5 w-5 text-secondary-300" />
            <div className="flex-1 border-t-2 border-dashed border-white/40" />
            <div className="text-right"><p className="text-[10px] uppercase text-white/70">Destination</p><p className="font-extrabold">{trip.to}</p></div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 p-4 text-center text-sm sm:p-5">
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center justify-center gap-1 text-xs text-ink-soft"><CalendarDays className="h-3.5 w-3.5 text-primary" /> Date</p>
            <p className="mt-0.5 font-bold text-ink">{trip.date}</p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="flex items-center justify-center gap-1 text-xs text-ink-soft"><Weight className="h-3.5 w-3.5 text-primary" /> Capacity</p>
            <p className="mt-0.5 font-bold text-ink">Up to {trip.capacity}</p>
          </div>
          <div className="rounded-xl bg-canvas p-3">
            <p className="text-xs text-ink-soft">Rate</p>
            <p className="tabular mt-0.5 font-extrabold text-primary">{inr(trip.price)}/kg</p>
          </div>
        </div>
      </div>

      {/* Booking & Calculator */}
      <div className="card p-5">
        <h2 className="mb-4 flex items-center gap-2 text-base font-bold text-ink">
          <Package className="h-5 w-5 text-primary" /> Book Luggage Space
        </h2>

        {booked ? (
          <div className="rounded-2xl border border-success/30 bg-success/[0.06] p-5 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-success" />
            <h3 className="mt-2 text-base font-bold text-ink">Booking Request Sent</h3>
            <p className="mt-1 text-xs text-ink-soft">
              Payment ({inr(estTotal)}) stays in escrow until delivery OTP verification.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <Button size="sm" as={Link} to="/app/chat"><MessageCircle className="h-4 w-4" /> Chat with {trip.traveller}</Button>
              <Button size="sm" variant="outline" onClick={() => setBooked(false)}>Modify</Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Parcel description" required>
                <Input placeholder="e.g. Sealed documents, clothes" />
              </Field>
              <Field label="Weight (kg)">
                <Input
                  inputMode="numeric"
                  type="number"
                  min={1}
                  max={10}
                  value={weight}
                  onChange={(e) => setWeight(Math.max(1, Number(e.target.value) || 1))}
                />
              </Field>
            </div>
            <Field label="Receiver name & phone">
              <Input placeholder="Receiver details at destination city" />
            </Field>
            <Field label="Handover notes">
              <Textarea rows={2} placeholder="Sealed parcel ready at Koregaon Park…" />
            </Field>
            <div className="flex items-center justify-between rounded-xl bg-canvas p-3.5 text-sm">
              <span className="font-semibold text-ink-soft">Estimated escrow total ({weight} kg)</span>
              <span className="tabular text-lg font-extrabold text-ink">{inr(estTotal)}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" as={Link} to="/app/chat">
                <MessageCircle className="h-4 w-4" /> Negotiate
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setBooked(true)
                  toast('Booking request sent to traveller!', { type: 'success' })
                }}
              >
                Request Booking • {inr(estTotal)}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Escrow & Prohibited Rules */}
      <div className="card p-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-bold text-ink">Delivery Journey</h3>
          <span className="flex items-center gap-1 text-xs font-semibold text-success"><KeyRound className="h-3.5 w-3.5" /> OTP Escrow</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {luggageStatus.map((s, i) => (
            <div key={s} className="flex items-center gap-1.5">
              <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', i <= (booked ? 1 : 0) ? 'bg-primary text-white' : 'bg-canvas text-ink-soft')}>
                {s}
              </span>
              {i < luggageStatus.length - 1 && <ChevronRight className="h-3 w-3 text-ink-soft/40" />}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-danger/[0.05] p-3 text-xs text-danger">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span><b className="font-bold">Prohibited:</b> No medicines, cash, alcohol, weapons, or fragile valuables. Packages are sealed and photographed before handover.</span>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-xs text-ink-soft">
          <ShieldCheck className="h-4 w-4 text-success" /> Funds release only after the receiver confirms delivery with their OTP.
        </p>
      </div>
    </div>
  )
}
