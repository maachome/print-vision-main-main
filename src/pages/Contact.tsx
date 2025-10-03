import { Mail, Phone, MapPin, CheckCircle, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useState } from "react";
import { sendContactEmail, ContactFormData } from "@/lib/email";

const Contact = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('error');
      setErrorMessage('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await sendContactEmail(formData);
      
      if (result.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Get In <span className="bg-gradient-accent bg-clip-text text-transparent">Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Ready to start your printing project? Contact us today!
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                
                {/* Success Message */}
                {submitStatus === 'success' && (
                  <Alert className="mb-6 border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Thank you for your message! We'll get back to you within 24 hours.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Error Message */}
                {submitStatus === 'error' && (
                  <Alert className="mb-6 border-red-200 bg-red-50">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      {errorMessage}
                    </AlertDescription>
                  </Alert>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name *" 
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <Input 
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email *" 
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <Input 
                      name="phone"
                      type="tel" 
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Phone Number"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <Textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project... *" 
                      rows={6}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-accent text-white hover:shadow-glow"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card>

              {/* Contact Info */}
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                
                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center flex-shrink-0">
                      <Phone className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+971 4 123 4567</p>
                      <p className="text-sm text-muted-foreground">Mon-Sat, 9AM-6PM</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center flex-shrink-0">
                      <Mail className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">info@vivefastprint.com</p>
                      <p className="text-sm text-muted-foreground">We'll respond within 24hrs</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-accent flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-white" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">Dubai, United Arab Emirates</p>
                      <p className="text-sm text-muted-foreground">Visit by appointment</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4">
                  About <span className="bg-gradient-accent bg-clip-text text-transparent">ViveFastPrint</span>
                </h2>
                <p className="text-xl text-muted-foreground">
                  Your trusted partner for fast, reliable printing solutions in the UAE
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Our Story */}
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Our Story</h3>
                  <p className="text-muted-foreground mb-4">
                    ViveFastPrint was founded with a simple mission: to deliver high-quality printing services 
                    at lightning speed without compromising on quality. We understand that in today's fast-paced 
                    business environment, time is money, and every project matters.
                  </p>
                  <p className="text-muted-foreground">
                    Based in Dubai, UAE, we serve businesses and individuals across the Emirates with our 
                    state-of-the-art printing equipment and experienced team of professionals.
                  </p>
                </Card>

                {/* Our Mission */}
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground mb-4">
                    To revolutionize the printing industry in the UAE by providing fast, reliable, and 
                    affordable printing solutions that help our clients achieve their goals efficiently.
                  </p>
                  <p className="text-muted-foreground">
                    We believe that quality printing shouldn't take weeks. That's why we've built our 
                    entire operation around speed, precision, and customer satisfaction.
                  </p>
                </Card>

                {/* Why Choose Us */}
                <Card className="p-8 md:col-span-2">
                  <h3 className="text-2xl font-bold mb-6">Why Choose ViveFastPrint?</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">⚡</span>
                      </div>
                      <h4 className="font-semibold mb-2">Lightning Fast</h4>
                      <p className="text-sm text-muted-foreground">
                        Same-day and next-day delivery options for urgent projects
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">🏆</span>
                      </div>
                      <h4 className="font-semibold mb-2">Premium Quality</h4>
                      <p className="text-sm text-muted-foreground">
                        State-of-the-art equipment and premium materials for outstanding results
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-xl">💰</span>
                      </div>
                      <h4 className="font-semibold mb-2">Competitive Prices</h4>
                      <p className="text-sm text-muted-foreground">
                        Transparent pricing with no hidden fees and bulk discounts available
                      </p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Company Values */}
              <div className="mt-12">
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-center">Our Values</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center">
                      <h4 className="font-semibold mb-2">Speed</h4>
                      <p className="text-sm text-muted-foreground">
                        We deliver results quickly without compromising quality
                      </p>
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2">Reliability</h4>
                      <p className="text-sm text-muted-foreground">
                        Consistent delivery times and dependable service every time
                      </p>
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2">Innovation</h4>
                      <p className="text-sm text-muted-foreground">
                        Latest technology and techniques for superior printing results
                      </p>
                    </div>
                    <div className="text-center">
                      <h4 className="font-semibold mb-2">Customer Focus</h4>
                      <p className="text-sm text-muted-foreground">
                        Your success is our success - we're here to help you grow
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
