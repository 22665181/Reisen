
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

export default function Explore() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-4">Explore</h1>
        <p className="text-gray-600 mb-6 text-sm">
          Browse tools and features that help you plan trips with friends,
          estimate budgets, and let the community vote on where to go next.
        </p>

        {/* Feature grid linking to each page */}
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {/* Group Planning */}
          <Link
            to="/group-planning"
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition flex flex-col"
          >
            <div className="mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-blue-600 text-sm font-semibold">
                GP
              </span>
            </div>
            <h2 className="text-sm font-semibold text-gray-900 mb-1">
              Group Planning
            </h2>
            <p className="text-xs text-gray-600">
              Invite friends, share ideas, and keep everyone aligned on dates,
              destinations, and tasks.
            </p>
          </Link>

          {/* Budget Estimator */}
          <Link
            to="/budget-estimator"
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition flex flex-col"
          >
            <div className="mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 text-sm font-semibold">
                $
              </span>
            </div>
            <h2 className="text-sm font-semibold text-gray-900 mb-1">
              Budget Estimator
            </h2>
            <p className="text-xs text-gray-600">
              Quickly estimate total trip costs and see a per‑person split for
              your group.
            </p>
          </Link>

          {/* Community Voting */}
          <Link
            to="/community-voting"
            className="bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition flex flex-col"
          >
            <div className="mb-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-purple-100 text-purple-600 text-sm font-semibold">
                ★
              </span>
            </div>
            <h2 className="text-sm font-semibold text-gray-900 mb-1">
              Community Voting
            </h2>
            <p className="text-xs text-gray-600">
              Create polls so your friends or the community can vote on the next
              destination or itinerary.
            </p>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
