import { motion } from 'framer-motion';
import { Sparkles, Target, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            <span className="text-gradient">About</span> <span className="text-foreground">QuillBot Clone</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive suite of 40+ AI-powered writing tools designed to enhance your content creation workflow
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-20 p-12 rounded-2xl bg-gradient-indigo-purple text-white"
        >
          <div className="max-w-3xl mx-auto text-center">
            <Target className="w-12 h-12 mx-auto mb-6" />
            <h2 className="text-3xl font-heading font-bold mb-4">Our Mission</h2>
            <p className="text-lg text-white/90">
              To empower writers, students, and professionals with cutting-edge AI tools that make 
              writing better, faster, and more efficient. We believe everyone deserves access to 
              premium writing assistance.
            </p>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Writing Tools',
                count: '9 tools',
                description: 'Paraphraser, grammar checker, summarizer, and more'
              },
              {
                title: 'AI Features',
                count: '11 tools',
                description: 'AI chat, image generation, content detection'
              },
              {
                title: 'Citation Tools',
                count: '5 tools',
                description: 'APA, MLA, Chicago, plagiarism checking'
              },
              {
                title: 'PDF Suite',
                count: '10 tools',
                description: 'Complete PDF editing and conversion toolkit'
              },
              {
                title: 'Image Tools',
                count: '2 tools',
                description: 'Background removal, OCR text extraction'
              },
              {
                title: 'Utilities',
                count: '5 tools',
                description: 'QR codes, translation, speech-to-text'
              }
            ].map((feature) => (
              <div key={feature.title} className="p-6 rounded-xl bg-card border border-border hover:shadow-card-hover transition-all">
                <div className="text-2xl font-bold text-gradient mb-2">{feature.count}</div>
                <h3 className="text-lg font-heading font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: 'AI-Powered Excellence',
                description: 'State-of-the-art AI models deliver professional-quality results every time'
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Get instant results with our optimized processing infrastructure'
              },
              {
                icon: Users,
                title: 'User-Friendly',
                description: 'Intuitive interface designed for users of all skill levels'
              }
            ].map((reason) => (
              <div key={reason.title} className="text-center">
                <div className="inline-flex p-4 rounded-xl bg-gradient-indigo-purple mb-4">
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technology */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="p-12 rounded-2xl bg-muted/30 text-center"
        >
          <h2 className="text-3xl font-heading font-bold mb-6">Built with Modern Technology</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
            Our platform is built using the latest web technologies including React, TypeScript, 
            Tailwind CSS, and Framer Motion to deliver a fast, responsive, and beautiful user experience.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'Lucide Icons'].map((tech) => (
              <div key={tech} className="px-6 py-3 rounded-lg bg-card border border-border">
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
