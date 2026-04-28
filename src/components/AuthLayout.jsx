
export default function AuthLayout({
  title,
  subtitle,
  children,
  switchText,
  switchLinkText,
  switchHref,
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-blue-300 rounded-md" />
          </div>
          <span className="font-semibold text-gray-900">Reisen</span>
        </div>
      </div>

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">{title}</h1>
          <p className="text-sm text-gray-600 mb-6">{subtitle}</p>

          {children}

          <p className="mt-6 text-xs text-gray-500 text-center">
            {switchText}{" "}
            <a href={switchHref} className="text-blue-600 font-medium">
              {switchLinkText}
            </a>
          </p>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-gray-400">
        © 2025 Reisen. All rights reserved.
      </footer>
    </div>
  );
}
