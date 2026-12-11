import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV Free Trial: Test IPTV on Your Own TV';
const description =
  'HuluxTV free trial: try the best IPTV subscription, 50,000+ channels and 200,000+ VOD in 4K, on your own TV before you pay. No card needed, just WhatsApp.';
const path = '/free-trial/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Fill in a short form', text: 'Tell us the device, the player and the channels you want to check. It takes about a minute.' },
  { icon: 'whatsapp', title: 'Send it on WhatsApp', text: 'WhatsApp opens with your answers already typed. Just press send.' },
  { icon: 'play', title: 'Watch now, decide later', text: 'We reply with test access and you judge the picture on your own screen and line.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Free trial', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Free trial"
        title="Try HuluxTV for free at home"
        lead="The test that counts uses your TV, your internet line and the channels you really watch. HuluxTV offers a free trial on request, with no card and no strings. Choose a [plan](/pricing/) afterwards, and only if it works for you."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="How the free trial works">
            <h2 className="heading-style trial-aside__title">Your trial in three steps</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Get more from the test: read the <Link href="/blog/choose-an-iptv-plan/">plan guide</Link> and the <Link href="/installation/">install guide</Link> for your device first.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Before you start</span>
            <h2 id="tfaq-title">Trial questions</h2>
            <p>Something else to ask? <Link href="/contact/">Message the team</Link> whenever you like.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
