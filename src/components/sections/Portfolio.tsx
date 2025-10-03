import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import customApparelImg from "@/assets/services/custom-apparel.jpg";
import promotionalItemsImg from "@/assets/services/promotional-items.jpg";
import businessEssentialsImg from "@/assets/services/business-essentials.jpg";
import largeFormatImg from "@/assets/services/large-format.jpg";
import publishingImg from "@/assets/services/publishing.jpg";
import stickersLabelsImg from "@/assets/services/stickers-labels.jpg";

const Portfolio = () => {
  const portfolioItems = [
    {
      image: customApparelImg,
      title: "Corporate T-Shirt Campaign",
      category: "Custom Apparel",
      description: "500+ branded t-shirts for tech startup launch event",
    },
    {
      image: promotionalItemsImg,
      title: "Brand Merchandise Kit",
      category: "Promotional Items",
      description: "Complete merchandise package for business conference",
    },
    {
      image: businessEssentialsImg,
      title: "Professional Stationery Suite",
      category: "Business Essentials",
      description: "Premium business cards and letterheads for law firm",
    },
    {
      image: largeFormatImg,
      title: "Billboard Advertisement",
      category: "Large Format",
      description: "High-impact outdoor advertising for retail brand",
    },
    {
      image: publishingImg,
      title: "Company Magazine",
      category: "Publishing",
      description: "Quarterly publication with premium binding and finish",
    },
    {
      image: stickersLabelsImg,
      title: "Product Label Collection",
      category: "Stickers & Labels",
      description: "Custom labels for organic food brand launch",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            Our Work
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Recent Projects &
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how we've helped businesses and individuals bring their visions to life with premium quality printing.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {portfolioItems.map((item, index) => (
            <Card
              key={index}
              className="overflow-hidden group cursor-pointer hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-secondary/90 text-secondary-foreground text-xs font-medium rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in">
          <Link to="/portfolio">
            <Button size="lg" variant="outline" className="group">
              View Full Portfolio
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
