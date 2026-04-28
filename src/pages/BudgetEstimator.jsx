import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function BudgetEstimator() {
  const [inputs, setInputs] = useState({
    flights: 500,
    stay: 700,
    food: 300,
    activities: 250,
    other: 100,
    travelers: 2,
  });

  const total =
    Number(inputs.flights || 0) +
    Number(inputs.stay || 0) +
    Number(inputs.food || 0) +
    Number(inputs.activities || 0) +
    Number(inputs.other || 0);

  const perPerson =
    inputs.travelers > 0 ? Math.round((total / inputs.travelers) * 100) / 100 : 0;

  function handleChange(e) {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-2">Budget Estimator</h1>
        <p className="text-sm text-gray-600 mb-6">
          Roughly estimate your trip costs and split them between travelers.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-5 space-y-4 text-xs">
            {["flights", "stay", "food", "activities", "other"].map((field) => (
              <div key={field}>
                <label className="block mb-1 text-gray-700 capitalize">
                  {field === "other" ? "Other (transport, visas, etc.)" : field}
                </label>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">$</span>
                  <input
                    type="number"
                    min="0"
                    name={field}
                    value={inputs[field]}
                    onChange={handleChange}
                    className="w-full px-2 py-1.5 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            ))}

            <div>
              <label className="block mb-1 text-gray-700">
                Number of travelers
              </label>
              <input
                type="number"
                min="1"
                name="travelers"
                value={inputs.travelers}
                onChange={handleChange}
                className="w-24 px-2 py-1.5 rounded-md border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 flex flex-col justify-between">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 mb-3">
                Estimate
              </h2>
              <p className="text-xs text-gray-600 mb-4">
                These numbers are only for planning. Actual costs may vary.
              </p>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total trip cost</span>
                  <span className="font-semibold text-gray-900">${total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Per person</span>
                  <span className="font-semibold text-gray-900">
                    ${perPerson}
                  </span>
                </div>
              </div>
            </div>

            <button className="mt-6 w-full bg-blue-600 text-white text-xs font-medium py-2.5 rounded-md hover:bg-blue-700">
              Save to Bucket List
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
