import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Store() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] overflow-hidden bg-background">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src="/images/store-interior.png"
            alt="Blue Well Store"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-serif text-5xl md:text-7xl font-medium mb-6"
          >
            Experience Blue Well
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl max-w-2xl text-white/90"
          >
            Feel the fabrics. Appreciate the tailoring. Our in-store experience is designed to help you define your style in a quiet, luxurious environment.
          </motion.p>
        </div>
      </section>

      <section className="py-24 max-w-screen-xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h2 className="font-serif text-4xl mb-6">Flagship Store</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Step into our flagship location and discover the complete collection. Our personal stylists are available to provide dedicated consultations.
              </p>
              
              <div className="flex gap-4">
                <Button className="rounded-none px-8 uppercase tracking-wider text-sm" data-testid="btn-store-directions">
                  Get Directions
                </Button>
                <Link href="/contact">
                  <Button variant="outline" className="rounded-none px-8 uppercase tracking-wider text-sm" data-testid="btn-store-contact">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-sm mb-2">Location</h4>
                  <p className="text-muted-foreground">
                    38/A Super Park, B/H Sama School<br />
                    Fathwadi, Sarkhej<br />
                    Ahmedabad, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-sm mb-2">Hours</h4>
                  <p className="text-muted-foreground">
                    Mon - Sat: 10AM - 8PM<br />
                    Sunday: 11AM - 6PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-sm mb-2">Phone</h4>
                  <p className="text-muted-foreground">+91 9727777227</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-semibold uppercase tracking-wider text-sm mb-2">Email</h4>
                  <p className="text-muted-foreground">Shaikhshahid50908@gmail.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form & Map Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            {/* Google Maps */}
            <div className="w-full h-[300px] overflow-hidden border border-border">
              <iframe
                src="https://maps.google.com/maps?q=38/A+Super+Park+Fathwadi+Sarkhej+Ahmedabad+India&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blue Well Store Location"
              />
            </div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
