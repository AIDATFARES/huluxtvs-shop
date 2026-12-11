import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV Support: IPTV Help for Setup & Login, 24/7';
const description =
  'HuluxTV support: searchable fixes for installs, Xtream and M3U logins, buffering and billing, plus real people on WhatsApp 24/7 for the best IPTV subscription.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Support', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Support centre"
        title="HuluxTV support, any time of day"
        lead="Search every HuluxTV help article on installing, signing in, playback and billing. Still stuck? A real person replies on WhatsApp 24/7."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Topics" title="Browse help by topic" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/support/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} articles <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Install guides" title="One guide per device" id="guides-title">
            Each device has its own walkthrough, from the player download to the first channel.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/installation/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">Still need a hand?</h2>
              <p>
                Skim the <Link href="/faq/">FAQ</Link>, read the long <Link href="/blog/">blog guides</Link>, or message us your device model and a photo of the screen. Those two details get you the quickest fix.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Message support</WhatsAppButton>
              <Link href="/contact/" className="btn btn--secondary">Use the contact form</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
