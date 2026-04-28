
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const initialItems = [
  { id: 1, name: "See the Northern Lights in Iceland", priority: "High", done: false },
  { id: 2, name: "Walk the streets of Kyoto in spring", priority: "Medium", done: false },
];

export default function BucketListPage() {
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState({ name: "", priority: "Medium" });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function addItem(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: form.name.trim(),
        priority: form.priority,
        done: false,
      },
    ]);
    setForm({ name: "", priority: "Medium" });
  }

  function toggleDone(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-2">Your Bucket List</h1>
        <p className="text-sm text-gray-600 mb-6">
          Add dream destinations, set priorities, and track what you’ve already conquered.
        </p>

      
        <form
          onSubmit={addItem}
          className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-3 items-stretch"
        >
          <div className="flex-1">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Destination or experience
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Hike the Inca Trail in Peru"
              className="w-full px-3 py-2 rounded-md border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Priority
            </label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          <button
            type="submit"
            className="md:self-end w-full md:w-auto px-4 py-2.5 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
          >
            Add to List
          </button>
        </form>

        {/* List */}
        <section className="bg-white rounded-xl shadow-sm p-4">
          {items.length === 0 ? (
            <p className="text-xs text-gray-500">
              Your bucket list is empty. Start by adding your first dream trip.
            </p>
          ) : (
            <ul className="divide-y divide-gray-100">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.done}
                      onChange={() => toggleDone(item.id)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <p
                        className={`text-sm font-medium ${
                          item.done
                            ? "text-gray-400 line-through"
                            : "text-gray-900"
                        }`}
                      >
                        {item.name}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        Priority:{" "}
                        <span
                          className={
                            item.priority === "High"
                              ? "text-red-500"
                              : item.priority === "Medium"
                              ? "text-amber-500"
                              : "text-emerald-500"
                          }
                        >
                          {item.priority}
                        </span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-[11px] text-gray-400 hover:text-red-500"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
