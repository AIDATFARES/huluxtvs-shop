import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV Features: 4K, TV Guide & Three Login Types';
const description =
  'HuluxTV features: the best IPTV subscription with 50,000+ channels and 200,000+ VOD films & series, 4K, a TV guide, 3 login types and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV sorted the way a TV guide would sort it',
    text: 'Channels sit in groups by type and country, each row showing its logo and what is on air. Switch between sport, news and entertainment with the remote and pin your favourites on top.',
    points: ['50,000+ live channels', 'Now and next in the programme guide', 'Favourites and recent channels in most apps'],
    image: '/images/shots/hx-shot-03.webp',
    alt: 'HuluxTV player listing network stations city by city with a nature programme playing beside the list',
    w: 1920,
    h: 994,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD films and series when live TV can wait',
    text: 'Films and series are shelved with poster art and ratings. Episodes are grouped by season, and most players resume at the minute you left off.',
    points: ['Films and full series', 'Posters, ratings and synopses', 'Pick up where you stopped in most apps'],
    image: '/images/shots/hx-shot-01.webp',
    alt: 'HuluxTV player with a film category open and rows of poster art',
    w: 1920,
    h: 992,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One login for the TV, the laptop and your phone',
    text: 'Install the player on every device in the house. The plan sets how many stream together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG, phones and computers', 'An install guide for every device'],
    image: '/images/sections/hx-device-lineup.webp',
    alt: 'Illustration of a TV, a laptop, a phone and a streaming stick, each playing HuluxTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with HuluxTV"
        lead="One HuluxTV subscription holds live TV, a VOD library, a programme guide and three ways to sign in. Here is what each part means on an ordinary evening, before you weigh the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things in every plan" id="all-features-title">
            None of them is locked behind a dearer [plan](/pricing/): length and screen count do not change what you get.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in" id="login-title">
            We send whichever type fits your device. The [getting started help](/support/getting-started/#login-details) explains each in more detail.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It loads groups, the guide and the VOD library in one go, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost any player can read, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Meant for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Judge every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Compare the plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
