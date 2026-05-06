// src/components/blog/PopularTags.jsx
export default function PopularTags({ tags }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4">Popular Tags</h3>
      <div className="flex flex-wrap gap-2">
        {tags.map(([tag, count]) => (
          <button
            key={tag}
            className="px-3 py-1 bg-gray-100 hover:bg-green-100 text-gray-700 hover:text-green-700 rounded-full text-sm transition-colors"
          >
            #{tag} ({count})
          </button>
        ))}
      </div>
    </div>
  );
}