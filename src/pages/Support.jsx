import { useState } from "react";

const FAQS = [
  {
    question: "How do I place an order?",
    answer:
      "Ordering is not connected end to end in this prototype yet. The planned flow is: pick a restaurant, add dishes to the cart, confirm your address, and pay cash on delivery.",
  },
  {
    question: "How do I pay?",
    answer:
      "Cash on delivery. The app never asks for your card number; card payment would only be added through a certified payment provider.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once ordering is live, the tracking page will show your order status. Live GPS tracking is not available yet.",
  },
  {
    question: "Something is wrong with my order. What do I do?",
    answer:
      "Contact details for support are not configured yet. They will be published here before any public launch.",
  },
];

export default function Support() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Help &amp; Support</h1>
        <p className="text-gray-600">Answers to common questions.</p>
      </header>

      <main className="max-w-3xl mx-auto space-y-3">
        {FAQS.map((faq, index) => {
          const open = openIndex === index;
          return (
            <section key={faq.question} className="bg-white rounded-lg shadow">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-gray-800"
              >
                {faq.question}
                <span aria-hidden="true" className="text-[#4CAF50] text-xl">
                  {open ? "−" : "+"}
                </span>
              </button>
              {open && (
                <p className="px-5 pb-5 text-sm text-gray-700">{faq.answer}</p>
              )}
            </section>
          );
        })}
      </main>
    </div>
  );
}
