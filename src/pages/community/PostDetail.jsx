import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft, Bookmark, CalendarDays, Check, Heart, MapPin, MessageCircle, Pin, Send, Share2,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Avatar from '../../components/ui/Avatar'
import { Badge, VerifiedBadge } from '../../components/ui/Badge'
import { useApp } from '../../context/AppContext'
import { useToast } from '../../components/ui/Toast'
import { communityPosts } from '../../mock/data'
import { cn, timeAgo } from '../../lib/cn'

const seedReplies = [
  { id: 'c1', author: 'Riya Kapoor', verified: true, text: 'Count me in! I can bring extra gloves and water bottles.', time: 45 },
  { id: 'c2', author: 'Arjun Patel', verified: true, text: 'Shared this in our Lane 5 WhatsApp group too.', time: 20 },
]

export default function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const { user } = useApp()

  const post = communityPosts.find((p) => p.id === id) || communityPosts[0]
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(post.saved)
  const [vote, setVote] = useState(null)
  const [replies, setReplies] = useState(seedReplies)
  const [replyText, setReplyText] = useState('')

  const addReply = () => {
    if (!replyText.trim()) return
    setReplies((prev) => [
      ...prev,
      { id: String(Date.now()), author: user.name, verified: user.verified, text: replyText.trim(), time: 0 },
    ])
    setReplyText('')
    toast('Reply posted to discussion', { type: 'success' })
  }

  return (
    <div className="mx-auto grid min-w-0 max-w-3xl grid-cols-1 gap-5">
      <div className="flex items-center justify-between gap-2">
        <Button variant="outline" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back to Feed
        </Button>
        <Badge tone="neutral">{post.category}</Badge>
      </div>

      <article className="card p-5 sm:p-6">
        <header className="flex items-center gap-3">
          <Avatar name={post.author} size="md" />
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-sm font-bold text-ink">
              {post.author} {post.verified && <VerifiedBadge />}
            </p>
            <p className="flex items-center gap-1.5 text-xs text-ink-soft">
              {post.distance !== '—' && <><MapPin className="h-3 w-3 text-primary" /> {post.distance} •</>} {timeAgo(post.time)}
            </p>
          </div>
          {post.pinned && <Badge tone="primary"><Pin className="h-3 w-3" /> Pinned</Badge>}
        </header>

        <p className="mt-4 text-base leading-relaxed text-ink">{post.content}</p>

        {post.image && typeof post.image === 'string' && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-line">
            <img src={post.image} alt={post.author} className="max-h-96 w-full object-cover" />
          </div>
        )}

        {post.event && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-canvas p-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary-600">
                <CalendarDays className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{post.event.date}</p>
                <p className="text-xs text-ink-soft">{post.event.going} neighbours going</p>
              </div>
            </div>
            <Button size="sm" onClick={() => toast('RSVP confirmed!', { type: 'success' })}>RSVP Now</Button>
          </div>
        )}

        {post.poll && (
          <div className="mt-4 grid gap-2">
            {post.poll.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setVote(opt.label)}
                className={cn(
                  'relative overflow-hidden rounded-xl border p-3 text-left text-sm transition',
                  vote === opt.label ? 'border-primary bg-primary/5' : 'border-line hover:border-primary/40',
                )}
              >
                {vote && <span className="absolute inset-y-0 left-0 bg-primary/10" style={{ width: `${opt.pct}%` }} />}
                <span className="relative flex items-center justify-between font-semibold text-ink">
                  <span className="flex items-center gap-1.5">{vote === opt.label && <Check className="h-4 w-4 text-primary" />}{opt.label}</span>
                  {vote && <span className="tabular text-xs font-bold text-primary">{opt.pct}%</span>}
                </span>
              </button>
            ))}
          </div>
        )}

        <footer className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-ink-soft">
          <button
            type="button"
            onClick={() => setLiked((l) => !l)}
            className={cn('flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold hover:bg-canvas', liked && 'bg-danger/5 text-danger')}
          >
            <Heart className={cn('h-4 w-4', liked && 'fill-danger')} /> {post.likes + (liked ? 1 : 0)}
          </button>
          <span className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold">
            <MessageCircle className="h-4 w-4" /> {replies.length} replies
          </span>
          <button
            type="button"
            onClick={() => toast('Link copied to share', { type: 'info' })}
            className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold hover:bg-canvas"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            className={cn('ml-auto rounded-xl p-2 hover:bg-canvas', saved && 'bg-primary/5 text-primary')}
            aria-label="Bookmark"
          >
            <Bookmark className={cn('h-4 w-4', saved && 'fill-primary')} />
          </button>
        </footer>
      </article>

      {/* Replies Thread */}
      <section className="card p-5">
        <h3 className="mb-4 text-sm font-bold text-ink">Neighbour Replies ({replies.length})</h3>
        <div className="grid gap-3">
          {replies.map((r) => (
            <div key={r.id} className="flex items-start gap-3 rounded-xl bg-canvas/80 p-3.5">
              <Avatar name={r.author} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1 text-xs font-bold text-ink">
                    {r.author} {r.verified && <VerifiedBadge className="h-3.5 w-3.5" />}
                  </p>
                  <span className="text-[11px] text-ink-soft">{timeAgo(r.time)}</span>
                </div>
                <p className="mt-1 text-sm text-ink">{r.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2 border-t border-line pt-4">
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addReply()}
            placeholder="Write a helpful reply to your neighbours…"
            className="input flex-1"
          />
          <Button onClick={addReply}><Send className="h-4 w-4" /> Reply</Button>
        </div>
      </section>
    </div>
  )
}
