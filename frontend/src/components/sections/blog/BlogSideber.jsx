// src/components/blog/BlogSidebar.jsx
import BlogCategories from "./BlogCategories.jsx";
import PopularTags from "./PopularTags.jsx";

export default function BlogSidebar({ selectedCategory, setSelectedCategory, posts }) {
  // Calculate category counts
  const categoryCounts = posts.reduce((acc, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});
  
  // Get unique tags
  const allTags = posts.flatMap(post => post.tags);
  const tagCounts = allTags.reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1;
    return acc;
  }, {});
  const popularTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  
  // Popular posts (by likes)
  const popularPosts = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 3);
  
  return (
    <div className="space-y-8">
      {/* About Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="text-center">
          <div className="w-20 h-20 bg-linear-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">📖</span>
          </div>
          <h3 className="text-xl font-bold mb-2">Our Blog</h3>
          <p className="text-gray-600 text-sm">
            Sharing authentic Nigerian recipes, cooking tips, and stories from our community to bring the taste of home to your kitchen.
          </p>
        </div>
      </div>
      
      {/* Categories */}
      <BlogCategories 
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
      />
      
      {/* Popular Posts */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-bold mb-4">Popular Posts</h3>
        <div className="space-y-4">
          {popularPosts.map((post) => (
            <div key={post.id} className="flex gap-3 group cursor-pointer">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover group-hover:opacity-80 transition"
              />
              <div>
                <h4 className="font-semibold text-sm group-hover:text-green-700 transition line-clamp-2">
                  {post.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">{post.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Popular Tags */}
      <PopularTags tags={popularTags} />
      
      {/* Newsletter Card */}
      <div className="bg-linear-to-br from-green-900 to-green-700 rounded-2xl p-6 text-white text-center">
        <div className="text-4xl mb-3">📧</div>
        <h3 className="text-xl font-bold mb-2">Newsletter</h3>
        <p className="text-green-100 text-sm mb-4">
          Get the latest recipes and stories delivered to your inbox
        </p>
        <input
          type="email"
          placeholder="Your email address"
          className="w-full px-4 py-2 rounded-lg text-gray-900 mb-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <button className="w-full bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold py-2 rounded-lg transition">
          Subscribe
        </button>
      </div>
    </div>
  );
}
