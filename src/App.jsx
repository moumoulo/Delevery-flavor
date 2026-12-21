import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Search from "./pages/Search.jsx";
import StoreId from "./pages/StoreId.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import TrackOrderId from "./pages/TrackOrderId.jsx";
import Account from "./pages/Account.jsx";
import Support from "./pages/Support.jsx";
import NotFound from "./pages/NotFound.jsx";

const linkClass =
  "px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/10 hover:text-white transition whitespace-nowrap";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur bg-slate-950/80 border-b border-white/10">
        <nav className="max-w-6xl mx-auto flex items-center gap-2 px-4 py-3 overflow-x-auto">
          <Link to="/" className="font-bold text-base mr-2 whitespace-nowrap">
            Delivery Flavor
          </Link>
          <div className="flex gap-1 ml-auto">
            <Link to="/" className={linkClass}>Home</Link>
            <Link to="/search" className={linkClass}>Restaurants</Link>
            <Link to="/store/1" className={linkClass}>Restaurant</Link>
            <Link to="/cart" className={linkClass}>Cart</Link>
            <Link to="/checkout" className={linkClass}>Checkout</Link>
            <Link to="/track/demo-order" className={linkClass}>Tracking</Link>
            <Link to="/account" className={linkClass}>Account</Link>
            <Link to="/support" className={linkClass}>Help &amp; Support</Link>
          </div>
        </nav>
      </header>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/store/:id" element={<StoreId />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/track/:orderId" element={<TrackOrderId />} />
          <Route path="/account" element={<Account />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
        © 2026 Delivery Flavor — prototype under development
      </footer>
    </div>
  );
}
