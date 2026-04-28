import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrendingLists from "../components/TrendingLists";
import Destinations from "../components/Destinations";
import Journeys from "../components/Journeys";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <TrendingLists />
      <Destinations />
      <Journeys />
      <Footer />
    </div>
  );
}
