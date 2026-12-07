import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';
import CategoryFilter from '../Components/Products/CategoryFilter';
import { useCartStore } from '../Store/UseCartStore';
import type { Product } from '../Types/Product';

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [rawProducts, setRawProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  const addToCart = useCartStore((state) => state.addToCart);
  const isLoadingCategories = false;

  useEffect(() => {
    let active = true;

    fetch('https://dummyjson.com/products?limit=0')
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data?.products) ? data.products : [];
        setRawProducts(list);
      })
      .catch(() => {
        if (!active) return;
        setRawProducts([]);
      })
      .finally(() => {
        if (!active) return;
        setIsLoadingProducts(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const products: Product[] = [];

  for (const item of rawProducts) {
    if (!item) continue;
    const idKey = item.id !== undefined ? String(item.id) : '';
    const titleKey = (item.title || '').trim().toLowerCase();

    if ((idKey && seenIds.has(idKey)) || (titleKey && seenTitles.has(titleKey))) {
      continue;
    }

    if (idKey) seenIds.add(idKey);
    if (titleKey) seenTitles.add(titleKey);
    products.push(item);
  }

  const seenCategories = new Set<string>();
  const categories: string[] = [];

  for (const item of products) {
    const name = (item.category || '').trim();
    if (!name) continue;
    const key = name.toLowerCase();
    if (!seenCategories.has(key)) {
      seenCategories.add(key);
      categories.push(name);
    }
  }

  const filteredProducts = products
    .filter((item) => {
      const matchesCategory =
        !selectedCategory ||
        item.category?.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !searchQuery.trim() ||
        item.title?.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .slice(0, 20);

  return (
    <div className="min-h-screen bg-[#f5f7f6] text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5">
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            Product Catalog
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            Browse items, filter by category, and add to your cart.
          </p>
        </div>

        <div className="mb-6 flex flex-row items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="h-9 w-full rounded-md border border-slate-200 bg-white pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#157366] focus:outline-none"
            />
          </div>

          <div className="w-40 sm:w-44 shrink-0">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              isLoading={isLoadingCategories}
            />
          </div>
        </div>

        {isLoadingProducts ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 20 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 animate-pulse rounded-lg border border-slate-200/70 bg-white p-3"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-lg border border-slate-200/70 bg-white py-12 text-center text-xs text-slate-500">
            No products match your search or category filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => {
              const imgSrc = product.thumbnail || product.images?.[0] || '';
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200/70 bg-white p-3 transition hover:border-slate-300"
                >
                  <div>
                    <Link
                      to={`/products/${product.id}`}
                      className="mb-3 flex h-36 w-full items-center justify-center overflow-hidden rounded-md bg-[#eef1f0]"
                    >
                      {imgSrc && (
                        <img
                          src={imgSrc}
                          alt={product.title}
                          className="h-full w-full object-contain p-2"
                        />
                      )}
                    </Link>

                    <p className="text-[10px] font-medium capitalize text-indigo-500">
                      {product.category?.replace(/-/g, ' ')}
                    </p>

                    <h2 className="mt-0.5 line-clamp-1 text-xs font-semibold text-slate-800">
                      {product.title}
                    </h2>
                  </div>

                  <div className="mt-2.5">
                    <p className="mb-2.5 text-xs font-bold text-slate-900">
                      ${Number(product.price).toFixed(2)}
                    </p>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-md bg-[#157366] px-3 text-xs font-medium text-white transition hover:bg-[#115e53] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}