import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import { useMutation } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, Loader2, ShoppingBag } from 'lucide-react';
import { createOrder } from '../Api/OrdersApi';
import { checkoutSchema } from '../Schemas/CheckoutSchema';
import { useCartStore } from '../Store/UseCartStore';
import type { OrderPayload, OrderResponse } from '../Types/Order';

interface CheckoutFormValues {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const clearCart = useCartStore((state) => state.clearCart);

  const [orderConfirmation, setOrderConfirmation] = useState<OrderResponse | null>(null);

  const subtotal = getSubtotal();

  const mutation = useMutation<OrderResponse, Error, OrderPayload>({
    mutationFn: createOrder,
    onSuccess: (data) => {
      setOrderConfirmation(data);
      clearCart();
    },
  });

  const formik = useFormik<CheckoutFormValues>({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
    },
    validationSchema: checkoutSchema,
    onSubmit: (values) => {
      if (items.length === 0) return;

      const payload: OrderPayload = {
        customer: {
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          address: values.address.trim(),
        },
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          title: product.title,
          price: product.price,
          quantity,
        })),
        totalAmount: subtotal,
      };

      mutation.mutate(payload);
    },
  });

  
  if (orderConfirmation) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-xs">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="mt-4 text-2xl font-bold text-slate-900">
            Order Confirmed!
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {orderConfirmation.message || 'Thank you for shopping with QuickStore.'}
          </p>

          <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
            <p>
              <span className="font-semibold">Order ID:</span>{' '}
              <span className="font-mono text-emerald-700">
                {orderConfirmation.orderId}
              </span>
            </p>
            <p className="mt-1">
              <span className="font-semibold">Status:</span> {orderConfirmation.status}
            </p>
          </div>

          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 
            py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
          <ShoppingBag className="mx-auto h-12 w-12 text-slate-400" />
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Your cart is empty
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Add products to your cart before proceeding to checkout.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm 
            font-semibold text-white transition hover:bg-emerald-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Products</span>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition
           hover:text-emerald-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Products</span>
        </Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Shipping & Customer Form */}
        <section className="lg:col-span-7">
          <form
            onSubmit={formik.handleSubmit}
            noValidate
            className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              Customer Information
            </h2>

            {mutation.isError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700">
                {mutation.error?.message || 'Failed to submit order. Please try again.'}
              </div>
            )}

            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700"
              >
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                placeholder="Hadeer Emad"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
              />
              {formik.touched.name && formik.errors.name && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {formik.errors.name}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                placeholder="hadeer@example.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm
                 text-slate-900 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-700"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.phone}
                placeholder="01012345678"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900
                 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {formik.errors.phone}
                </p>
              )}
            </div>

            
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-slate-700"
              >
                Shipping Address
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.address}
                placeholder="Street, building, floor, and area..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900
                 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 focus:outline-none"
              />
              {formik.touched.address && formik.errors.address && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {formik.errors.address}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={mutation.isPending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg
               bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400 cursor-pointer"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Placing Order...</span>
                </>
              ) : (
                <span>Place Order (${subtotal.toFixed(2)})</span>
              )}
            </button>
          </form>
        </section>

        
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>

            <ul className="mt-4 divide-y divide-slate-200">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                    />
                    <div>
                      <p className="line-clamp-1 text-sm font-medium text-slate-900">
                        {product.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        ${product.price.toFixed(2)} × {quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-slate-800">
                    ${(product.price * quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Shipping</span>
                <span className="font-medium text-emerald-700">Free</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-bold
               text-slate-900">
                <span>Total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}