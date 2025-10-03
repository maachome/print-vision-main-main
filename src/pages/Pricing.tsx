import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Pricing = () => {
  return (
    <>
      <Navbar />
      <main>
        <section className="pt-32 pb-20 bg-gradient-hero">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-accent bg-clip-text text-transparent">Pricing</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Transparent, competitive pricing for all services
              </p>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <p className="text-lg text-muted-foreground">Pricing calculator coming soon.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Pricing;
