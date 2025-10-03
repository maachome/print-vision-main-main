import { Check, X, Star, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const PricingComparison = () => {
  const pricingPlans = [
    {
      name: "Standard Printers",
      price: "Variable",
      period: "Quote Required",
      description: "Traditional printing services",
      popular: false,
      features: [
        { text: "3-7 day turnaround", included: true },
        { text: "Basic quality", included: true },
        { text: "Limited support", included: true },
        { text: "Hidden fees", included: false },
        { text: "No online ordering", included: false },
        { text: "Business hours only", included: false }
      ],
      buttonText: "Contact for Quote",
      buttonVariant: "outline" as const
    },
    {
      name: "ViveFastPrint",
      price: "Transparent",
      period: "All Prices Online",
      description: "Modern printing solution",
      popular: true,
      features: [
        { text: "Same day - 48 hours", included: true },
        { text: "Premium quality", included: true },
        { text: "24/7 support", included: true },
        { text: "No hidden fees", included: true },
        { text: "Online ordering", included: true },
        { text: "WhatsApp support", included: true }
      ],
      buttonText: "Get Started Now",
      buttonVariant: "default" as const
    }
  ];

  const savings = [
    { item: "Time Saved", amount: "70%", description: "Faster turnaround" },
    { item: "Cost Transparency", amount: "100%", description: "No hidden fees" },
    { item: "Customer Support", amount: "24/7", description: "Always available" }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Pricing Comparison
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See the <span className="bg-gradient-accent bg-clip-text text-transparent">Difference</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Compare our transparent pricing and superior service with traditional printers
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className={`p-8 relative ${plan.popular ? 'ring-2 ring-accent shadow-xl' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-accent text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1">
                    <Star className="w-4 h-4" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-primary mb-2">{plan.price}</div>
                <div className="text-muted-foreground mb-4">{plan.period}</div>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-gray-900' : 'text-gray-400'}`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                className="w-full" 
                variant={plan.buttonVariant}
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </Card>
          ))}
        </div>

        {/* Savings Calculator */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">
              Calculate Your <span className="bg-gradient-accent bg-clip-text text-transparent">Savings</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              See how much time and money you can save with ViveFastPrint
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {savings.map((saving, index) => (
              <div key={index} className="text-center bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">{saving.amount}</div>
                <div className="text-lg font-semibold mb-2">{saving.item}</div>
                <div className="text-sm text-muted-foreground">{saving.description}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center space-x-4 bg-white rounded-2xl px-8 py-4 shadow-lg">
              <Zap className="w-6 h-6 text-yellow-500" />
              <div className="text-left">
                <div className="font-semibold text-gray-900">Ready to save time and money?</div>
                <div className="text-sm text-gray-600">Get your instant quote today</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingComparison;
