import { Link } from "wouter";
import { SiInstagram, SiFacebook, SiX, SiPinterest, SiYoutube } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t border-border pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-1 space-y-6">
            <Link href="/">
              <span className="font-serif text-2xl font-bold tracking-tight text-primary cursor-pointer block" data-testid="footer-brand-link">
                BLUE WELL.
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Wear Confidence, Define Your Style. Bold self-expression meets quiet luxury.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/men"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-men">Men's Collection</span></Link></li>
              <li><Link href="/women"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-women">Women's Collection</span></Link></li>
              <li><Link href="/trending"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-trending">Trending Styles</span></Link></li>
              <li><Link href="/lookbook"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-lookbook">Lookbook</span></Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-about">About Us</span></Link></li>
              <li><Link href="/blog"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-blog">Fashion Blog</span></Link></li>
              <li><Link href="/store"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-store">Store Locator</span></Link></li>
              <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-link-contact">Contact Us</span></Link></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="social-link-instagram"><SiInstagram size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="social-link-facebook"><SiFacebook size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="social-link-x"><SiX size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="social-link-pinterest"><SiPinterest size={20} /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="social-link-youtube"><SiYoutube size={20} /></a>
            </div>
            <p className="text-sm text-muted-foreground">
              +91 9727777227<br />
              Shaikhshahid50908@gmail.com
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 Blue Well Clothing Brand. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
