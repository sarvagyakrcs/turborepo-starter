import Navbar from "@/components/global/nav-bar";
import Banners from "@/components/pages/landing-page/banners";
import ProductGrid from "@/components/pages/landing-page/product-grid";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="mt-[50px]">
        <Banners />
        <ProductGrid />
      </div>
    </div>
  );
}