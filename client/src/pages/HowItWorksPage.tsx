import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Package, Clock, CreditCard, Truck } from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      icon: Package,
      title: 'Step 1: Add items to Pre-Order List',
      description: 'Browse our collection and add your favorite Funko Pops to your pre-order list.',
    },
    {
      icon: CreditCard,
      title: 'Step 2: Choose your payment method',
      description: 'You have TWO options:\n• Option A: Pay in full via Wish Money / bank transfer\n• Option B: Down payment now (online), then pay remaining balance on collection',
    },
    {
      icon: Clock,
      title: 'Step 3: We import your items',
      description: 'We secure and import your order from official suppliers. Estimated delivery time is ≈ 20 days.',
    },
    {
      icon: Truck,
      title: 'Step 4: Pickup & finish payment (if Option B)',
      description: 'Collect your items and settle the remaining balance if you chose the down-payment option.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-center" data-testid="text-page-title">
          How It Works
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Your journey from selection to delivery
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {steps.map((step, index) => (
            <Card key={index} className="p-6" data-testid={`card-step-${index + 1}`}>
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <step.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-bold text-primary">Step {index + 1}</span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-8 bg-card">
          <h2 className="text-2xl font-heading font-bold mb-4">Payment Options</h2>
          <div className="space-y-6">
            <div className="p-4 border-2 border-primary/30 rounded-lg">
              <h3 className="font-semibold mb-2 text-primary">Option A: Pay in Full</h3>
              <p className="text-muted-foreground mb-3">
                Pay the complete amount upfront via Wish Money or bank transfer. Your items will be imported immediately.
              </p>
              <Button size="sm" variant="default">Pay in Full</Button>
            </div>
            <div className="p-4 border-2 border-secondary/30 rounded-lg">
              <h3 className="font-semibold mb-2 text-secondary">Option B: Down Payment Now</h3>
              <p className="text-muted-foreground mb-3">
                Pay a down payment online when confirming your order. Pay the remaining balance when you collect your items (≈ 20 days).
              </p>
              <Button size="sm" variant="secondary">Down Payment</Button>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Both options are secure and flexible. Choose what works best for you!
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
