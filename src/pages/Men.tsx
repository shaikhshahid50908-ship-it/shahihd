import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const MEN_CATEGORIES = [
  {
    name: "Casual Wear",
    items: [
      {
        id: "m-1",
        name: "Classic T-Shirt & Jeans",
        desc: "Effortless everyday style — slim-fit tee paired with distressed skinny jeans. A wardrobe essential done right.",
        colors: ["Pink", "White", "Black", "Navy"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "/images/men-casual.png",
      },
      {
        id: "m-2",
        name: "Polo Shirt & Chinos",
        desc: "The perfect smart-casual combination. Bold check polo with tailored chinos for a confident, put-together look.",
        colors: ["Black", "Navy", "Olive", "Burgundy"],
        sizes: ["S", "M", "L", "XL"],
        image: "/images/men-polo.png",
      },
    ],
  },
  {
    name: "Formal & Outerwear",
    items: [
      {
        id: "m-3",
        name: "Wool Overcoat",
        desc: "Heavyweight wool-blend overcoat layered over a chunky knit — quiet luxury for cold-weather dressing.",
        colors: ["Grey", "Camel", "Black", "Navy"],
        sizes: ["S", "M", "L", "XL"],
        image: "/images/men-coat.png",
      },
      {
        id: "m-4",
        name: "Double-Breasted Suit",
        desc: "Commanding double-breasted suit in rich royal blue. Tailored for a sharp, modern silhouette.",
        colors: ["Royal Blue", "Charcoal", "Black", "Navy"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        image: "/images/men-suit.png",
      },
    ],
  },
];

export default function MenCollection() {
  return (
    <div className="w-full pb-24">
      <section className="relative w-full h-[50vh] bg-muted overflow-hidden flex items-center justify-center">
        <img
          src="/images/men-suit.png"
          alt="Men's Collection"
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
            Men's Collection
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="uppercase tracking-widest text-sm"
          >
            Modern Tailoring. Everyday Luxury.
          </motion.p>
        </div>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 mt-16 space-y-24">
        {MEN_CATEGORIES.map((category) => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group flex flex-col"
                  data-testid={`card-men-${item.id}`}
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
                        data-testid={`btn-men-buy-${item.id}`}
                      >
                        Visit Store to Purchase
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
