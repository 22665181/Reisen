import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

export default function GroupPlanning() {
  const [members, setMembers] = useState(["You"]);
  const [name, setName] = useState("");

  function addMember(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setMembers([...members, name.trim()]);
    setName("");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-2">Group Planning</h1>
        <p className="text-sm text-gray-600 mb-6">
          Invite friends, assign tasks, and keep your trip planning in one place.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Trip info mock */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">
              Trip Overview
            </h2>
            <div className="space-y-2 text-xs text-gray-600">
              <p><span className="font-medium text-gray-900">Destination:</span> Kyoto, Japan</p>
              <p><span className="font-medium text-gray-900">Dates:</span> 12–20 October</p>
              <p><span className="font-medium text-gray-900">Status:</span> Planning with friends</p>
            </div>
          </div>

          {/* Members list */}
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-sm font-semibold text-gray-900 mb-3">
              Trip Members
            </h2>

            <ul className="space-y-2 mb-4">
              {members.map((m) => (
                <li
                  key={m}
                  className="flex items-center justify-between text-xs text-gray-700 bg-gray-50 rounded-md px-3 py-2"
                >
                  <span>{m}</span>
                  <span className="text-[10px] text-gray-500">Viewer</span>
                </li>
              ))}
            </ul>

            <form onSubmit={addMember} className="flex gap-2">
              <input
                type="text"
                placeholder="Friend's name or email"
                className="flex-1 px-3 py-2 rounded-md border border-gray-300 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
              >
                Invite
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
