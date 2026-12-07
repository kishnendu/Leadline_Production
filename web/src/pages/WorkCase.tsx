import { useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { Eyebrow, FinalCta, LightRig, WhatsAppIcon, useTitle } from '../components/Basics'
import { Gallery, VideoPlayer } from '../components/Showcase'
import { StageLink } from '../components/Transition'
import { recentWorks, upcoming, whatsappUrl, type RecentWork } from '../data'
import { useReveal } from '../lib/motion'

function RoleBadge({ role }: { role?: string }) {
  if (!role) return null
  return (
    <p className="role-badge">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" fill="currentColor" fillOpacity="0.25" />
      </svg>
      <span className="mono">LeadLine Production · {role}</span>
    </p>
  )
}

function Stats({ stats }: { stats?: RecentWork['stats'] }) {
  if (!stats?.length) return null
  return (
    <dl className="work-stats">
      {stats.map((stat) => (
        <div key={stat.label}>
          <dt className="mono">{stat.label}</dt>
          <dd className="display">{stat.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Cards for the other recent case studies, so older ones stay reachable. */
export function MoreWork({ exclude }: { exclude?: string }) {
  const others = recentWorks.filter((work, i) => (exclude ? work.slug !== exclude : i > 0))
  if (!others.length) return null
  return (
    <section className="section more-work">
      <div className="wrap">
        <div data-reveal>
          <Eyebrow>More recent work</Eyebrow>
          <h2 className="display sub-title">Earlier this season.</h2>
        </div>
        <div className="more-work-grid">
          {others.map((work) => (
            <StageLink to={`/work/${work.slug}`} className="more-work-card" key={work.slug} data-reveal>
              <img src={work.cover} alt={work.coverAlt} loading="lazy" decoding="async" />
              <span className="more-work-cap">
                <span className="mono">{work.kicker.replace('Recent work · ', '')}</span>
                <strong className="display">{work.title}</strong>
                <span className="mono more-work-link">See the full story →</span>
              </span>
            </StageLink>
          ))}
        </div>
      </div>
    </section>
  )
}

/** The latest event's highlight, reused on the home page and the Our Work page. */
export function RecentHighlight({ work, compact = false }: { work: RecentWork; compact?: boolean }) {
  return (
    <section className={`recent ${compact ? 'recent--compact' : ''}`}>
      <LightRig count={5} style={{ '--gel-a': '#ffc24a', '--gel-b': '#2f8fff' } as React.CSSProperties} />
      <div className="wrap recent-grid">
        <div className="recent-copy" data-reveal>
          <p className="eyebrow mono recent-flag"><span className="recent-dot" />Just wrapped</p>
          <h2 className="display section-title recent-title">{work.title}</h2>
          <RoleBadge role={work.role} />
          <p className="lede">{compact ? work.summary : work.highlight.text}</p>
          <Stats stats={work.stats} />
          <ul className="recent-tags">
            {work.tags.map((tag) => <li className="mono" key={tag}>{tag}</li>)}
          </ul>
          <div className="btn-row">
            <StageLink to={`/work/${work.slug}`} className="btn btn-primary">See the full story</StageLink>
            <a className="btn btn-ghost" href={whatsappUrl(work.whatsappText)} target="_blank" rel="noreferrer"><WhatsAppIcon /> Plan one like it</a>
          </div>
        </div>
        <div className="recent-stage" data-reveal>
          <VideoPlayer clip={work.highlight} />
          <p className="mono recent-caption">Highlight · {work.highlight.title}</p>
        </div>
      </div>
    </section>
  )
}

/** Posters for events that are booked but haven't happened yet. */
export function UpcomingEvents() {
  if (!upcoming.length) return null
  return (
    <section className="section upcoming">
      <div className="wrap">
        {upcoming.map((event) => (
          <div className="upcoming-grid" key={event.title}>
            <div className="upcoming-copy" data-reveal>
              <p className="eyebrow mono recent-flag"><span className="upcoming-dot" />{event.kicker}</p>
              <h2 className="display sub-title">{event.title}</h2>
              <p className="lede">{event.text}</p>
              <a className="btn btn-primary" href={whatsappUrl(event.whatsappText)} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Book your date
              </a>
            </div>
            <div className="upcoming-posters">
              {event.posters.map((poster, i) => (
                <figure className="upcoming-poster" key={poster.src} style={{ '--tilt': `${i % 2 ? 3 : -3}deg` } as React.CSSProperties} data-reveal>
                  <img src={poster.src} alt={poster.alt} loading="lazy" decoding="async" />
                  <span className="upcoming-tag mono">Coming soon</span>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function WorkCase() {
  const { slug } = useParams()
  const root = useRef<HTMLDivElement>(null)
  const work = recentWorks.find((item) => item.slug === slug)
  useTitle(work?.title ?? 'Our Work')
  useReveal(root)
  if (!work) return <Navigate to="/work" replace />

  return (
    <div ref={root} key={work.slug}>
      <header className="case-hero">
        <img className="case-hero-img" src={work.cover} alt="" />
        <div className="case-hero-shade" />
        <div className="wrap case-hero-inner">
          <StageLink to="/work" className="mono case-back">← All work</StageLink>
          <Eyebrow>{work.kicker}</Eyebrow>
          <h1 className="display page-title">{work.title}</h1>
          <RoleBadge role={work.role} />
          <p className="lede">{work.summary}</p>
          <Stats stats={work.stats} />
          <ul className="recent-tags">
            {work.tags.map((tag) => <li className="mono" key={tag}>{tag}</li>)}
          </ul>
        </div>
      </header>

      <section className="recent recent--case">
        <LightRig count={5} style={{ '--gel-a': '#ffc24a', '--gel-b': '#2f8fff' } as React.CSSProperties} />
        <div className="wrap recent-grid">
          <div className="recent-copy" data-reveal>
            <Eyebrow>Highlight</Eyebrow>
            <h2 className="display sub-title">{work.highlight.heading}</h2>
            <p className="lede">{work.highlight.text}</p>
          </div>
          <div className="recent-stage" data-reveal>
            <VideoPlayer clip={work.highlight} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col case-delivered">
          <div data-reveal>
            <Eyebrow>Run of show</Eyebrow>
            <h2 className="display sub-title">{work.role ? `What we delivered as ${work.role}.` : 'What we delivered.'}</h2>
            <ol className="delivered-list">
              {work.delivered.map((item, i) => (
                <li key={item}><span className="mono">Cue {String(i + 1).padStart(2, '0')}</span>{item}</li>
              ))}
            </ol>
          </div>
          <figure className="award-photo case-crew" data-reveal>
            <img src={work.sidePhoto.src} alt={work.sidePhoto.alt} loading="lazy" />
            <figcaption className="mono">{work.sidePhoto.caption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="split-head" data-reveal>
            <div>
              <Eyebrow>Moments</Eyebrow>
              <h2 className="display sub-title">From arrival to curtain call.</h2>
            </div>
            <p className="mono moments-hint">Tap any clip to play with sound</p>
          </div>
          <div className="moments" style={{ '--count': work.moments.length } as React.CSSProperties}>
            {work.moments.map((clip) => (
              <figure className="moment" key={clip.src} data-reveal>
                <VideoPlayer clip={clip} variant="card" />
                <figcaption>
                  <strong className="display">{clip.title}</strong>
                  <span>{clip.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div data-reveal>
            <Eyebrow>Gallery</Eyebrow>
            <h2 className="display sub-title">On the day.</h2>
          </div>
          <Gallery photos={work.photos} />
        </div>
      </section>

      <UpcomingEvents />
      <MoreWork exclude={work.slug} />

      <FinalCta title={work.cta.title} text={work.cta.text} />
    </div>
  )
}
