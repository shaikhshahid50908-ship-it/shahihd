import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <div className="w-full pb-24 min-h-screen bg-background">
      <section className="bg-muted py-24 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl mb-6"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          We're here to assist you with styling advice, private appointments, and general inquiries.
        </motion.p>
      </section>

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h2 className="font-serif text-3xl mb-8">Get In Touch</h2>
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
            </div>

            <div className="w-full h-[400px] overflow-hidden border border-border">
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

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border p-8 md:p-12"
          >
            <h3 className="font-serif text-3xl mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium uppercase tracking-wider">First Name</label>
                  <Input placeholder="Your first name" className="rounded-none bg-background border-border" data-testid="contact-firstname" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium uppercase tracking-wider">Last Name</label>
                  <Input placeholder="Your last name" className="rounded-none bg-background border-border" data-testid="contact-lastname" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium uppercase tracking-wider">Email Address</label>
                <Input type="email" placeholder="Your email address" className="rounded-none bg-background border-border" data-testid="contact-email" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium uppercase tracking-wider">Inquiry Type</label>
                <select className="w-full h-10 px-3 bg-background border border-border rounded-none text-sm focus:outline-none focus:ring-1 focus:ring-ring" data-testid="contact-inquiry">
                  <option>General Inquiry</option>
                  <option>Personal Styling</option>
                  <option>Press / Media</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium uppercase tracking-wider">Message</label>
                <Textarea placeholder="How can we help you?" className="rounded-none bg-background border-border min-h-[150px]" data-testid="contact-message" />
              </div>
              <Button className="w-full rounded-none uppercase tracking-widest h-12" data-testid="contact-submit">
                Submit Inquiry
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
