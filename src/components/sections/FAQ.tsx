import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How fast can you deliver my order?",
      answer: "Most standard orders are ready within 24-48 hours, depending on complexity and quantity. Express service is available for urgent orders with same-day delivery options. Large format prints and special projects may require additional time, which we'll confirm during the quoting process."
    },
    {
      question: "What file formats do you accept for printing?",
      answer: "We accept PDF, JPG, PNG, TIFF, AI, EPS, and PSD files. For best results, we recommend PDF files with CMYK color mode and 300 DPI resolution. Our design team can also work with your files to ensure optimal print quality."
    },
    {
      question: "Do you offer design services?",
      answer: "Yes! Our expert design team can help create custom designs or work with your existing files. We offer free design consultation and can assist with everything from simple layout adjustments to complete branding packages."
    },
    {
      question: "What is your quality guarantee?",
      answer: "We offer a 100% satisfaction guarantee. If you're not completely satisfied with your order, we'll re-print it at no additional cost or provide a full refund. Our quality assurance process includes thorough checks at every stage of production."
    },
    {
      question: "Do you offer bulk order discounts?",
      answer: "Yes, we provide competitive bulk pricing for large orders. Discounts vary based on quantity and product type. Contact us for a custom quote on your bulk order, and we'll ensure you get the best possible price."
    },
    {
      question: "How do I track my order?",
      answer: "Once your order is in production, you'll receive tracking information via email and SMS. You can also log into your account on our website to check the status of your order in real-time."
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Frequently Asked Questions
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Know</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find answers to common questions about our services, ordering process, and more.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-background rounded-xl px-6 shadow-sm border border-border/50 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <AccordionTrigger className="text-left text-lg font-medium py-4 hover:text-secondary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;