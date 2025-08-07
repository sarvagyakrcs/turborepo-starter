"use server"
import Navbar from "@/components/global/nav-bar";
import Banners from "@/components/pages/landing-page/banners";
import ProductGrid from "@/components/pages/landing-page/product-grid";
import { auth } from "@workspace/auth/src/auth";
import { headers } from "next/headers";

export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers()
  })
  return (
    <div className="min-h-screen">
      <Navbar user={session?.user ?? null} />
      <div className="mt-[50px]">
        <Banners />
        <ProductGrid />
      </div>
    </div>
  );
}