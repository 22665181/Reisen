const columns = {
  Reisen: ["About Us", "Careers", "Press"],
  Explore: ["Trending Lists", "Destinations", "Community"],
  Support: ["Help Center", "Contact Us"],
  Legal: ["Terms of Service", "Privacy Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-600">
          {Object.entries(columns).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-gray-800 mb-3">{title}</h4>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link}>
                    <button className="hover:text-gray-900">{link}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2024 Reisen. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>f</span>
            <span>t</span>
            <span>in</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
