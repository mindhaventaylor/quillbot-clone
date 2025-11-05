import { motion } from 'framer-motion';
import { Sparkles, Zap, Shield, Crown, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PremiumPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        '125 words in Paraphraser',
        '600 words in Summarizer',
        '3 AI images per month',
        'Basic tools access',
        'Standard modes only'
      ]
    },
    {
      name: 'Premium',
      price: '$19.99',
      period: 'per month',
      popular: true,
      features: [
        'Unlimited Paraphraser',
        'Unlimited Summarizer',
        '300 AI images per month',
        'All 40+ tools unlocked',
        'All premium modes',
        'Advanced AI features',
        'Priority processing',
        'No ads',
        'Premium support'
      ]
    },
    {
      name: 'Team',
      price: '$49.99',
      period: 'per month',
      features: [
        'Everything in Premium',
        'Up to 5 team members',
        'Shared workspace',
        'Team analytics',
        'Priority support',
        'Custom integrations'
      ]
    }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-indigo-purple text-white mb-6">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">Premium Plans</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            <span className="text-gradient">Unlock Your</span>
            <br />
            <span className="text-foreground">Full Potential</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your writing needs
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-2xl ${
                plan.popular
                  ? 'bg-gradient-indigo-purple text-white shadow-premium-lg scale-105'
                  : 'bg-card border border-border'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-white text-primary rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-heading font-bold mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={`text-sm ml-2 ${plan.popular ? 'text-white/80' : 'text-muted-foreground'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start space-x-3">
                    <Check className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-white' : 'text-primary'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-white/90' : 'text-muted-foreground'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-lg font-medium transition-all ${
                  plan.popular
                    ? 'bg-white text-primary hover:bg-opacity-90'
                    : 'bg-gradient-indigo-purple text-white hover:opacity-90'
                }`}
              >
                {plan.name === 'Free' ? 'Get Started' : 'Upgrade Now'}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            Why Go Premium?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: 'Unlimited Access',
                description: 'No word limits, use all tools without restrictions'
              },
              {
                icon: Zap,
                title: 'Advanced Features',
                description: 'Access premium modes and AI capabilities'
              },
              {
                icon: Shield,
                title: 'Priority Support',
                description: 'Get help faster with dedicated support'
              },
              {
                icon: Crown,
                title: 'Premium Quality',
                description: 'Best-in-class results with advanced AI models'
              }
            ].map((benefit) => (
              <div key={benefit.title} className="text-center p-6 rounded-xl bg-card border border-border">
                <div className="inline-flex p-4 rounded-xl bg-gradient-indigo-purple mb-4">
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-heading font-bold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center p-12 rounded-2xl bg-gradient-premium"
        >
          <h2 className="text-3xl font-heading font-bold text-white mb-4">
            Ready to Supercharge Your Writing?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of premium users today
          </p>
          <Link
            to="/tools"
            className="inline-block px-8 py-4 bg-white text-primary rounded-lg hover:bg-opacity-90 transition-opacity font-medium shadow-premium-lg"
          >
            Start Free Trial
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
