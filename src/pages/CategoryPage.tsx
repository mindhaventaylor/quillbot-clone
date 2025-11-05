import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Crown } from 'lucide-react';
import { getToolsByCategory, getCategoryById } from '../data/tools';
import * as Icons from 'lucide-react';

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = getCategoryById(categoryId || '');
  const tools = getToolsByCategory(categoryId || '');

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Category Not Found</h1>
          <Link to="/tools" className="text-primary hover:underline">
            Browse all tools
          </Link>
        </div>
      </div>
    );
  }

  const CategoryIcon = Icons[category.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto">
        {/* Back Link */}
        <Link
          to="/tools"
          className="inline-flex items-center space-x-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all tools</span>
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${category.gradient} mb-6`}>
            {CategoryIcon && <CategoryIcon className="w-16 h-16 text-white" />}
          </div>
          <h1 className="text-5xl font-heading font-bold mb-4">
            {category.name}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {category.description}
          </p>
          <div className="mt-6 text-sm text-muted-foreground">
            {tools.length} {tools.length === 1 ? 'tool' : 'tools'} available
          </div>
        </motion.div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, index) => {
            const ToolIcon = Icons[tool.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  to={tool.path}
                  className="block h-full p-6 rounded-xl bg-card border border-border hover:border-primary transition-all duration-300 hover:shadow-card-hover group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${category.gradient} group-hover:scale-110 transition-transform duration-300`}>
                      {ToolIcon && <ToolIcon className="w-6 h-6 text-white" />}
                    </div>
                    {tool.premium && (
                      <div className="flex items-center space-x-1 px-2 py-1 rounded-full bg-gradient-purple-cyan text-white text-xs font-medium">
                        <Crown className="w-3 h-3" />
                        <span>Premium</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-lg font-heading font-bold mb-2 group-hover:text-primary transition-colors">
                    {tool.name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4">
                    {tool.description}
                  </p>

                  {tool.freeLimit && (
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div>
                        <span className="font-medium">Free:</span> {tool.freeLimit}
                      </div>
                      {tool.premiumLimit && (
                        <div>
                          <span className="font-medium">Premium:</span> {tool.premiumLimit}
                        </div>
                      )}
                    </div>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
