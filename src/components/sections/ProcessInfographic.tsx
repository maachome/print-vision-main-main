import { Upload, Palette, Truck, CheckCircle, Clock, Shield, Users, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const ProcessInfographic = () => {
  const processSteps = [
    {
      step: 1,
      icon: Upload,
      title: "Upload Design",
      description: "Send your files or use our design service",
      time: "2 minutes",
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: 2,
      icon: Palette,
      title: "Review & Approve",
      description: "We prepare a digital proof for approval",
      time: "30 minutes",
      color: "from-purple-500 to-pink-500"
    },
    {
      step: 3,
      icon: Truck,
      title: "Print & Quality Check",
      description: "Professional printing with quality control",
      time: "2-24 hours",
      color: "from-green-500 to-emerald-500"
    },
    {
      step: 4,
      icon: CheckCircle,
      title: "Fast Delivery",
      description: "Delivered to your doorstep across UAE",
      time: "Same day",
      color: "from-orange-500 to-red-500"
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Lightning Fast",
      description: "Same-day service available",
      stat: "50% faster",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "100% satisfaction or money back",
      stat: "99.9% success",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Users,
      title: "Expert Support",
      description: "24/7 customer service",
      stat: "< 5 min response",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: Award,
      title: "Premium Materials",
      description: "Only the best inks and papers",
      stat: "ISO certified",
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Process
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            From Idea to <span className="bg-gradient-accent bg-clip-text text-transparent">Delivery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our streamlined process ensures you get quality results fast
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {processSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={index} className="p-6 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform relative`}>
                  <Icon size={28} className="text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-gray-900 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                <div className="text-xs font-medium text-primary bg-primary/10 rounded-full px-3 py-1 inline-block">
                  {step.time}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Benefits Section */}
        <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">
              Why Businesses Choose <span className="bg-gradient-accent bg-clip-text text-transparent">ViveFastPrint</span>
            </h3>
            <p className="text-lg text-muted-foreground">
              We're not just fast - we're better in every way
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="text-center">
                  <div className={`w-16 h-16 rounded-2xl ${benefit.color} flex items-center justify-center mb-4 mx-auto`}>
                    <Icon size={28} />
                  </div>
                  <h4 className="font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{benefit.description}</p>
                  <div className="text-lg font-bold text-primary">{benefit.stat}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="mt-16 bg-gradient-accent rounded-2xl p-8 text-white text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Satisfied Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">2,000+</div>
              <div className="text-sm opacity-90">Projects Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">4.8★</div>
              <div className="text-sm opacity-90">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessInfographic;
