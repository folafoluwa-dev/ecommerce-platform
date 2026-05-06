// src/pages/BlogPage.jsx
import { useState, useEffect } from "react";
import Navbar from "../components/layout/Navbar.jsx";
import Footer from "../components/layout/Footer.jsx";
import BlogHero from "../components/sections/blog/BlogHero.jsx";
import FeaturedPosts from "../components/sections/blog/FeaturedProducts.jsx";
import RecentPosts from "../components/sections/blog/RecentPosts.jsx";
import Newsletter from "../components/sections/home/Newsletter.jsx";
import BlogSidebar from "../components/sections/blog/BlogSideber.jsx";
import { BlogService } from "../context/services.js";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch blog posts from API
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const blogsData = await BlogService.getBlogs();

        // Transform API data to match the expected format
        const transformedPosts = blogsData.map(blog => ({
          id: blog.id,
          title: blog.title,
          excerpt: blog.excerpt,
          content: blog.content,
          category: blog.category,
          categoryColor: blog.categoryColor || "bg-green-100 text-green-800",
          author: blog.author_name || "Unknown Author",
          authorAvatar: "👤", // Default avatar since we don't have avatars in the model
          date: new Date(blog.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }),
          readTime: blog.readTime || "5 min read",
          image: blog.image_url || null,
          featured: blog.featured || false,
          likes: blog.likes || 0,
          comments: blog.comments || 0,
          tags: blog.tags ? blog.tags.split(',').map(tag => tag.trim()) : []
        }));

        setPosts(transformedPosts);
        setError(null);
      } catch (err) {
        console.error("Error fetching blogs:", err);
        setError("Failed to load blog posts. Please try again later.");

        // Fallback to sample data if API fails
        setPosts(samplePosts);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // Sample blog posts data (fallback if API fails)
  const samplePosts = [
    {
      "id": 1,
      "title": "The Ultimate Guide to Nigerian Egusi Soup",
      "excerpt": "Learn how to make the perfect Egusi soup with our step-by-step guide. From selecting the best egusi seeds to achieving that rich, nutty flavor.",
      "content": "Egusi soup is one of Nigeria's most beloved dishes, known for its rich, nutty flavor and hearty texture. The foundation of a great egusi soup starts with high-quality egusi seeds (ground melon seeds). Begin by blending the egusi seeds with onions and a small amount of water to form a smooth paste. In a separate pot, prepare your protein base—typically a combination of beef, goat meat, and dried fish. The key to authentic flavor lies in the palm oil, which gives the soup its characteristic reddish-orange hue. Add locust beans (iru) for that unmistakable umami depth, then stir in the egusi paste in small lumps to create the signature dumpling-like texture. Simmer with stock, add bitter leaf or spinach, and season with crayfish, pepper, and salt. The result is a velvety, protein-rich soup that pairs perfectly with pounded yam, fufu, or eba.",
      "category": "Recipes",
      "categoryColor": "bg-green-100 text-green-800",
      "author": "Chef Amara Okonkwo",
      "authorAvatar": "👩🏾‍🍳",
      "date": "April 1, 2026",
      "readTime": "8 min read",
      "image": "https://images.unsplash.com/photo-1596040033229-a9821a9c8e6c?w=800&h=500&fit=crop",
      "featured": true,
      "likes": 234,
      "comments": 45,
      "tags": ["Nigerian Cuisine", "Soup Recipes", "Traditional Food"]
    },
    {
      "id": 2,
      "title": "5 Health Benefits of African Superfoods You Need to Know",
      "excerpt": "Discover the incredible health benefits of moringa, tiger nuts, baobab fruit, and other African superfoods that are taking the wellness world by storm.",
      "content": "African superfoods have sustained communities for centuries, and modern science is now confirming what traditional healers have always known. Moringa, often called the 'miracle tree,' contains seven times more vitamin C than oranges and four times more calcium than milk. Its leaves are packed with complete protein, making it invaluable for plant-based diets. Tiger nuts, an ancient Egyptian staple, are rich in resistant starch that feeds beneficial gut bacteria and helps regulate blood sugar. Baobab fruit powder delivers six times more antioxidants than blueberries, plus high levels of vitamin C and prebiotic fiber. Fonio, West Africa's ancient grain, is gluten-free, rich in amino acids, and cooks in just five minutes. Finally, hibiscus (zobo) contains compounds that may help lower blood pressure and support liver health. Incorporating these nutrient-dense foods into your daily routine is an investment in long-term wellness.",
      "category": "Health & Wellness",
      "categoryColor": "bg-blue-100 text-blue-800",
      "author": "Dr. Ifeanyi Okoro",
      "authorAvatar": "👨🏾‍⚕️",
      "date": "March 28, 2026",
      "readTime": "6 min read",
      "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=500&fit=crop",
      "featured": true,
      "likes": 189,
      "comments": 32,
      "tags": ["Superfoods", "Health", "Nutrition"]
    },
    {
      "id": 3,
      "title": "How to Start Your Own African Food Export Business",
      "excerpt": "A comprehensive guide to exporting African food products internationally. Learn about certifications, shipping, and finding buyers.",
      "content": "The global demand for African food products has never been higher, creating unprecedented opportunities for entrepreneurs. The first step is identifying your niche—whether it's shea butter, hibiscus flowers, dried fish, or packaged snacks. Next, secure necessary certifications including NAFDAC registration in Nigeria, FDA approval for US markets, or EU organic certification for European buyers. Documentation is critical: you'll need certificates of origin, phytosanitary certificates for agricultural products, and proper labeling that meets destination country requirements. Finding reliable freight forwarders who understand African export logistics will save you countless headaches. Build relationships with diaspora grocery stores, attend international food trade shows, and leverage digital platforms like Alibaba and Amazon Global Selling. Remember to factor in currency fluctuations and always maintain product consistency. With dedication and proper planning, your African food export business can become a bridge connecting African producers with global consumers.",
      "category": "Business",
      "categoryColor": "bg-purple-100 text-purple-800",
      "author": "Chidi Okafor",
      "authorAvatar": "👨🏾‍💼",
      "date": "March 25, 2026",
      "readTime": "10 min read",
      "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=500&fit=crop",
      "featured": true,
      "likes": 312,
      "comments": 67,
      "tags": ["Export", "Business", "Entrepreneurship"]
    },
    {
      "id": 4,
      "title": "Traditional vs Modern: The Evolution of Jollof Rice",
      "excerpt": "Explore the rich history of West Africa's most famous dish and learn how modern chefs are reinventing this classic.",
      "content": "The great Jollof Wars between Nigeria, Ghana, and Senegal reflect just how deeply this iconic rice dish is woven into West African identity. Traditional Jollof begins with a rich base of blended tomatoes, peppers, and onions, slow-cooked until the oil separates. The rice absorbs this flavorful stew along with stock, bay leaves, and thyme, creating those coveted 'party rice' grains with slightly burnt bottoms that connoisseurs fight over. Modern interpretations are pushing boundaries: chefs are smoking the tomato base for depth, using basmati for fragrance, or incorporating seafood like lobster and prawns. Vegan versions swap chicken stock for mushroom broth while maintaining that signature red color. Some avant-garde restaurants even serve Jollof arancini or Jollof risotto, proving this dish's versatility. Yet whether you prefer the smoky firewood version from a roadside buka or a deconstructed plate at a fine dining establishment, Jollof rice remains a delicious symbol of West African culinary pride.",
      "category": "Food Culture",
      "categoryColor": "bg-orange-100 text-orange-800",
      "author": "Zainab Bello",
      "authorAvatar": "👩🏾‍🍳",
      "date": "March 22, 2026",
      "readTime": "7 min read",
      "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8e26?w=800&h=500&fit=crop",
      "featured": false,
      "likes": 456,
      "comments": 89,
      "tags": ["Jollof Rice", "Food History", "West African Cuisine"]
    },
    {
      "id": 5,
      "title": "Preserving African Heritage Through Food",
      "excerpt": "How young entrepreneurs are using traditional recipes and modern technology to preserve African culinary heritage.",
      "content": "Across the continent, a new generation of food entrepreneurs is digitizing grandmothers' recipe books and using technology to ensure ancient culinary wisdom doesn't disappear. Platforms like 'AfroChef' and 'My African Kitchen' are creating searchable databases of traditional recipes, complete with video tutorials showing techniques that were previously only passed down orally. Food bloggers are documenting regional variations of dishes like amala, fufu, and pepper soup before urbanization homogenizes tastes. Some innovators are freeze-drying traditional ingredients like ogbono and egusi for diaspora communities craving authentic flavors. Others are creating spice blends that capture the essence of suya or yaji, making West African flavors accessible to home cooks worldwide. Social media has become a powerful preservation tool—TikTok videos of grandmothers making tuwo shinkafa or TikTok creators showing the proper way to eat fufu are racking up millions of views. This fusion of tradition and technology ensures that African culinary heritage will nourish future generations.",
      "category": "Culture",
      "categoryColor": "bg-red-100 text-red-800",
      "author": "Ngozi Adeyemi",
      "authorAvatar": "👩🏾‍💻",
      "date": "March 20, 2026",
      "readTime": "5 min read",
      "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=500&fit=crop",
      "featured": false,
      "likes": 167,
      "comments": 28,
      "tags": ["Heritage", "Culture", "Tradition"]
    },
    {
      "id": 6,
      "title": "10 Must-Have Spices for Your African Kitchen",
      "excerpt": "Stock your pantry with these essential African spices and transform your everyday cooking into something extraordinary.",
      "content": "The soul of African cooking lives in its spice cabinet. First and foremost, stock up on suya spice (yaji)—this complex blend of ground peanuts, ginger, paprika, and cayenne transforms grilled meats into legendary street food. Next, grab some iru (fermented locust beans), the secret umami bomb that elevates soups and stews. Whole calabash nutmeg (ehuru) adds warmth to pepper soup and rice dishes when freshly grated. Dried crayfish powder provides an irreplaceable seafood depth to virtually every Nigerian soup. For heat, nothing compares to Scotch bonnet peppers (ata rodo) and Cameroon pepper—both deliver fruity, intense spiciness. Grains of paradise (alligator pepper) offer a peppery, citrusy kick with hints of cardamom. Don't forget ogiri okpei, fermented oil bean seeds that add funk and complexity. A good curry powder, while not indigenous, has become essential in dishes like fried rice. Finally, stock up on dried thyme and bay leaves, the unsung heroes of Jollof rice and stews.",
      "category": "Kitchen Tips",
      "categoryColor": "bg-yellow-100 text-yellow-800",
      "author": "Tunde Fashola",
      "authorAvatar": "👨🏾‍🍳",
      "date": "March 18, 2026",
      "readTime": "6 min read",
      "image": "https://images.unsplash.com/photo-1532336414038-cf19250cac0e?w=800&h=500&fit=crop",
      "featured": false,
      "likes": 234,
      "comments": 41,
      "tags": ["Spices", "Cooking Tips", "Pantry Essentials"]
    },
    {
      "id": 7,
      "title": "Sustainable Farming Practices in Nigeria",
      "excerpt": "Meet the farmers revolutionizing agriculture with sustainable practices that protect the environment while increasing yield.",
      "content": "Nigeria's agricultural sector is undergoing a quiet revolution as farmers embrace sustainable methods that heal the land while feeding a growing population. In Oyo State, rice farmers are adopting the System of Rice Intensification (SRI), which uses 50% less water while doubling yields. Women's cooperatives in Kaduna are reviving indigenous seed banks, preserving crop diversity that multinational agribusiness threatened to erase. Agroforestry projects in Cross River State integrate fruit trees with cocoa cultivation, providing shade, improving soil health, and creating additional income streams. Young 'agripreneurs' are using solar-powered irrigation to extend growing seasons and mobile apps to monitor soil health in real-time. Zero-waste practices are gaining traction—cassava peels become animal feed, and palm kernel shells fuel biomass generators. These innovations are proving that sustainability and profitability can coexist, offering a model for climate-resilient agriculture across Africa.",
      "category": "Sustainability",
      "categoryColor": "bg-emerald-100 text-emerald-800",
      "author": "Grace Okafor",
      "authorAvatar": "👩🏾‍🌾",
      "date": "March 15, 2026",
      "readTime": "9 min read",
      "image": "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=500&fit=crop",
      "featured": false,
      "likes": 145,
      "comments": 23,
      "tags": ["Farming", "Sustainability", "Agriculture"]
    },
    {
      "id": 8,
      "title": "Festive Season: Traditional Nigerian Dishes for Celebrations",
      "excerpt": "Planning a celebration? Here are the must-have traditional dishes that make Nigerian parties unforgettable.",
      "content": "No Nigerian celebration is complete without a spread that feeds both body and soul. The undisputed star is party Jollof rice—smokier, richer, and more intensely flavored than everyday versions, often accompanied by perfectly fried plantains (dodo) and coleslaw. Fried rice, studded with liver, prawns, and mixed vegetables, shares the spotlight. Protein takes center stage with whole grilled or fried chickens, peppered snails, and assorted meat platters featuring ram, goat, and beef. Small chops—puff-puff, samosas, spring rolls, and peppered gizzards—keep guests satisfied while waiting for the main event. For larger gatherings, caterers prepare massive pots of egusi or efo riro served with an array of swallows like pounded yam, amala, and eba. Drinks flow freely—from zobo and chapman to premium champagne and small stout. The grand finale often includes chin-chin, coconut candy, and the ceremonial cutting of an elaborate cake. Remember, at Nigerian parties, the takeaway pack (or 'party pack') is a sacred tradition!",
      "category": "Holiday Special",
      "categoryColor": "bg-pink-100 text-pink-800",
      "author": "Adaobi Eze",
      "authorAvatar": "👩🏾‍🍳",
      "date": "March 12, 2026",
      "readTime": "7 min read",
      "image": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop",
      "featured": false,
      "likes": 278,
      "comments": 52,
      "tags": ["Festive", "Celebration", "Traditional Dishes"]
    }
  ];

  // Filter posts based on category and search
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const recentPosts = filteredPosts.filter(post => !post.featured).slice(0, 6);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero Section */}
        <BlogHero
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          postCount={filteredPosts.length}
        />

        {/* Main Content */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">

              {/* Main Content Area */}
              <div className="lg:w-2/3">
                {/* Featured Posts Carousel */}
                {featuredPosts.length > 0 && !searchQuery && selectedCategory === "all" && (
                  <FeaturedPosts posts={featuredPosts} />
                )}

                {/* Recent Posts Grid */}
                <RecentPosts posts={recentPosts} loading={loading} />

                {/* Load More Button */}
                {recentPosts.length >= 6 && (
                  <div className="text-center mt-12">
                    <button className="px-8 py-3 bg-green-700 text-white rounded-full hover:bg-green-600 transition-colors font-semibold">
                      Load More Articles
                    </button>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:w-1/3">
                <BlogSidebar
                  selectedCategory={selectedCategory}
                  setSelectedCategory={setSelectedCategory}
                  posts={posts}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
}
