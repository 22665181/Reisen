import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const posts = [
  {
    title: "How to Plan Your First Solo Trip",
    excerpt:
      "Tips for choosing a destination, staying safe, and making the most of your time alone on the road.",
  },
  {
    title: "5 Underrated Cities in Europe",
    excerpt:
      "Skip the usual tourist spots and explore these lesser-known gems full of culture and great food.",
  },
  {
    title: "Packing Light for Long Adventures",
    excerpt:
      "A simple checklist to help you travel with one backpack without feeling like you forgot everything.",
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold mb-4">Blog</h1>
        <p className="text-gray-600 mb-6 text-sm">
          Stories, guides, and tips to inspire your next trip.
        </p>

        <div className="space-y-4">
          {posts.map((post) => (
            <article
              key={post.title}
              className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition"
            >
              <h2 className="text-lg font-semibold text-gray-900 mb-1">
                {post.title}
              </h2>
              <p className="text-xs text-gray-600 mb-2">{post.excerpt}</p>
              <button className="text-xs text-blue-600 font-medium">
                Read More →
              </button>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
