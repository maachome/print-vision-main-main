import { Truck, Clock, MapPin, Shield, Phone, CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";

const DeliveryInfo = () => {
  const deliveryOptions = [
    {
      icon: Truck,
      title: "Standard Delivery",
      description: "Free delivery across UAE within 2-3 business days. Track your order every step of the way.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Clock,
      title: "Express Service",
      description: "Same-day delivery available in Dubai for orders placed before 12 PM. Additional charges apply.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: MapPin,
      title: "Nationwide Coverage",
      description: "Delivery to all major cities across UAE including Abu Dhabi, Sharjah, Ajman, and more.",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Shield,
      title: "Secure Packaging",
      description: "All orders are carefully packaged to ensure safe delivery with no damage during transit.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Phone,
      title: "Real-Time Updates",
      description: "Receive SMS and email notifications at every stage of the delivery process.",
      color: "from-teal-500 to-cyan-500",
    },
    {
      icon: CreditCard,
      title: "Flexible Payment",
      description: "Pay on delivery or in advance. Multiple payment options including cash, card, and bank transfer.",
      color: "from-indigo-500 to-blue-500",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Delivery Information
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Fast & Reliable
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Delivery</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We ensure your prints reach you on time, every time, with our efficient delivery network across UAE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {deliveryOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${option.color} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform`}>
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{option.title}</h3>
                <p className="text-muted-foreground">{option.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Delivery Timeline */}
        <div className="max-w-4xl mx-auto mt-20 p-8 bg-muted/30 rounded-2xl animate-fade-in">
          <h3 className="text-2xl font-bold mb-6 text-center">Delivery Timeline</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-background rounded-xl shadow-sm">
              <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">24 HOURS</div>
              <div className="text-muted-foreground">Express Service (Dubai only)</div>
            </div>
            <div className="text-center p-6 bg-background rounded-xl shadow-sm">
              <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">2-3 DAYS</div>
              <div className="text-muted-foreground">Standard Delivery (All UAE)</div>
            </div>
            <div className="text-center p-6 bg-background rounded-xl shadow-sm">
              <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">5-7 DAYS</div>
              <div className="text-muted-foreground">Remote Areas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryInfo;