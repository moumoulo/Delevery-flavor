const inputClass =
  "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#4CAF50] focus:border-[#4CAF50]";
const labelClass = "block text-sm font-medium text-gray-700 mb-1";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="bg-[#4CAF50] text-white p-6">
          <h1 className="text-3xl font-bold">Checkout</h1>
        </div>
        <div className="p-6">
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Payment</h2>
            <div className="bg-green-50 border border-green-200 rounded-md p-4">
              <p className="font-medium text-gray-800">Cash on delivery</p>
              <p className="text-sm text-gray-600 mt-1">
                You pay in cash when your order arrives. This app does not
                collect card details; card payment would only
                ever be added through a certified payment provider.
              </p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Delivery Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className={labelClass}>Full Name</label>
                <input type="text" id="fullName" autoComplete="name" className={inputClass} placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>Phone</label>
                <input type="tel" id="phone" autoComplete="tel" className={inputClass} placeholder="05 / 06 / 07 …" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="address" className={labelClass}>Address</label>
                <input type="text" id="address" autoComplete="street-address" className={inputClass} placeholder="Street, building, landmark" />
              </div>
              <div>
                <label htmlFor="city" className={labelClass}>City / Commune</label>
                <input type="text" id="city" autoComplete="address-level2" className={inputClass} placeholder="Commune" />
              </div>
              <div>
                <label htmlFor="wilaya" className={labelClass}>Wilaya</label>
                <input type="text" id="wilaya" autoComplete="address-level1" className={inputClass} placeholder="Wilaya" />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
            <div className="bg-gray-50 p-4 rounded-md">
              <p className="text-sm text-gray-600">
                Totals will be calculated from your cart once ordering is
                connected. The server recomputes prices from its own menu, so
                the amount you pay on delivery always matches the order.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <button
              type="button"
              disabled
              className="bg-gray-300 text-gray-600 px-6 py-3 rounded-md cursor-not-allowed"
            >
              Place Order (coming soon)
            </button>
            <p className="text-xs text-gray-500">
              Ordering is not connected end to end in this prototype yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
