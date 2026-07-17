import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Mail } from 'lucide-react'
import { CONTACT } from '../../data/content'
import { childVariants, staggerVariants } from '../../lib/motion'

const LINKS = [
  { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { label: 'GitHub', value: 'legionn6462', href: CONTACT.github },
  { label: 'LinkedIn', value: 'akash-cherala', href: CONTACT.linkedin },
]

/*
  No focus:outline-none here. It previously suppressed the site-wide
  :focus-visible ring on the only inputs on the site, leaving a border tint as
  the sole focus cue. The accent border is the resting-state affordance; the
  ring is the focus indicator, same as every other control.
*/
const fieldClass =
  'transition-ui min-h-11 w-full border border-line bg-surface/40 px-3 py-2.5 text-sm text-ink placeholder:text-muted hover:border-muted/60 focus:border-accent'

/**
 * Contact. The form has no backend — it composes a mailto: and hands off to the
 * visitor's mail client, so the confirmation says exactly that rather than
 * implying the message was sent from here.
 */
export default function Contact({ reduced }: { reduced: boolean }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  /** The composed mailto: for this draft. Non-null means the form was submitted. */
  const [draftHref, setDraftHref] = useState<string | null>(null)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${name.trim() || 'a visitor'}`
    const body = `${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`
    const href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`

    // Show the confirmation before handing off. If the browser has no mail
    // handler, or blocks the navigation, the visitor still gets the draft and
    // a link to retry rather than a form that silently did nothing.
    setDraftHref(href)
    try {
      window.location.href = href
    } catch {
      /* No handler: the confirmation's retry link is the fallback. */
    }
  }

  function reset() {
    setName('')
    setEmail('')
    setMessage('')
    setDraftHref(null)
  }

  const sent = draftHref !== null

  return (
    <motion.div
      variants={staggerVariants(reduced)}
      className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24"
    >
      <motion.p variants={childVariants(reduced)} className="label text-muted">
        Contact
      </motion.p>

      {/* h1, not h2: one view is mounted at a time, so each view is its own page. */}
      <motion.h1
        variants={childVariants(reduced)}
        className="display mt-4 max-w-3xl text-[clamp(1.75rem,5vw,3rem)] font-semibold text-ink"
      >
        Have something worth building? Let&apos;s talk.
      </motion.h1>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <motion.ul variants={staggerVariants(reduced)} className="space-y-px">
            {LINKS.map((link) => (
              <motion.li key={link.label} variants={childVariants(reduced)}>
                <a
                  href={link.href}
                  {...(link.label !== 'Email' && {
                    target: '_blank',
                    rel: 'noreferrer noopener',
                  })}
                  className="transition-ui group flex min-h-16 items-center justify-between gap-4 border-b border-line py-4 hover:border-accent/60"
                >
                  <span className="min-w-0">
                    <span className="label block text-muted">{link.label}</span>
                    <span className="transition-ui mt-1.5 block truncate text-sm text-ink group-hover:text-accent">
                      {link.value}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-ui shrink-0 text-muted group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div variants={childVariants(reduced)}>
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.12 : 0.3 }}
                className="border border-accent/40 bg-accent-soft p-7"
              >
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 place-items-center border border-accent/40 text-accent"
                >
                  <Check size={17} strokeWidth={2} />
                </span>
                <h2 className="mt-5 text-lg font-semibold tracking-tight text-ink">
                  Your mail client is open
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  The message is drafted and ready — send it from there and it
                  lands with me. Nothing was sent from this page.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {/* Reopens this draft, not a blank message. */}
                  <a
                    href={draftHref ?? `mailto:${CONTACT.email}`}
                    className="transition-ui flex min-h-11 items-center gap-2 border border-line bg-bg px-4 text-sm font-medium text-ink hover:border-accent hover:text-accent"
                  >
                    <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                    Open again
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="transition-ui flex min-h-11 items-center px-1 text-sm font-medium text-muted hover:text-ink"
                  >
                    Write another
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: reduced ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0.12 : 0.3 }}
                className="space-y-5"
                noValidate={false}
              >
                <div>
                  <label
                    htmlFor="name"
                    className="label mb-2 block text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="label mb-2 block text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={fieldClass}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="label mb-2 block text-muted"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${fieldClass} resize-y`}
                    placeholder="What are you working on?"
                  />
                </div>

                <button
                  type="submit"
                  className="transition-ui hover-darken flex min-h-11 w-full items-center justify-center gap-2 bg-accent-surface px-5 text-sm font-medium text-white sm:w-auto"
                >
                  <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
                  Compose in mail client
                </button>

                <p className="label text-muted">
                  Opens your mail app with the message drafted
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  )
}
