import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmed Al Mansouri",
      role: "CEO, Tech Startup",
      content: "PrintVerse transformed our brand identity with exceptional business cards and promotional materials. The quality is unmatched, and delivery was incredibly fast!",
      rating: 5,
      initials: "AM",
    },
    {
      name: "Sarah Johnson",
      role: "Event Manager",
      content: "We ordered 500 custom t-shirts for our corporate event. The print quality was outstanding, and their team provided excellent design support. Highly recommended!",
      rating: 5,
      initials: "SJ",
    },
    {
      name: "Mohammed Hassan",
      role: "Restaurant Owner",
      content: "From menus to signage, PrintVerse handles all our printing needs. Their attention to detail and customer service is what keeps us coming back.",
      rating: 5,
      initials: "MH",
    },
    {
      name: "Emily Roberts",
      role: "Marketing Director",
      content: "The large format banners for our campaign were perfect. Vibrant colors, durable materials, and delivered ahead of schedule. Couldn't ask for more!",
      rating: 5,
      initials: "ER",
    },
    {
      name: "Khalid Abdullah",
      role: "Small Business Owner",
      content: "As a startup, budget matters. PrintVerse gave us premium quality at competitive prices. The bulk discounts are a lifesaver for our growing business.",
      rating: 5,
      initials: "KA",
    },
    {
      name: "Lisa Chen",
      role: "Author",
      content: "Published my first book with PrintVerse. The binding, paper quality, and color accuracy exceeded my expectations. They made my dream a reality!",
      rating: 5,
      initials: "LC",
    },
  ];

  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Loved by
            <span className="bg-gradient-accent bg-clip-text text-transparent"> 500+ Clients</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it – hear what our satisfied customers have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in relative overflow-hidden group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote icon background */}
              <Quote className="absolute -top-2 -right-2 w-24 h-24 text-secondary/5 group-hover:text-secondary/10 transition-colors" />

              <div className="relative">
                {/* Rating */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-3">
                  <Avatar className="border-2 border-gradient-accent">
                    <AvatarFallback className="bg-gradient-accent text-white font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
