import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const POSTS = [
  {
    id: 1,
    title: "Top Fashion Trends 2026",
    excerpt: "From hyper-minimalism to the return of power dressing, explore the movements that will define the upcoming year in luxury fashion.",
    date: "October 12, 2025",
    category: "Trends",
    img: "/images/blog-trends.png"
  },
  {
    id: 2,
    title: "How to Style Oversized Clothing",
    excerpt: "Mastering volume requires understanding proportion. Here's our definitive guide to wearing oversized pieces without them wearing you.",
    date: "September 28, 2025",
    category: "Styling",
    img: "/images/lookbook-casual.png"
  },
  {
    id: 3,
    title: "Men's Fashion Guide: The Essentials",
    excerpt: "Building a wardrobe of quiet luxury starts with these foundational garments every modern man should own.",
    date: "September 15, 2025",
    category: "Menswear",
    img: "/images/hero-2.png"
  },
  {
    id: 4,
    title: "Women's Fashion Essentials",
    excerpt: "The pieces that transcend seasons. How to build a capsule collection that offers endless versatility and elegance.",
    date: "August 30, 2025",
    category: "Womenswear",
    img: "/images/hero-3.png"
  },
  {
    id: 5,
    title: "Seasonal Fashion Tips: Transitioning into Autumn",
    excerpt: "Layering is an art form. Discover the textures and weights that will carry your wardrobe smoothly into cooler months.",
    date: "August 12, 2025",
    category: "Seasonal",
    img: "/images/men-outerwear.png"
  }
];

export default function Blog() {
  return (
    <div className="w-full pb-24 min-h-screen bg-background">
      <section className="bg-muted py-24 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl mb-6"
        >
          The Editorial
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          Insights, styling guides, and dispatches from the cutting edge of modern luxury fashion.
        </motion.p>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 mt-16">
        {/* Featured Post (First one) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-24 items-center group cursor-pointer"
        >
          <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden bg-muted">
            <img 
              src={POSTS[0].img} 
              alt={POSTS[0].title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <span className="uppercase tracking-wider text-primary">{POSTS[0].category}</span>
              <span>•</span>
              <span>{POSTS[0].date}</span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl group-hover:text-primary transition-colors duration-300">
              {POSTS[0].title}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {POSTS[0].excerpt}
            </p>
            <Button variant="link" className="p-0 h-auto text-base uppercase tracking-wider font-semibold group-hover:text-primary transition-colors" data-testid={`read-more-${POSTS[0].id}`}>
              Read Article <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>

        {/* Other Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {POSTS.slice(1).map((post, i) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-muted mb-6">
                <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground mb-3">
                <span className="uppercase tracking-wider text-primary">{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
              </div>
              <h3 className="font-serif text-2xl mb-3 group-hover:text-primary transition-colors duration-300">
                {post.title}
              </h3>
              <p className="text-muted-foreground mb-6 flex-1">
                {post.excerpt}
              </p>
              <Button variant="link" className="p-0 h-auto self-start text-sm uppercase tracking-wider font-semibold group-hover:text-primary transition-colors" data-testid={`read-more-${post.id}`}>
                Read Article <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
