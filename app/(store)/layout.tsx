import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import CartDrawer from "@/components/CartDrawer"
import { CartProvider } from "@/context/CartContext"

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <Navbar />
      <main className="flex-1 pt-[72px]">{children}</main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
