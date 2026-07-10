import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const WOMEN_CATEGORIES = [
  {
    name: "Casual & Dresses",
    items: [
      {
        id: "w-1",
        name: "Linen Co-ord Set",
        desc: "Structured sleeveless blazer vest paired with wide-leg trousers in warm plum linen. Effortlessly polished for any setting.",
        colors: ["Plum", "Sage", "Camel", "Ivory"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "/images/women-coord.png",
      },
      {
        id: "w-2",
        name: "Stripe Shirt & Tailored Pants",
        desc: "Classic blue stripe shirt styled with high-waist navy trousers and suspenders. Smart casual with a confident, editorial edge.",
        colors: ["Blue Stripe", "White", "Navy"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "/images/women-casual.png",
      },
      {
        id: "w-3",
        name: "Satin Slip Dress",
        desc: "Bias-cut satin slip dress in deep emerald green. Minimal, sensual, and undeniably chic — from brunch to evening.",
        colors: ["Emerald", "Champagne", "Black", "Dusty Rose"],
        sizes: ["XS", "S", "M", "L"],
        image: "/images/women-dress.png",
      },
    ],
  },
  {
    name: "Formal & Outerwear",
    items: [
      {
        id: "w-4",
        name: "Wide-Leg Blazer Set",
        desc: "Long blazer with deep V-neck buttons paired with flowy wide-leg trousers in midnight black. The ultimate power outfit.",
        colors: ["Black", "Navy", "Charcoal", "Cream"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "/images/women-widelegs.png",
      },
      {
        id: "w-5",
        name: "Power Suit",
        desc: "Sharp single-button blazer over a crisp white tee with matching slim trousers. Boardroom-ready with quiet confidence.",
        colors: ["Black", "White", "Camel", "Navy"],
        sizes: ["XS", "S", "M", "L", "XL"],
        image: "/images/women-suit.png",
      },
    ],
  },
];

export default function WomenCollection() {
  return (
    <div className="w-full pb-24">
      <section className="relative w-full h-[50vh] bg-muted overflow-hidden flex items-center justify-center">
        <img
          src="/images/women-suit.png"
          alt="Women's Collection"
          className="absolute inset-0 w-full h-full object-cover object-top opacity-80"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl mb-4"
          >
            Women's Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="uppercase tracking-widest text-sm"
          >
            Effortless Grace. Uncompromising Quality.
          </motion.p>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 mt-16 space-y-24">
        {WOMEN_CATEGORIES.map((category) => (
          <section key={category.name}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-12"
            >
              <h2 className="font-serif text-3xl">{category.name}</h2>
              <div className="flex-1 h-px bg-border" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group flex flex-col"
                  data-testid={`card-women-${item.id}`}
                >
                  <div className="relative aspect-[4/5] bg-muted mb-6 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-serif text-2xl mb-2">{item.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{item.desc}</p>

                  <div className="mt-auto space-y-4">
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs uppercase tracking-wider font-medium text-muted-foreground">Colors:</span>
                      {item.colors.map(c => (
                        <span key={c} className="text-xs bg-secondary px-2 py-1">{c}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 items-center">
                      <span className="text-xs uppercase tracking-wider font-medium text-muted-foreground">Sizes:</span>
                      {item.sizes.map(s => (
                        <span key={s} className="text-xs border border-border px-2 py-1">{s}</span>
                      ))}
                    </div>
                    <Link href="/store">
                      <Button
                        className="w-full rounded-none uppercase tracking-widest text-xs mt-2"
                        data-testid={`btn-women-buy-${item.id}`}
                      >
                        Available In Store
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
