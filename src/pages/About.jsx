import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-4">About Reisen</h1>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          Reisen is a collaborative travel platform that helps you turn ideas
          into journeys. Plan bucket lists with friends, vote on destinations,
          and discover unique experiences from a global community of travelers.
        </p>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed">
          The design of this site focuses on simplicity and clarity: large
          imagery, clean typography, and intuitive navigation so you can stay
          focused on what matters—your next adventure.
        </p>
        <p className="text-gray-600 text-sm leading-relaxed">
          This React and Tailwind CSS build is structured with reusable
          components, routing between pages, and a layout that adapts to
          different screen sizes.
        </p>
      </main>
      <Footer />
    </div>
  );
}
