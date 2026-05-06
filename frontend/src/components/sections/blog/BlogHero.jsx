// src/components/blog/BlogHero.jsx
export default function BlogHero({ searchQuery, setSearchQuery, postCount }) {
  return (
    <section className="relative bg-linear-to-r from-green-900 to-green-700 text-white py-20 px-4 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-4xl mx-auto text-center">
        <span className="inline-block bg-amber-500/20 backdrop-blur-sm text-amber-300 px-4 py-1 rounded-full text-sm font-semibold mb-4">
          Our Blog
        </span>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          Stories & Recipes
        </h1>
        
        <p className="text-lg md:text-xl text-green-100 mb-8">
          Discover authentic Nigerian recipes, cooking tips, and stories from our community
        </p>
        
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-14 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <svg 
              className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            )}
          </div>
          
          {searchQuery && (
            <p className="text-green-200 text-sm mt-3">
              Found {postCount} {postCount === 1 ? 'article' : 'articles'} matching "{searchQuery}"
            </p>
          )}
        </div>
      </div>
    </section>
  );
}