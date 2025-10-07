'use client';

import { useCart } from '@/context/CartContext';

export default function CheckoutPage() {
  const { cartItems, clearCart } = useCart();

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Checkout successful!');
    clearCart();
  };

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Checkout</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <p>{item.name} x {item.quantity}</p>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
            <div className="flex justify-between font-bold mt-2">
              <p>Total</p>
              <p>${totalPrice.toFixed(2)}</p>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="name" className="block mb-1">Name</label>
              <input type="text" id="name" className="w-full border rounded-lg p-2" required />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block mb-1">Email</label>
              <input type="email" id="email" className="w-full border rounded-lg p-2" required />
            </div>
            <div className="mb-4">
              <label htmlFor="address" className="block mb-1">Address</label>
              <input type="text" id="address" className="w-full border rounded-lg p-2" required />
            </div>
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg">
              Place Order
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
