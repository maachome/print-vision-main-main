import { Check, X, Clock, Award, Zap, FileText, Truck, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const Comparison = () => {
  const comparisonData = [
    {
      feature: "Turnaround Time",
      viveFast: "Same Day - 48 Hours",
      competitors: "3-7 Business Days",
      icon: Clock,
      viveFastColor: "text-green-600",
      competitorColor: "text-red-500"
    },
    {
      feature: "File Format Support",
      viveFast: "All Formats + Free Conversion",
      competitors: "Limited Formats Only",
      icon: FileText,
      viveFastColor: "text-green-600",
      competitorColor: "text-orange-500"
    },
    {
      feature: "Customer Support",
      viveFast: "24/7 WhatsApp & Live Chat",
      competitors: "Business Hours Only",
      icon: Award,
      viveFastColor: "text-green-600",
      competitorColor: "text-orange-500"
    },
    {
      feature: "Design Services",
      viveFast: "Free Design Consultation",
      competitors: "Extra Charges Apply",
      icon: Zap,
      viveFastColor: "text-green-600",
      competitorColor: "text-red-500"
    },
    {
      feature: "Quality Guarantee",
      viveFast: "100% Satisfaction Guaranteed",
      competitors: "Limited Warranty",
      icon: Shield,
      viveFastColor: "text-green-600",
      competitorColor: "text-orange-500"
    },
    {
      feature: "Delivery Options",
      viveFast: "Free Delivery Across UAE",
      competitors: "Limited Areas Only",
      icon: Truck,
      viveFastColor: "text-green-600",
      competitorColor: "text-red-500"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Why Choose ViveFastPrint
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            We're <span className="bg-gradient-accent bg-clip-text text-transparent">Different</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            See how we compare to traditional printing services in the UAE
          </p>
        </div>

        {/* Comparison Table */}
        <div className="max-w-6xl mx-auto">
          <Card className="overflow-hidden shadow-xl">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-primary to-secondary text-white">
                  <tr>
                    <th className="px-6 py-4 text-left font-semibold">Features</th>
                    <th className="px-6 py-4 text-center font-semibold">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                        <span>ViveFastPrint</span>
                      </div>
                    </th>
                    <th className="px-6 py-4 text-center font-semibold">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                        <span>Other Printers</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <tr key={index} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-accent flex items-center justify-center">
                              <Icon className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-medium text-gray-900">{item.feature}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center space-x-2">
                            <Check className="w-5 h-5 text-green-600" />
                            <span className={`font-medium ${item.viveFastColor}`}>
                              {item.viveFast}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center space-x-2">
                            <X className="w-5 h-5 text-red-500" />
                            <span className={`font-medium ${item.competitorColor}`}>
                              {item.competitors}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-4 bg-white rounded-2xl px-8 py-4 shadow-lg">
              <div className="text-left">
                <div className="text-sm text-gray-600">Ready to experience the difference?</div>
                <div className="text-lg font-bold text-gray-900">Get your quote in under 2 minutes</div>
              </div>
              <div className="flex items-center space-x-2 text-green-600">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Live Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
