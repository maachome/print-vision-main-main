import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/ui/logo";

const Footer = () => {
  const services = [
    "T-Shirt Printing",
    "Mug Printing",
    "Business Cards",
    "Banners & Posters",
    "Book Printing",
    "Stickers & Labels",
  ];

  const company = [
    { name: "About Us", path: "/about" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-gradient-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <Logo size="lg" className="text-white" />
            </div>
            <p className="text-primary-foreground/80 mb-6">
              Leading printing service in UAE. Premium quality, fast delivery, competitive prices.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-accent flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-accent flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-accent flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-accent flex items-center justify-center transition-all duration-300 hover:scale-110">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-primary-foreground/80 hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-primary-foreground/80 hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">+971 4 123 4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={20} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">info@vivefastprint.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-secondary mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">Dubai, United Arab Emirates</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 ViveFastPrint UAE. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
