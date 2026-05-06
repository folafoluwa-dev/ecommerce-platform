// src/components/blog/FeaturedPosts.jsx
import { useState } from "react";
import BlogCard from "./BlogCard.jsx";

export default function FeaturedPosts({ posts }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % posts.length);
  };
  
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };
  
  if (!posts || posts.length === 0) return null;
  
  return (
    <div className="mb-12">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Featured Stories</h2>
          <p className="text-gray-600 mt-1">Hand-picked articles for you</p>
        </div>
        
        {posts.length > 1 && (
          <div className="flex gap-2">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white border border-gray-300 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white border border-gray-300 hover:bg-gray-100 transition-colors flex items-center justify-center"
            >
              →
            </button>
          </div>
        )}
      </div>
      
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {posts.map((post) => (
            <div key={post.id} className="w-full shrink-0">
              <BlogCard post={post} featured={true} />
            </div>
          ))}
        </div>
      </div>
      
      {/* Dot Indicators */}
      {posts.length > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {posts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? "bg-amber-500 w-8" : "bg-gray-300 w-2"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
