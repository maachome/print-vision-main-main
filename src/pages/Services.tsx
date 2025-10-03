import { ArrowRight, Clock, Shield, Truck, Palette, FileText, Users, Award, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Services = () => {
  const serviceCategories = [
    {
      title: "Business Printing",
      description: "Professional materials for your business",
      icon: Award,
      color: "from-blue-500 to-cyan-500",
      services: [
        { name: "Business Cards", price: "From 150 AED", turnaround: "24-48 hours", popular: true },
        { name: "Letterheads", price: "From 80 AED", turnaround: "24-48 hours" },
        { name: "Envelopes", price: "From 60 AED", turnaround: "24-48 hours" },
        { name: "Certificates", price: "From 25 AED", turnaround: "24-48 hours" },
        { name: "Presentation Folders", price: "From 120 AED", turnaround: "48-72 hours" }
      ]
    },
    {
      title: "Promotional Materials",
      description: "Marketing materials that make an impact",
      icon: Palette,
      color: "from-purple-500 to-pink-500",
      services: [
        { name: "Flyers & Brochures", price: "From 0.50 AED", turnaround: "24-48 hours", popular: true },
        { name: "Posters", price: "From 25 AED", turnaround: "24-48 hours" },
        { name: "Banners", price: "From 180 AED", turnaround: "48-72 hours" },
        { name: "Stickers & Labels", price: "From 0.30 AED", turnaround: "24-48 hours" },
        { name: "Calendars", price: "From 45 AED", turnaround: "48-72 hours" }
      ]
    },
    {
      title: "Custom Apparel",
      description: "Branded clothing and accessories",
      icon: Users,
      color: "from-green-500 to-emerald-500",
      services: [
        { name: "T-Shirts", price: "From 35 AED", turnaround: "24-48 hours", popular: true },
        { name: "Hoodies", price: "From 85 AED", turnaround: "48-72 hours" },
        { name: "Caps & Hats", price: "From 45 AED", turnaround: "48-72 hours" },
        { name: "Bags & Totes", price: "From 25 AED", turnaround: "48-72 hours" },
        { name: "Uniforms", price: "From 65 AED", turnaround: "72-96 hours" }
      ]
    },
    {
      title: "Large Format",
      description: "Big impact for big spaces",
      icon: FileText,
      color: "from-orange-500 to-red-500",
      services: [
        { name: "Roll-up Banners", price: "From 280 AED", turnaround: "48-72 hours", popular: true },
        { name: "Backdrop Banners", price: "From 450 AED", turnaround: "72-96 hours" },
        { name: "Vehicle Wraps", price: "From 1,200 AED", turnaround: "5-7 days" },
        { name: "Window Graphics", price: "From 180 AED", turnaround: "48-72 hours" },
        { name: "Canvas Prints", price: "From 120 AED", turnaround: "48-72 hours" }
      ]
    }
  ];

  const features = [
    {
      icon: Clock,
      title: "Fast Turnaround",
      description: "Same-day service available for urgent orders"
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "100% satisfaction guarantee on all products"
    },
    {
      icon: Truck,
      title: "Free Delivery",
      description: "Complimentary delivery across all UAE"
    },
    {
      icon: Palette,
      title: "Free Design",
      description: "Complimentary design consultation and file preparation"
    }
  ];

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Our <span className="bg-gradient-accent bg-clip-text text-transparent">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive printing solutions with fast turnaround and premium quality
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-accent text-white hover:shadow-glow">
                    Get Instant Quote
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/portfolio">
                  <Button size="lg" variant="outline">
                    View Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Service Categories */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
                Our Services
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Everything You Need to <span className="bg-gradient-accent bg-clip-text text-transparent">Print</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From business cards to large format banners, we've got all your printing needs covered
              </p>
            </div>

            <div className="space-y-16">
              {serviceCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div key={index}>
                    <div className="flex items-center space-x-4 mb-8">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                        <Icon size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold">{category.title}</h3>
                        <p className="text-lg text-muted-foreground">{category.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {category.services.map((service, serviceIndex) => (
                        <Card key={serviceIndex} className={`p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-2 ${service.popular ? 'ring-2 ring-accent' : ''}`}>
                          {service.popular && (
                            <Badge className="mb-4 bg-gradient-accent text-white">
                              Most Popular
                            </Badge>
                          )}
                          <h4 className="text-xl font-semibold mb-2">{service.name}</h4>
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Price:</span>
                              <span className="font-semibold text-primary">{service.price}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Turnaround:</span>
                              <span className="text-sm font-medium">{service.turnaround}</span>
                            </div>
                          </div>
                          <Button className="w-full" variant={service.popular ? "default" : "outline"}>
                            Get Quote
                          </Button>
                        </Card>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Why Choose <span className="bg-gradient-accent bg-clip-text text-transparent">ViveFastPrint</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We combine cutting-edge technology with exceptional service to deliver results that exceed expectations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="p-8 text-center group hover:shadow-elevated transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-accent flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Start Your <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Project?</span>
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Get an instant quote and experience the fastest printing service in UAE
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                    Get Free Quote
                    <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
                <Link to="/portfolio">
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    View Portfolio
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Services;
