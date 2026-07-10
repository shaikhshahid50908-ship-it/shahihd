import { motion } from "framer-motion";

const TRENDS = [
  { id: "t-1", name: "Oversized Streetwear", desc: "Volume and proportion taking center stage.", img: "/images/lookbook-casual.png", tips: "Pair a heavy oversized tee with relaxed cargo pants." },
  { id: "t-2", name: "Quiet Luxury", desc: "Logo-less, hyper-premium essentials.", img: "/images/trend-old-money.png", tips: "Stick to neutral palettes like camel, ivory, and navy." },
  { id: "t-3", name: "Korean Fashion", desc: "Clean lines with subtle edge.", img: "/images/lookbook-formal.png", tips: "Layer a crisp white shirt under a textured sweater vest." },
  { id: "t-4", name: "Minimalist Fashion", desc: "Less is more. Perfect tailoring.", img: "/images/store-interior.png", tips: "A monochromatic look elongates the silhouette." },
  { id: "t-5", name: "Vintage Aesthetic", desc: "Nostalgic cuts and washes.", img: "/images/hero-1.png", tips: "Mix one vintage piece with modern basics." },
  { id: "t-6", name: "Denim-on-Denim", desc: "The Canadian tuxedo returns.", img: "/images/men-outerwear.png", tips: "Vary the washes to avoid looking too uniform." },
  { id: "t-7", name: "Smart Casual", desc: "The new dress code.", img: "/images/hero-2.png", tips: "A structured blazer over a premium basic tee." },
  { id: "t-8", name: "Athleisure", desc: "Performance meets lifestyle.", img: "/images/hero-3.png", tips: "Technical fabrics tailored like everyday wear." },
  { id: "t-9", name: "Monochrome", desc: "Single color, maximum impact.", img: "/images/women-traditional.png", tips: "Play with different textures within the same hue." },
  { id: "t-10", name: "Sustainable Fashion", desc: "Ethical production, timeless design.", img: "/images/blog-trends.png", tips: "Invest in pieces that will last a decade." },
  { id: "t-11", name: "Old Money Style", desc: "Heritage aesthetics for the modern era.", img: "/images/trend-old-money.png", tips: "Linen shirts, pleated trousers, and loafers." },
  { id: "t-12", name: "Urban Street Style", desc: "City-ready functionality.", img: "/images/lookbook-casual.png", tips: "Utility jackets paired with relaxed denim." },
  { id: "t-13", name: "Layered Winter", desc: "Mastering cold-weather depth.", img: "/images/men-outerwear.png", tips: "Turtleneck under a shirt under a heavy coat." },
  { id: "t-14", name: "Linen Summer", desc: "Breathable elegance.", img: "/images/women-traditional.png", tips: "A matched linen set for effortless warm-weather style." }
];

export default function Trending() {
  return (
    <div className="w-full pb-24">
      <section className="bg-secondary py-24 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl mb-6"
        >
          Trending Now
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          The aesthetics defining the current moment. Discover how to incorporate these movements into your personal style.
        </motion.p>
      </section>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {TRENDS.map((trend, i) => (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
              className="group flex flex-col bg-card border border-border overflow-hidden"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img 
                  src={trend.img} 
                  alt={trend.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl mb-2">{trend.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">{trend.desc}</p>
                <div className="bg-secondary/50 p-4 border-l-2 border-primary mt-auto">
                  <span className="text-xs uppercase tracking-wider font-semibold block mb-1">Styling Tip</span>
                  <p className="text-sm italic">{trend.tips}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
