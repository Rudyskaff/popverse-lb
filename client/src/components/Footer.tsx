import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-heading font-extrabold tracking-wide uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
              PopVerse Lb
            </h3>
            <p className="text-sm text-muted-foreground">
              Your trusted source for authentic Funko Pops in Lebanon.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-shop">
                    All Products
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/bundles">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-bundles">
                    Bundles
                  </span>
                </Link>
              </li>
              <li>
                <a href="#best-sellers" className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                  Best Sellers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Information</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/how-it-works">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-how">
                    How It Works
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/faq">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-faq">
                    FAQ
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer" data-testid="link-footer-contact">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4">Connect</h4>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild data-testid="button-email">
                <a href="mailto:info@popverselb.com">Email</a>
              </Button>
              <Button variant="outline" size="sm" asChild data-testid="button-whatsapp">
                <a href="https://wa.me/961XXXXXXXX" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            Payment options: Pay in full via Wish/bank transfer — OR — down payment now + balance on collection
          </p>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} PopVerse Lb. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
