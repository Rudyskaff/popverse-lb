import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FAQPage() {
  const faqs = [
    {
      category: 'Ordering',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'Browse our collection, add items to your pre-order list, and contact us to confirm. We\'ll guide you through the down payment process.',
        },
        {
          q: 'How long does delivery take?',
          a: 'Delivery takes approximately 20 days from the date of order confirmation. This includes sourcing time from official suppliers.',
        },
      ],
    },
    {
      category: 'Authenticity',
      questions: [
        {
          q: 'Are all products authentic?',
          a: 'Absolutely! We source all our Funko Pops from official suppliers. Every item arrives factory sealed in its original box with authenticity guaranteed.',
        },
        {
          q: 'What about damaged items?',
          a: 'If you receive a damaged product, report it within 24 hours of pickup with photos. We only accept returns for items damaged in transit.',
        },
      ],
    },
    {
      category: 'Payment',
      questions: [
        {
          q: 'How does payment work?',
          a: 'Pay a down payment via Wish Money or bank transfer when confirming your order. Pay the remaining balance when you collect your items (≈ 20 days later).',
        },
        {
          q: 'What payment methods do you accept?',
          a: 'We accept Wish Money and bank transfer for down payments. The balance can be paid via the same methods on collection.',
        },
      ],
    },
    {
      category: 'Returns',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We only accept returns for items damaged in transit. Report damage within 24 hours of pickup with clear photos for assessment.',
        },
        {
          q: 'Can I cancel my pre-order?',
          a: 'Contact us immediately if you need to cancel. Cancellation policies depend on whether the items have already been ordered from suppliers.',
        },
      ],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 text-center" data-testid="text-page-title">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Find answers to common questions about ordering and delivery
        </p>

        <div className="space-y-8">
          {faqs.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-heading font-bold mb-4 text-primary">
                {category.category}
              </h2>
              <Accordion type="single" collapsible className="space-y-2">
                {category.questions.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`${categoryIndex}-${index}`}
                    className="border rounded-lg px-4"
                    data-testid={`accordion-item-${categoryIndex}-${index}`}
                  >
                    <AccordionTrigger className="hover:no-underline">
                      <span className="text-left font-heading font-semibold">
                        {faq.q}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
