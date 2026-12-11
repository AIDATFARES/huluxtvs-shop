import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { activeDurations, formatMoney, getPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV | Best IPTV Service 2027 with Free Trial & 4K';
const description =
  'HuluxTV: watch 50,000+ live channels and 200,000+ VOD in 4K on the #1 IPTV subscription for USA, Canada & Europe. From $5.83/mo, try it free first.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const monthly = activeDurations()
    .map((d) => ({ d, p: getPrice(1, d.id).price }))
    .filter((x) => x.p != null)
    .map((x) => x.p / x.d.months);
  const lowestMonthly = monthly.length ? formatMoney(Math.min(...monthly)) : null;
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: centred copy on the plain page background, no image */}
      <section className="hx-hero" aria-labelledby="hero-title">
        <div className="container hx-hero__inner hero-enter">
          <p className="hx-hero__pill">
            <b>4K</b> {lowestMonthly ? `Plans from ${lowestMonthly} a month` : 'Live TV, sport and films'}
          </p>
          <h1 id="hero-title">
            <span>HuluxTV:</span> the best IPTV subscription for live sport, news and films in 4K
          </h1>
          <p className="lead">
            HuluxTV is an IPTV service for homes in the USA, Canada and Europe. It brings <Link href="/channels/">50,000+ live channels</Link> and 200,000+ VOD films and series to the <Link href="/devices/">TV, stick, phone or computer you already use</Link>, with an <Link href="/installation/">install guide</Link> for every device.
          </p>
          <div className="btn-row">
            <Link href="/pricing/" className="btn btn--primary btn--lg">
              View the plans <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Try it free
              </WhatsAppButton>
            )}
          </div>
          <ul className="hx-hero__points">
            <li><Icon name="spark" /> 4K and Full HD</li>
            <li><Icon name="screens" /> 1, 2 or 3 screens</li>
            <li><Icon name="chat" /> 24/7 WhatsApp help</li>
          </ul>
        </div>
      </section>

      {/* Facts strip (the only block between the hero and the plans) */}
      <section className="specs" aria-label="HuluxTV at a glance">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Plans: three separate cards */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="HuluxTV plans: 3, 6 or 12 months" id="plans-title">
            Each plan gives you the complete [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the programme guide and [help at any hour](/support/). The longer you commit, the less you pay per month.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From order to first channel in three steps" id="how-title">
            No engineer, no dish, no box to rent. A [supported device](/devices/) and your home internet are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Player screenshot strip */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player captures" title="What HuluxTV looks like in a player app" id="gallery-title">
            Unedited captures from a player app: film shelves, league packages for football, basketball, baseball and the NFL, local network stations and a kids’ special. All of it comes with one [HuluxTV plan](/pricing/), and the [channels page](/channels/) shows how it is grouped.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see these channels on your own TV?</p>
              <p>Browse the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link> or ask if a channel you follow is on the list.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Open the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Posters */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Films & series on demand" title="200,000+ VOD titles for when live TV is quiet" id="vod-title">
            Fresh releases, long-running series and family films have shelves of their own, each title with a poster and a short synopsis. Pause, resume or binge a whole [season](/features/).
          </SectionHead>
          <PosterStrip />
        </div>
      </section>

      {/* Content sections */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, news, films and kids’ TV in tidy groups" id="cats-title">
            Each type of programme has its own place, so tonight’s game or the next episode is a couple of clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Questions before you subscribe" id="faq-title">
              Short answers to what people ask most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Something else on your mind?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Ask the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Plays on the screens you already own" id="devices-title">
            Use HuluxTV on a [Fire TV Stick](/installation/firestick/), a [Samsung](/installation/samsung-tv/) or [LG](/installation/lg-tv/) Smart TV, [Android TV](/installation/android-tv/), Apple TV, a MAG box, a phone, a tablet or a computer. Every one has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">See every device <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Install guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Build your own IPTV business with HuluxTV</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own retail prices. One credit equals one month of one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Request a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> for creating, renewing and tracking client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> ranging from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>A profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>WhatsApp back-up</strong> from the HuluxTV team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Two guides worth ten minutes" id="blog-title">
            Practical reading from the team on choosing a plan and curing buffering. Both live on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready when you are"
        text="Choose a plan now, or [request a free trial](/free-trial/) and check the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'See the HuluxTV plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
