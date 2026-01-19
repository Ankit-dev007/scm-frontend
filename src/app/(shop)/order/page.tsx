'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '../../../lib/api';

function OrderForm() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('productId');
  const router = useRouter();

  const [formData, setFormData] = useState({
    customerName: '',
    mobileNumber: '',
    address: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId) {
        alert('No product selected');
        return;
    }

    setStatus('submitting');
    try {
      await api.post('/orders', {
        ...formData,
        productId,
      });
      setStatus('success');
      setTimeout(() => {
        router.push('/');
      }, 3000);
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  if (status === 'success') {
      return (
          <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed Successfully!</h2>
              <p className="text-gray-600">We will contact you shortly to confirm your order.</p>
              <p className="text-sm text-gray-500 mt-4">Redirecting to home...</p>
          </div>
      );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md border border-gray-100">
      <h1 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">Place Your Order</h1>
      
      {status === 'error' && (
          <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">
              Failed to place order. Please try again or contact us directly.
          </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            id="customerName"
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gold focus:ring-gold sm:text-sm p-2 border"
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700">Mobile Number</label>
          <input
            type="tel"
            id="mobileNumber"
            required
            pattern="[0-9]{10}"
            title="10 digit mobile number"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gold focus:ring-gold sm:text-sm p-2 border"
            value={formData.mobileNumber}
            onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">Delivery Address</label>
          <textarea
            id="address"
            required
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-gold focus:ring-gold sm:text-sm p-2 border"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        {!productId && (
            <p className="text-red-500 text-sm">Error: No product selected.</p>
        )}

        <button
          type="submit"
          disabled={status === 'submitting' || !productId}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gold hover:bg-gold-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold disabled:opacity-50 transition-colors"
        >
          {status === 'submitting' ? 'Placing Order...' : 'Confirm Order'}
        </button>
      </form>
    </div>
  );
}

export default function OrderPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4">
            <Suspense fallback={<div className="text-center">Loading form...</div>}>
                <OrderForm />
            </Suspense>
        </div>
    );
}
