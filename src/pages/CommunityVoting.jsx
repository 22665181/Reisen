import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

const OPTIONS = [
  { id: 1, name: "Maldives – Island Hopping" },
  { id: 2, name: "Japan – Kyoto & Tokyo" },
  { id: 3, name: "Peru – Machu Picchu Trek" },
];

export default function CommunityVoting() {
  const [votes, setVotes] = useState({
    1: 24,
    2: 31,
    3: 18,
  });

  function vote(id) {
    setVotes((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  }

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-2">Community Voting</h1>
        <p className="text-sm text-gray-600 mb-6">
          Let your friends (or the whole community) vote on the next big trip.
        </p>

        <div className="space-y-4">
          {OPTIONS.map((opt) => {
            const count = votes[opt.id];
            const percent = Math.round((count / totalVotes) * 100);

            return (
              <div
                key={opt.id}
                className="bg-white rounded-xl shadow-sm p-4 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-900">
                    {opt.name}
                  </p>
                  <button
                    onClick={() => vote(opt.id)}
                    className="px-3 py-1.5 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700"
                  >
                    Vote
                  </button>
                </div>

                <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-blue-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="text-[11px] text-gray-500">
                  {count} votes • {percent}% of total
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-[11px] text-gray-500">
          Tip: you can later connect this to your backend so each user can only
          vote once and votes are stored in a database. Practical auth patterns
          for this are covered in many React authentication guides.[web:60][web:62][web:65]
        </p>
      </main>
      <Footer />
    </div>
  );
}
