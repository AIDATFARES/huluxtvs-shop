import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV About Us: Simple 4K IPTV for USA & Canada';
const description =
  'HuluxTV is the best IPTV subscription from a small, support-first team: 50,000+ channels and 200,000+ VOD in 4K for homes in the USA, Canada and Europe.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Everything is public', text: 'Prices, install guides and [policies](/terms-of-service/) are all open to read, so you choose with the facts in front of you.' },
  { icon: 'devices', title: 'Use the screens you have', text: 'The service plays on [devices you already own](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide per device', text: 'Every [install guide](/installation/) covers a single device, so you read only the steps that apply to you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message reaches a team member who looks at your actual setup. Start on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About HuluxTV and the team behind it"
        lead="HuluxTV is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a dish on the roof or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/hx-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We deliver live channels and a VOD library over your home internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up appears sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              The service is called HuluxTV. Some people write it Hulux TV, HuluxTV IPTV or even huluxtvs after our web address, and every one of those reaches the same team. We aim to keep things plain: <Link href="/pricing/">plans that are easy to read</Link>, a <Link href="/free-trial/">free trial</Link> before you commit, and each step explained in everyday words.
            </p>
          </div>
        </div>
      </section>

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

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="How we try to work" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            Our viewers live in the USA, Canada and Europe, so national and local channels from those regions sit next to packages from everywhere else. After something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>For resellers</h2>
          <p>
            Independent sellers can offer HuluxTV to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced by volume.
          </p>
          <h2>Respect for creators</h2>
          <p>
            Our <Link href="/dmca/">copyright policy</Link> is public, and we act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare the plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Rather talk to a person first?" text="Message the HuluxTV team on WhatsApp before you buy. Many answers are also in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
