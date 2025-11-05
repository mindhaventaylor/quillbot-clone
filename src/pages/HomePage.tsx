import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Crown } from 'lucide-react';
import { toolCategories, getToolsByCategory } from '../data/tools';
import * as Icons from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-cyan-50 dark:from-indigo-950 dark:via-purple-950 dark:to-cyan-950" />
        <div className="absolute inset-0 opacity-30">
          <img 
            src="/images/gradient_background_1.jpg" 
            alt="" 
            className="w-full h-full object-cover mix-blend-overlay"
          />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-indigo-purple text-white rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">40+ AI-Powered Tools</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
              <span className="text-gradient">Write Better</span>
              <br />
              <span className="text-foreground">With AI-Powered Tools</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Enhance your writing with our comprehensive suite of AI tools. 
              From paraphrasing to plagiarism checking, we've got everything you need.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/tools"
                className="flex items-center space-x-2 px-8 py-4 bg-gradient-indigo-purple text-white rounded-lg hover:opacity-90 transition-opacity shadow-premium"
              >
                <span className="font-medium">Explore All Tools</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/premium"
                className="flex items-center space-x-2 px-8 py-4 bg-background border-2 border-border rounded-lg hover:border-primary transition-colors"
              >
                <Crown className="w-5 h-5 text-primary" />
                <span className="font-medium">Go Premium</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              {[
                { label: 'Total Tools', value: '40+' },
                { label: 'AI Features', value: '11' },
                { label: 'PDF Tools', value: '10' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tool Categories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Comprehensive Tool Suite
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for professional writing, research, and content creation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {toolCategories.map((category, index) => {
              const tools = getToolsByCategory(category.id);
              const IconComponent = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/category/${category.id}`}
                    className="block h-full p-8 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-card-hover group"
                  >
                    <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.gradient} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      {IconComponent && <IconComponent className="w-8 h-8 text-white" />}
                    </div>

                    <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>

                    <p className="text-muted-foreground mb-6">
                      {category.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">
                        {tools.length} {tools.length === 1 ? 'tool' : 'tools'}
                      </span>
                      <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the power of AI-driven writing tools
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Get instant results with our optimized AI processing'
              },
              {
                icon: Sparkles,
                title: 'Premium Quality',
                description: 'State-of-the-art AI models for superior output quality'
              },
              {
                icon: Crown,
                title: 'Feature Rich',
                description: '40+ tools covering all your writing and content needs'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8"
              >
                <div className="inline-flex p-4 rounded-xl bg-gradient-indigo-purple mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-premium" />
            <div className="absolute inset-0 opacity-20">
              <img 
                src="/images/ai_interface_2.jpg" 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 text-center py-20 px-4">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
                Ready to Transform Your Writing?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of writers, students, and professionals using our AI tools
              </p>
              <Link
                to="/tools"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-primary rounded-lg hover:bg-opacity-90 transition-opacity shadow-premium-lg font-medium"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
