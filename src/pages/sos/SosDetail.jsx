import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Check, Clock, HandCoins, KeyRound, MapPin, MessageCircle,
  Radio, ShieldAlert, Users, ChevronRight,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import Modal from '../../components/ui/Modal'
import { Badge, StatusBadge, VerifiedBadge } from '../../components/ui/Badge'
import { Field, Input, Textarea } from '../../components/ui/Form'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { sosRequests, sosStatusFlow } from '../../mock/data'
import { cn, inr, timeAgo } from '../../lib/cn'

const urgencyTone = { Emergency: 'danger', Urgent: 'secondary', Normal: 'neutral' }

export default function SosDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { neighbourhood } = useApp()

  const req = sosRequests.find((r) => r.id === id) || sosRequests[0]
  const [accepted, setAccepted] = useState(false)
  const [offerOpen, setOfferOpen] = useState(false)
  const activeStep = accepted ? 1 : Math.max(0, sosStatusFlow.indexOf(req.status))

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <Badge tone={urgencyTone[req.urgency]} dot={req.urgency === 'Emergency'}>
          {req.urgency}
        </Badge>
      </div>

      {/* Main Request Card */}
      <div className="card overflow-hidden">
        <div className={cn('h-1.5', req.urgency === 'Emergency' ? 'bg-danger' : 'bg-secondary')} />
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar name={req.requester} size="md" />
              <div>
                <p className="flex items-center gap-1 font-bold text-ink">
                  {req.requester} <VerifiedBadge />
                </p>
                <p className="text-xs text-ink-soft">
                  {req.category} • {timeAgo(req.time)}
                </p>
              </div>
            </div>
            <div className="tabular flex items-center gap-1.5 rounded-xl border border-danger/20 bg-danger/5 px-3 py-1.5 text-xs font-extrabold text-danger">
              <Clock className="h-4 w-4" /> Expires in {req.expiresIn}
            </div>
          </div>

          <h1 className="mt-4 text-xl font-extrabold text-ink sm:text-2xl">{req.title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{req.description}</p>

          <div className="mt-4 flex flex-wrap gap-2.5 text-xs">
            <Badge tone="neutral"><MapPin className="h-3.5 w-3.5 text-primary" /> {req.distance} away ({neighbourhood.name})</Badge>
            <StatusBadge status={accepted ? 'Matched' : req.status} />
            <Badge tone="success"><Users className="h-3.5 w-3.5" /> {req.helpers + (accepted ? 1 : 0)} neighbours responding</Badge>
            {req.tip > 0 && <Badge tone="success"><HandCoins className="h-3.5 w-3.5" /> {inr(req.tip)} offered tip</Badge>}
          </div>

          {/* Approximate Area Radar Preview */}
          <div className="map-grid relative mt-5 flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-line">
            <img src="/media/radar-live.gif" alt="" className="h-24 w-24" />
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-xl bg-surface/95 px-3 py-1.5 text-xs font-bold text-ink shadow-sm backdrop-blur-sm">
              <Radio className="h-3.5 w-3.5 text-success" /> Approximate zone only — exact spot shared on accept
            </span>
          </div>

          {/* Action Bar */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              variant={req.urgency === 'Emergency' ? 'danger' : 'primary'}
              className="flex-1"
              onClick={() => {
                setAccepted(true)
                toast('You accepted this request — handover OTP unlocked', { type: 'success' })
              }}
            >
              <Check className="h-4 w-4" /> {accepted ? 'Accepted' : 'Accept & Help'}
            </Button>
            <Button variant="outline" onClick={() => setOfferOpen(true)}>
              <HandCoins className="h-4 w-4" /> Counter Offer
            </Button>
            <Button variant="soft" as={Link} to="/app/chat">
              <MessageCircle className="h-4 w-4" /> Chat
            </Button>
          </div>
        </div>
      </div>

      {/* Handover OTP & Live Timeline */}
      <div className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <KeyRound className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">OTP-Verified Handover</p>
              <p className="text-xs text-ink-soft">Confirm completion with requester's 4-digit OTP at handover</p>
            </div>
          </div>
          {accepted && (
            <span className="tabular rounded-xl border border-primary/30 bg-surface px-3.5 py-1.5 text-sm font-extrabold tracking-widest text-primary">
              PIN 7412
            </span>
          )}
        </div>

        <h3 className="mt-5 mb-3 text-sm font-bold text-ink">Request Progress</h3>
        <div className="flex flex-wrap items-center gap-2">
          {sosStatusFlow.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-semibold',
                  i <= activeStep ? 'bg-primary text-white' : 'bg-canvas text-ink-soft',
                )}
              >
                {i + 1}. {s}
              </span>
              {i < sosStatusFlow.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-ink-soft/40" />}
            </div>
          ))}
        </div>

        <p className="mt-4 flex items-start gap-2 rounded-xl bg-canvas p-3 text-xs text-ink-soft">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
          Medicines and prescription drugs are not supported on SOS. Always stay safe and meet in well-lit community areas.
        </p>
      </div>

      <Modal open={offerOpen} onClose={() => setOfferOpen(false)} title="Make a counter offer" size="sm"
        footer={<><Button variant="outline" onClick={() => setOfferOpen(false)}>Cancel</Button><Button onClick={() => { toast('Counter offer sent', { type: 'success' }); setOfferOpen(false) }}>Send offer</Button></>}>
        <div className="grid gap-4">
          <Field label="Your offer amount (₹)"><Input inputMode="numeric" placeholder={`Current tip: ${inr(req.tip)}`} /></Field>
          <Field label="Note"><Textarea rows={2} placeholder="I'm nearby and can bring this in 10 mins…" /></Field>
        </div>
      </Modal>
    </div>
  )
}
