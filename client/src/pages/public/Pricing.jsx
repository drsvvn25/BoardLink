import { Link } from 'react-router-dom';
import { CheckIcon, ArrowRightIcon, ZapIcon } from '../../components/ui/Icons';

const tiers = [
  {
    name: 'Free',
    price: '0',
    period: 'forever',
    description: 'Everything you need to explore real hardware for personal projects and learning.',
    popular: false,
    cta: 'Get Started Free',
    ctaVariant: 'outline',
    to: '/register',
    features: [
      '5 hours of board time per month',
      '1 board reservation at a time',
      'Access to 10+ entry-level boards',
      'Browser-based workspace IDE',
      'Serial monitor & GPIO viewer',
      'Basic documentation access',
    ],
    limits: [
      'No API access',
      'Session limit: 30 min',
    ],
  },
  {
    name: 'Developer',
    price: '19',
    period: 'per month',
    description: 'Serious bandwidth for firmware engineers shipping product and running automated tests.',
    popular: true,
    cta: 'Start Developer Plan',
    ctaVariant: 'primary',
    to: '/register?plan=developer',
    features: [
      '60 hours of board time per month',
      'Up to 3 simultaneous board reservations',
      'Access to all 50+ boards',
      'Priority reservation queue',
      'Full REST API access + webhooks',
      'Session limit: 4 hours',
      'Firmware file storage (2 GB)',
      'Email support with 24-hour SLA',
    ],
    limits: [],
  },
  {
    name: 'Team',
    price: '49',
    period: 'per month',
    description: 'Shared infrastructure for engineering teams, university labs, and research groups.',
    popular: false,
    cta: 'Start Team Plan',
    ctaVariant: 'navy',
    to: '/register?plan=team',
    features: [
      '200 hours of board time per month',
      'Up to 10 simultaneous reservations',
      'Access to all 50+ boards',
      'Admin panel & usage analytics',
      'Team member management (up to 25 seats)',
      'Dedicated board reservations',
      'Firmware file storage (20 GB)',
      '99.9% uptime SLA',
      'Priority support with 4-hour SLA',
    ],
    limits: [],
  },
];

const faqs = [
  {
    q: 'What happens when I hit my monthly hour limit?',
    a: 'Your active sessions will continue until their scheduled end. You cannot start new sessions until your hours reset on the 1st of the next month, or you upgrade your plan.',
  },
  {
    q: 'Can I share a board session with a teammate on the Free plan?',
    a: 'Session sharing requires the Developer plan or higher. On the Free tier, each session is single-user only.',
  },
  {
    q: 'Are unused hours rolled over to the next month?',
    a: 'Hours do not roll over between billing periods. Each month starts fresh with your plan\'s full allocation.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit and debit cards via Stripe. Annual billing is available at a 20% discount on Developer and Team plans.',
  },
];

export default function Pricing() {
  return (
    <div className="bg-surface-50">

      {/* Header */}
      <section className="bg-white border-b border-surface-200 py-16 text-center">
        <div className="container-page animate-slide-up">
          <span className="eyebrow">Pricing</span>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-surface-900 mt-3 mb-3">Simple, transparent pricing</h1>
          <p className="text-surface-600 max-w-xl mx-auto text-[15px] leading-relaxed">
            Start free and scale as your hardware usage grows. No hidden fees, no per-board charges.
          </p>
        </div>
      </section>

      {/* Tier cards */}
      <section className="container-page py-16 sm:py-24">
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative card flex flex-col animate-slide-up stagger-${i + 1} ${
                tier.popular ? 'ring-1 ring-navy-700' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 bg-navy-700 text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-3 py-1 rounded-lg shadow-xs">
                    <ZapIcon className="w-3 h-3" />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Tier name & price */}
              <div className="mb-6">
                <h2 className="text-base font-semibold tracking-tight text-surface-900">{tier.name}</h2>
                <div className="flex items-baseline gap-1 mt-2 mb-2">
                  <span className="text-4xl font-semibold tracking-tight text-surface-900">${tier.price}</span>
                  <span className="text-surface-400 text-sm">/{tier.period}</span>
                </div>
                <p className="text-sm text-surface-500 leading-relaxed">{tier.description}</p>
              </div>

              {/* CTA */}
              <Link
                to={tier.to}
                className={`w-full text-center mb-6 ${
                  tier.ctaVariant === 'primary' ? 'btn-primary py-3' :
                  tier.ctaVariant === 'navy'    ? 'btn-navy py-3'    :
                  'btn-outline py-3'
                }`}
              >
                {tier.cta}
                <ArrowRightIcon className="w-4 h-4" />
              </Link>

              {/* Divider */}
              <div className="border-t border-surface-200 mb-5" />

              {/* Feature list */}
              <ul className="space-y-2.5 flex-1">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-surface-700">
                    <CheckIcon className="w-4 h-4 text-navy-700 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
                {tier.limits.map(l => (
                  <li key={l} className="flex items-start gap-2.5 text-sm text-surface-400">
                    <span className="w-4 h-4 shrink-0 mt-0.5 flex items-center justify-center text-surface-300 text-base leading-none">–</span>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Enterprise note */}
        <div className="max-w-5xl mx-auto mt-8 card-navy flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-semibold tracking-tight text-base sm:text-lg text-white">Need more than 10 simultaneous boards?</h3>
            <p className="text-white/60 text-sm mt-1">
              Enterprise plans include dedicated hardware nodes, custom SLAs, SAML SSO, and on-site deployment options.
            </p>
          </div>
          <a
            href="mailto:enterprise@boardlink.dev"
            className="inline-flex items-center justify-center gap-2 bg-white text-navy-700 font-medium text-sm px-6 py-3 rounded-lg shadow-xs hover:bg-surface-100 transition duration-150 shrink-0 whitespace-nowrap"
          >
            Contact Sales
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-t border-surface-200 py-16 sm:py-24">
        <div className="container-page max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-surface-900 mb-8 text-center">Frequently asked questions</h2>
          <div className="border-t border-surface-200">
            {faqs.map(faq => (
              <div key={faq.q} className="py-5 border-b border-surface-200">
                <h3 className="font-semibold text-surface-900 text-[15px] mb-2">{faq.q}</h3>
                <p className="text-sm text-surface-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
