import { Shield, Award, CheckCircle, Zap, Leaf, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const QualityAssurance = () => {
  const qualityFeatures = [
    {
      icon: Shield,
      title: "Quality Guarantee",
      description: "100% satisfaction guarantee. If you're not happy, we'll make it right or refund your money.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Award,
      title: "Premium Materials",
      description: "We use only the highest quality papers, inks, and materials for durable, vibrant prints.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: CheckCircle,
      title: "Rigorous Checks",
      description: "Every order goes through multiple quality checks before shipping to ensure perfection.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: "Latest Technology",
      description: "State-of-the-art printing equipment for sharp details and consistent color accuracy.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Sustainable practices with eco-friendly materials and responsible waste management.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Skilled professionals with years of experience in all types of printing services.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Quality Assurance
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Commitment to
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just print - we ensure every project meets the highest standards of quality and craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {qualityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Quality Promise */}
        <div className="max-w-4xl mx-auto mt-20 p-8 bg-gradient-primary rounded-2xl text-center animate-fade-in">
          <h3 className="text-2xl font-bold text-white mb-4">Our Quality Promise</h3>
          <p className="text-white/90 text-lg mb-6">
            Every print job is handled with the utmost care and attention to detail. We use premium materials, 
            follow strict quality protocols, and stand behind our work with a satisfaction guarantee. 
            If you're not completely satisfied, we'll make it right.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-white/80">
            <div className="flex items-center space-x-2">
              <CheckCircle size={20} />
              <span>Free Reprints if Needed</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={20} />
              <span>Full Color Accuracy</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle size={20} />
              <span>Timely Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualityAssurance;