import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                About <span className="bg-gradient-accent bg-clip-text text-transparent">PrintVerse</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Your trusted printing partner in UAE
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-lg text-muted-foreground mb-6">
                PrintVerse is UAE's leading printing service provider, dedicated to delivering premium quality prints with exceptional customer service.
              </p>
              <p className="text-lg text-muted-foreground">
                Our mission is to make professional printing accessible, affordable, and hassle-free for businesses and individuals across the UAE.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;
