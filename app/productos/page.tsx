import Navigation from "@/components/Navigation";
import ProductGrid from "@/components/ProductGrid";
import Footer from "@/components/Footer";

export default function ProductosPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <ProductGrid />
      </div>
      <Footer />
    </div>
  );
}
