import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../Store/UseCartStore';

export default function Navbar() {
  const totalItems = useCartStore((state) => state.getTotalItems());
  const openDrawer = useCartStore((state) => state.openDrawer);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="text-xl font-bold tracking-tight text-slate-900 transition hover:text-emerald-700"
        >
          QuickStore
        </Link>

        <button
          type="button"
          onClick={openDrawer}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-emerald-800 cursor-pointer"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Cart</span>
          <span className="rounded-full bg-emerald-950/30 px-2 py-0.5 text-xs font-semibold">
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  );
}