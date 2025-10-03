import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroProductsImg from "@/assets/hero-products.jpg";
import businessCardImg from "@/assets/images/business-card.png";
import tShirtImg from "@/assets/images/t-shirt.png";
import stickerImg from "@/assets/images/sticker.png";
import flyerImg from "@/assets/images/flyer.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        
        {/* Magical futuristic elements */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-secondary rounded-full animate-ping" />
        <div className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-accent rounded-full animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-1 h-1 bg-secondary rounded-full animate-ping" style={{ animationDelay: "1.5s" }} />
        
        {/* Futuristic grid lines */}
        <div className="absolute inset-0 opacity-10" style={{ 
          backgroundImage: `radial-gradient(circle at 10% 20%, hsl(193, 95%, 68%) 0.5px, transparent 1px),
                            radial-gradient(circle at 90% 80%, hsl(280, 85%, 65%) 0.5px, transparent 1px)` ,
          backgroundSize: '30px 30px'
        }} />
        
        {/* Glowing orbs */}
        <div className="absolute top-1/5 right-1/5 w-8 h-8 bg-accent/30 rounded-full blur-xl animate-float" style={{ animationDelay: "0.5s" }} />
        <div className="absolute bottom-1/5 left-1/5 w-12 h-12 bg-secondary/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "2.5s" }} />
      </div>

      {/* Floating printed materials */}
      <div className="absolute inset-0 overflow-visible pointer-events-none">
        {/* Business cards floating on left border - 3x size on desktop, 1.5x on mobile */}
        <div className="absolute top-[20%] -left-[72px] w-[180px] h-[108px] overflow-hidden animate-float opacity-70 md:opacity-100 md:-left-[144px] md:w-[360px] md:h-[216px]" style={{ animationDelay: "0s" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent z-10 md:hidden"></div>
          <img 
            src={businessCardImg} 
            alt="Business Card"
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* T-shirt floating on right border - 3x size on desktop, 1.5x on mobile */}
        <div className="absolute top-[25%] -right-[72px] w-[180px] h-[180px] overflow-hidden animate-float opacity-70 md:opacity-100 md:-right-[144px] md:w-[360px] md:h-[360px]" style={{ animationDelay: "1.5s" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30 z-10 md:hidden"></div>
          <img 
            src={tShirtImg} 
            alt="Custom T-Shirt"
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Sticker floating on left border - 3x size on desktop, 1.5x on mobile */}
        <div className="absolute top-[40%] -left-[64.8px] w-[162px] h-[162px] overflow-hidden animate-float opacity-70 md:opacity-100 md:-left-[129.6px] md:w-[324px] md:h-[324px]" style={{ animationDelay: "3s" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-background/30 to-transparent z-10 md:hidden"></div>
          <img 
            src={stickerImg} 
            alt="Sticker"
            className="w-full h-full object-contain"
          />
        </div>
        
        {/* Flyer floating on right border - 3x size on desktop, 1.5x on mobile */}
        <div className="absolute top-[10%] -right-[57.6px] w-[144px] h-[144px] overflow-hidden animate-float opacity-70 md:opacity-100 md:-right-[115.2px] md:w-[288px] md:h-[288px]" style={{ animationDelay: "4s" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/30 z-10 md:hidden"></div>
          <img 
            src={flyerImg} 
            alt="Flyer"
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 pt-32 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-accent text-white px-6 py-2 rounded-full mb-8 animate-fade-in shadow-lg">
            <Sparkles size={16} />
            <span className="text-sm font-medium">Fast & Reliable Printing Service</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Fast Print
            </span>
            <br />
            <span className="text-foreground">Quality Results</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Fast, reliable printing services for businesses and individuals. From custom t-shirts to large-format banners – we deliver quality results quickly with state-of-the-art technology.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-accent text-white hover:shadow-glow text-lg px-8 py-6 group">
                Get Instant Quote
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2">
                Explore Services
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: "0.6s" }}>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">2K+</div>
              <div className="text-sm text-muted-foreground">Orders Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">4.8★</div>
              <div className="text-sm text-muted-foreground">Customer Rating</div>
            </div>
          </div>

          {/* Product Showcase Image */}
          <div className="mt-16 animate-fade-in" style={{ animationDelay: "0.8s" }}>
            <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={heroProductsImg} 
                alt="ViveFastPrint UAE printing services showcase"
                className="w-full h-auto"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      
      {/* Brand name and contact information */}
      {/* <div className="absolute bottom-4 left-4 text-sm text-muted-foreground hidden md:block">
        <div className="font-bold text-foreground">ViveFastPrint</div>
        <div>vivefastprint@gmail.com</div>
        <div>+971 501045892</div>
      </div> */}
{/*       
      <div className="absolute bottom-4 right-4 text-sm text-muted-foreground hidden md:block">
        <div>Dubai</div>
        <div>UAE</div>
      </div> */}
    </section>
  );
};

export default Hero;
