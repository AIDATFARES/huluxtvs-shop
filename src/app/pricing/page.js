import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'HuluxTV Pricing: IPTV Plans from $5.83 a Month';
const description =
  'HuluxTV plans start at $5.83 a month: the best IPTV subscription with 50,000+ channels, 200,000+ VOD in 4K, 1 to 3 screens, a free trial and 24/7 support.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="HuluxTV plans and prices: 3, 6 or 12 months"
        lead="All HuluxTV plans share the same 50,000+ [live channels](/channels/), the 200,000+ VOD library, 4K and Full HD, the programme guide and 24/7 WhatsApp help. You only choose the length and the number of screens, and longer plans cost less each month."
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Choose a plan" title="Pick your length and screens" id="all-title">
            Change the screen switch and every price follows. A 2-screen plan costs 10% less than two 1-screen plans.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Plan builder" title="Prefer to build your plan step by step?" id="builder-title">
            Choose the screens, then the months. The total, the monthly cost and the WhatsApp message change with each click, and the button sends your exact plan to the team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Test it before you pay" id="inc-title">
              Tell the team your device and your must-have channels and test access returns on WhatsApp. No card, no obligation. Still weighing options? Our [plan guide](/blog/choose-an-iptv-plan/) shows how to choose.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Chat on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Planning to sell to clients?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> runs on credit packs from {formatMoney(resellerConfig.packages[0].price)} rather than retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Questions about plans and payment" id="pfaq-title">
            Anything else? The [full FAQ](/faq/) also covers devices, setup and support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Can’t decide between two plans?"
        text="Tell us who watches and on which screens and we will recommend a plan. Or begin with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Go to the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
