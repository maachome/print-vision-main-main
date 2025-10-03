import { Zap, Shield, Truck, Palette, Clock, ThumbsUp } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Quick turnaround times without compromising quality. Same-day service available.",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Premium materials and inks. 100% satisfaction guarantee or your money back.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Free delivery across UAE. Track your order in real-time from production to doorstep.",
    },
    {
      icon: Palette,
      title: "Custom Design",
      description: "Free design consultation. Our expert team helps bring your vision to life.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support. We're here whenever you need us.",
    },
    {
      icon: ThumbsUp,
      title: "Best Prices",
      description: "Competitive pricing with no hidden fees. Bulk discounts available.",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine cutting-edge technology with exceptional service to deliver results that exceed expectations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-card to-muted/30 hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-accent opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
