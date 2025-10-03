import { Upload, Palette, Truck, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const HowItWorks = () => {
  const steps = [
    {
      icon: Upload,
      title: "Upload Your Design",
      description: "Upload your files or let our designers create something amazing for you.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: "Review & Approve",
      description: "We'll prepare a proof for your approval. Make unlimited revisions until perfect.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: CheckCircle,
      title: "We Print & Quality Check",
      description: "Our experts print your order with precision and conduct thorough quality checks.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Your order is packaged securely and delivered right to your doorstep across UAE.",
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Simple Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Getting your ideas printed has never been easier. Follow these simple steps to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className="text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;