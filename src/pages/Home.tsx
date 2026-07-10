import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

const HERO_IMAGES = [
  { url: "/images/hero-1.png", title: "Quiet Luxury.", subtitle: "The Spring Collection" },
  { url: "/images/hero-2.png", title: "Modern Tailoring.", subtitle: "Menswear Redefined" },
  { url: "/images/hero-3.png", title: "Effortless Grace.", subtitle: "Evening Essentials" },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="relative w-full h-[85vh] lg:h-[90vh] overflow-hidden bg-background">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div className="absolute inset-0 bg-black/30 z-10" />
            <img
              src={HERO_IMAGES[currentSlide].url}
              alt={HERO_IMAGES[currentSlide].title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
          <motion.p
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-sm md:text-base tracking-[0.3em] uppercase mb-4"
          >
            {HERO_IMAGES[currentSlide].subtitle}
          </motion.p>
          <motion.h1
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium mb-8 max-w-4xl"
          >
            {HERO_IMAGES[currentSlide].title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-4"
          >
            <Link href="/store">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 text-sm uppercase tracking-wider" data-testid="hero-btn-visit-store">
                Visit Store
              </Button>
            </Link>
            <Link href="/lookbook">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-black rounded-none px-8 py-6 text-sm uppercase tracking-wider" data-testid="hero-btn-lookbook">
                Explore Lookbook
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 px-4 md:px-8 max-w-screen-2xl mx-auto w-full">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl mb-4">Curated Collections</h2>
          <div className="w-16 h-px bg-primary mb-6" />
          <p className="text-muted-foreground max-w-2xl">Discover purposefully designed collections tailored for modern lifestyles. From relaxed casuals to striking formalwear.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Men */}
          <Link href="/men">
            <div className="group relative h-[60vh] overflow-hidden cursor-pointer bg-muted" data-testid="link-home-mens-collection">
              <img src="/images/men-outerwear.png" alt="Men's Collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-3xl mb-2">Men's Collection</h3>
                <span className="flex items-center gap-2 text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Women */}
          <Link href="/women">
            <div className="group relative h-[60vh] overflow-hidden cursor-pointer bg-muted" data-testid="link-home-womens-collection">
              <img src="/images/women-traditional.png" alt="Women's Collection" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-serif text-3xl mb-2">Women's Collection</h3>
                <span className="flex items-center gap-2 text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* About & Why Choose Us */}
      <section className="bg-secondary/50 py-24">
        <div className="max-w-screen-xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-serif text-4xl md:text-5xl">The Blue Well Philosophy</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Blue Well is where bold self-expression meets quiet luxury. We believe in creating pieces that empower you to wear your confidence and define your style without compromise. 
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our flagship stores feel like the fashion floor of a top international department store — unhurried, purposeful, and meticulous. Every detail signals quality, from the fabric we select to the curated in-store experience we offer.
              </p>
              <Link href="/store">
                <Button variant="outline" className="rounded-none mt-4 uppercase tracking-widest text-sm" data-testid="btn-about-visit">
                  Experience Our Store
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img src="/images/store-interior.png" alt="Store Interior" className="w-full h-[400px] object-cover col-span-2 shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 max-w-screen-xl mx-auto px-4 md:px-8 text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-16">Client Experiences</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Eleanor T.", text: "The most immaculate tailoring I've ever experienced outside of bespoke. Their store feels like a sanctuary." },
            { name: "Marcus J.", text: "Quiet luxury perfectly executed. The fabrics speak for themselves. You can feel the quality the moment you put it on." },
            { name: "Sarah L.", text: "Shopping at Blue Well is an experience. The staff understand styling perfectly, and the collections are always ahead of the curve." }
          ].map((review, i) => (
            <div key={i} className="bg-card border border-border p-8 text-left shadow-sm">
              <div className="flex text-primary mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-muted-foreground italic mb-6">"{review.text}"</p>
              <p className="font-medium text-sm tracking-wide uppercase">— {review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
