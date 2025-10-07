import ClothingCustomizer from "@/components/ClothingCustomizer";
import Navigation from "@/components/Navigation";

export default function CustomizerPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ClothingCustomizer />
      </div>
    </div>
  );
}