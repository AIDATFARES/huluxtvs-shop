import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV Channels: Live Sport, News & 200,000+ VOD';
const description =
  'HuluxTV channels: the best IPTV subscription brings 50,000+ channels and 200,000+ VOD films & series in 4K, with sport, news, kids and world TV in tidy groups.';
const path = '/channels/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Channels', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Channels & VOD"
        title="The HuluxTV line-up: 50,000+ channels and 200,000+ VOD"
        lead="The line-up is sorted by type and country, which keeps live sport, news, kids’ TV and world packages easy to reach. Every [plan](/pricing/) includes all of it, in 4K or Full HD, with the programme guide."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Player screenshots" title="The line-up as a player app shows it" id="gallery-title">
            Each capture comes from a player app signed in to the service: league packages with a game on screen, network stations, a news group, film shelves and a kids’ special. Scroll the strip and open any image at full size.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Fancy this on your own screen?</p>
              <p>Pick a <Link href="/pricing/">plan</Link>, or check your <Link href="/devices/">device</Link> first.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="How it is organised" title="Five areas behind a single login" id="groups-title">
            Channel names and packages shift over time, so instead of a list that ages badly, here is how the line-up is laid out. Looking for one channel in particular? [Ask us](/contact/) or find it during a [free trial](/free-trial/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame media-frame--tilt">
              <Image src="/images/sections/hx-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Picture & guide" title="What reaches your screen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K and Full HD.</strong> Plenty of channels and titles play in 4K, the others in Full HD. Your line and device set the limit, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> explains.</span></li>
              <li><Icon name="check" /> <span><strong>A guide that fills in.</strong> Now and next for each channel, in apps that support the EPG. Blank guide? Try this <Link href="/support/troubleshooting/#blank-guide">quick fix</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99.9% server uptime.</strong> The servers are built for busy evenings and big events. If a channel misbehaves, the <Link href="/support/troubleshooting/">troubleshooting page</Link> lists what to try.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Make sure your favourite channel is on the list"
        text="Ask first, or look for it yourself during a [free trial](/free-trial/)."
        primary={{ href: '/pricing/', label: 'See the HuluxTV plans' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Ask about a channel"
      />
    </>
  );
}
