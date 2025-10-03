import { Shirt, Coffee, CreditCard, Image, BookOpen, Tag, Building2, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import customApparelImg from "@/assets/services/custom-apparel.jpg";
import promotionalItemsImg from "@/assets/services/promotional-items.jpg";
import businessEssentialsImg from "@/assets/services/business-essentials.jpg";
import largeFormatImg from "@/assets/services/large-format.jpg";
import publishingImg from "@/assets/services/publishing.jpg";
import stickersLabelsImg from "@/assets/services/stickers-labels.jpg";
import signageImg from "@/assets/services/signage.jpg";
import specialProjectsImg from "@/assets/services/special-projects.jpg";

const Services = () => {
  const services = [
    {
      icon: Shirt,
      title: "Custom Apparel",
      description: "T-shirts, hoodies, uniforms with premium quality printing. Perfect for events, teams, and brands.",
      color: "from-blue-500 to-cyan-500",
      image: customApparelImg,
    },
    {
      icon: Coffee,
      title: "Promotional Items",
      description: "Mugs, pens, keychains, and more. Make your brand memorable with custom merchandise.",
      color: "from-purple-500 to-pink-500",
      image: promotionalItemsImg,
    },
    {
      icon: CreditCard,
      title: "Business Essentials",
      description: "Business cards, letterheads, envelopes. Professional stationery for your company.",
      color: "from-orange-500 to-red-500",
      image: businessEssentialsImg,
    },
    {
      icon: Image,
      title: "Large Format",
      description: "Banners, posters, billboards, vehicle wraps. High-impact visuals for maximum exposure.",
      color: "from-green-500 to-emerald-500",
      image: largeFormatImg,
    },
    {
      icon: BookOpen,
      title: "Publishing",
      description: "Books, magazines, catalogs, brochures. Professional binding and finishing options.",
      color: "from-indigo-500 to-blue-500",
      image: publishingImg,
    },
    {
      icon: Tag,
      title: "Stickers & Labels",
      description: "Custom stickers, product labels, packaging materials. Durable and vibrant colors.",
      color: "from-pink-500 to-rose-500",
      image: stickersLabelsImg,
    },
    {
      icon: Building2,
      title: "Signage Solutions",
      description: "Indoor & outdoor signage, directional signs, display boards for businesses.",
      color: "from-teal-500 to-cyan-500",
      image: signageImg,
    },
    {
      icon: Award,
      title: "Special Projects",
      description: "Certificates, invitations, photo prints. Premium quality for special occasions.",
      color: "from-amber-500 to-orange-500",
      image: specialProjectsImg,
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Print</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From small business cards to large billboards – we've got all your printing needs covered with state-of-the-art technology.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 cursor-pointer group animate-fade-in border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                </div>
                <div className="p-6">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform -mt-12 relative z-10 shadow-lg`}>
                    <Icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
