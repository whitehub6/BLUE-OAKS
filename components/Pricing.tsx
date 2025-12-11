import React from 'react';
import { Check, Sparkles } from 'lucide-react';

interface PricingProps {
  onOpenAI: () => void;
}

const pricingTiers = [
  {
    name: 'Essential',
    price: '5,000',
    description: 'Perfect for startups needing a high-impact launch.',
    features: [
      'Custom UI/UX Design',
      'React/Next.js Development',
      'Mobile Responsive',
      'Basic SEO Setup',
      '2 Weeks Support'
    ],
    highlight: false,
    color: 'bg-white'
  },
  {
    name: 'Growth',
    price: '12,000',
    description: 'For scaling businesses requiring robust architecture.',
    features: [
      'Everything in Essential',
      'CMS Integration (Sanity/Contentful)',
      'Advanced Animations',
      'Performance Optimization',
      'Analytics Dashboard',
      '1 Month Priority Support'
    ],
    highlight: true,
    color: 'bg-neutral-900 text-white'
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Full digital transformation with AI integration.',
    features: [
      'Everything in Growth',
      'Custom AI Agent Integration',
      'Backend Architecture',
      'Multi-language Support',
      'Security Audits',
      'Dedicated Slack Channel'
    ],
    highlight: false,
    color: 'bg-white'
  }
];

const Pricing: React.FC<PricingProps> = ({ onOpenAI }) => {
  return (
    <section id="pricing" className="py-24 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-900">Investment.</h2>
          <p className="mt-4 text-xl text-neutral-500">Transparent pricing for world-class results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {pricingTiers.map((tier, index) => (
            <div 
              key={tier.name}
              className={`
                relative p-8 rounded-[2rem] border transition-all duration-300
                ${tier.highlight 
                  ? 'bg-neutral-900 text-white shadow-2xl scale-105 z-10 border-neutral-800' 
                  : 'bg-white text-neutral-900 hover:shadow-xl hover:scale-[1.02] border-neutral-100'
                }
              `}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-lg flex items-center gap-1">
                  <Sparkles size={12} /> Most Popular
                </div>
              )}

              <h3 className="text-lg font-semibold mb-2 opacity-80">{tier.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-bold tracking-tight">
                  {tier.price === 'Custom' ? 'Custom' : `$${tier.price}`}
                </span>
                {tier.price !== 'Custom' && <span className="text-sm opacity-60 ml-2 font-medium">+</span>}
              </div>
              <p className={`text-sm mb-8 leading-relaxed ${tier.highlight ? 'text-gray-400' : 'text-gray-500'}`}>
                {tier.description}
              </p>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start text-sm">
                    <Check 
                      size={18} 
                      className={`mr-3 flex-shrink-0 ${tier.highlight ? 'text-blue-400' : 'text-blue-600'}`} 
                    />
                    <span className="opacity-90">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={onOpenAI}
                className={`
                  w-full py-4 rounded-xl font-semibold transition-all duration-200
                  ${tier.highlight 
                    ? 'bg-white text-black hover:bg-gray-100' 
                    : 'bg-black text-white hover:bg-neutral-800'
                  }
                `}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;