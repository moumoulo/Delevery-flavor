import { useState } from "react";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "orders", label: "Order History" },
  { id: "payment", label: "Payment" },
];

export default function Account() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#4CAF50] text-white py-4">
        <h1 className="text-3xl font-semibold text-center">Account</h1>
      </header>

      <nav className="bg-white shadow-sm" aria-label="Account sections">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-4">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={activeTab === tab.id}
              className={`py-3 px-2 font-medium text-sm border-b-2 ${
                activeTab === tab.id
                  ? "border-[#4CAF50] text-[#4CAF50]"
                  : "border-transparent text-gray-700 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {activeTab === "profile" && (
          <section className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-medium mb-2 text-[#4CAF50]">Profile</h2>
            <p className="text-gray-700">
              Sign-in is not connected in this prototype yet, so there is no
              profile to show. The API already exposes register/login
              endpoints (see <code>server/index.js</code>); wiring this page
              to them is a next step.
            </p>
          </section>
        )}
        {activeTab === "orders" && (
          <section className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-medium mb-2 text-[#4CAF50]">
              Order History
            </h2>
            <p className="text-gray-700">
              No orders yet. Order history will appear here once ordering is
              connected end to end.
            </p>
          </section>
        )}
        {activeTab === "payment" && (
          <section className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-medium mb-2 text-[#4CAF50]">Payment</h2>
            <p className="text-gray-700">
              Payment is cash on delivery for now. This app does not collect
              or store card details; card payment would only be added through
              a certified payment provider.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}
