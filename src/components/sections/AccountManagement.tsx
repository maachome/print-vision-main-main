import { Users, TrendingUp, DollarSign, Clock, Headphones, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AccountManagement = () => {
  const benefits = [
    {
      icon: Users,
      title: "Dedicated Account Manager",
      description: "Work directly with a personal printing expert who understands your business needs.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TrendingUp,
      title: "Priority Service",
      description: "Get faster turnaround times and priority handling for all your orders.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: DollarSign,
      title: "Exclusive Pricing",
      description: "Access to special discounted rates and bulk pricing options not available to regular customers.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Direct line to your account manager for immediate assistance with any questions or concerns.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Headphones,
      title: "Personalized Consultation",
      description: "Expert advice on materials, design, and printing techniques to get the best results.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: FileText,
      title: "Streamlined Ordering",
      description: "Simplified reordering process with saved preferences and custom templates.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Account Management
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Personal Printing
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Partner</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Work directly with a dedicated printing expert who understands your business and ensures consistent, high-quality results every time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${benefit.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="max-w-4xl mx-auto text-center p-8 bg-background rounded-2xl shadow-sm border border-border/50 animate-fade-in">
          <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Contact us today to set up your dedicated account and start enjoying the benefits of personalized printing services.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-accent text-white hover:shadow-glow px-8 py-6">
                Contact Us for Account Setup
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="px-8 py-6">
                Learn More About Our Services
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AccountManagement;