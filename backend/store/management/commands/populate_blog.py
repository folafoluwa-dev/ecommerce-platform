from django.core.management.base import BaseCommand
from store.models import Blog, User
from django.utils import timezone
from datetime import timedelta
import random

class Command(BaseCommand):
    help = 'Populate the blog with sample posts'

    def handle(self, *args, **options):
        # Get or create a default user
        user, created = User.objects.get_or_create(
            email='admin@example.com',
            defaults={
                'first_name': 'Admin',
                'last_name': 'User',
                'is_staff': True,
                'is_superuser': True
            }
        )
        if created:
            user.set_password('admin123')
            user.save()
            self.stdout.write(self.style.SUCCESS('Created default admin user'))

        # Sample blog posts data
        sample_posts = [
            {
                "title": "The Ultimate Guide to Nigerian Egusi Soup",
                "excerpt": "Learn how to make the perfect Egusi soup with our step-by-step guide. From selecting the best egusi seeds to achieving that rich, nutty flavor.",
                "content": "Egusi soup is one of Nigeria's most beloved dishes, known for its rich, nutty flavor and hearty texture. The foundation of a great egusi soup starts with high-quality egusi seeds (ground melon seeds). Begin by blending the egusi seeds with onions and a small amount of water to form a smooth paste. In a separate pot, prepare your protein base—typically a combination of beef, goat meat, and dried fish. The key to authentic flavor lies in the palm oil, which gives the soup its characteristic reddish-orange hue. Add locust beans (iru) for that unmistakable umami depth, then stir in the egusi paste in small lumps to create the signature dumpling-like texture. Simmer with stock, add bitter leaf or spinach, and season with crayfish, pepper, and salt. The result is a velvety, protein-rich soup that pairs perfectly with pounded yam, fufu, or eba.",
                "category": "Recipes",
                "categoryColor": "bg-green-100 text-green-800",
                "readTime": "8 min read",
                "featured": True,
                "likes": 234,
                "comments": 45,
                "tags": "Nigerian Cuisine, Soup Recipes, Traditional Food"
            },
            {
                "title": "5 Health Benefits of African Superfoods You Need to Know",
                "excerpt": "Discover the incredible health benefits of moringa, tiger nuts, baobab fruit, and other African superfoods that are taking the wellness world by storm.",
                "content": "African superfoods have sustained communities for centuries, and modern science is now confirming what traditional healers have always known. Moringa, often called the 'miracle tree,' contains seven times more vitamin C than oranges and four times more calcium than milk. Its leaves are packed with complete protein, making it invaluable for plant-based diets. Tiger nuts, an ancient Egyptian staple, are rich in resistant starch that feeds beneficial gut bacteria and helps regulate blood sugar. Baobab fruit powder delivers six times more antioxidants than blueberries, plus high levels of vitamin C and prebiotic fiber. Fonio, West Africa's ancient grain, is gluten-free, rich in amino acids, and cooks in just five minutes. Finally, hibiscus (zobo) contains compounds that may help lower blood pressure and support liver health. Incorporating these nutrient-dense foods into your daily routine is an investment in long-term wellness.",
                "category": "Health & Wellness",
                "categoryColor": "bg-blue-100 text-blue-800",
                "readTime": "6 min read",
                "featured": True,
                "likes": 189,
                "comments": 32,
                "tags": "Superfoods, Health, Nutrition"
            },
            {
                "title": "How to Start Your Own African Food Export Business",
                "excerpt": "A comprehensive guide to exporting African food products internationally. Learn about certifications, shipping, and finding buyers.",
                "content": "The global demand for African food products has never been higher, creating unprecedented opportunities for entrepreneurs. The first step is identifying your niche—whether it's shea butter, hibiscus flowers, dried fish, or packaged snacks. Next, secure necessary certifications including NAFDAC registration in Nigeria, FDA approval for US markets, or EU organic certification for European buyers. Documentation is critical: you'll need certificates of origin, phytosanitary certificates for agricultural products, and proper labeling that meets destination country requirements. Finding reliable freight forwarders who understand African export logistics will save you countless headaches. Build relationships with diaspora grocery stores, attend international food trade shows, and leverage digital platforms like Alibaba and Amazon Global Selling. Remember to factor in currency fluctuations and always maintain product consistency. With dedication and proper planning, your African food export business can become a bridge connecting African producers with global consumers.",
                "category": "Business",
                "categoryColor": "bg-purple-100 text-purple-800",
                "readTime": "10 min read",
                "featured": True,
                "likes": 312,
                "comments": 67,
                "tags": "Export, Business, Entrepreneurship"
            },
            {
                "title": "Traditional vs Modern: The Evolution of Jollof Rice",
                "excerpt": "Explore the rich history of West Africa's most famous dish and learn how modern chefs are reinventing this classic.",
                "content": "The great Jollof Wars between Nigeria, Ghana, and Senegal reflect just how deeply this iconic rice dish is woven into West African identity. Traditional Jollof begins with a rich base of blended tomatoes, peppers, and onions, slow-cooked until the oil separates. The rice absorbs this flavorful stew along with stock, bay leaves, and thyme, creating those coveted 'party rice' grains with slightly burnt bottoms that connoisseurs fight over. Modern interpretations are pushing boundaries: chefs are smoking the tomato base for depth, using basmati for fragrance, or incorporating seafood like lobster and prawns. Vegan versions swap chicken stock for mushroom broth while maintaining that signature red color. Some avant-garde restaurants even serve Jollof arancini or Jollof risotto, proving this dish's versatility. Yet whether you prefer the smoky firewood version from a roadside buka or a deconstructed plate at a fine dining establishment, Jollof rice remains a delicious symbol of West African culinary pride.",
                "category": "Food Culture",
                "categoryColor": "bg-orange-100 text-orange-800",
                "readTime": "7 min read",
                "featured": False,
                "likes": 456,
                "comments": 89,
                "tags": "Jollof Rice, Food History, West African Cuisine"
            },
            {
                "title": "Preserving African Heritage Through Food",
                "excerpt": "How young entrepreneurs are using traditional recipes and modern technology to preserve African culinary heritage.",
                "content": "Across the continent, a new generation of food entrepreneurs is digitizing grandmothers' recipe books and using technology to ensure ancient culinary wisdom doesn't disappear. Platforms like 'AfroChef' and 'My African Kitchen' are creating searchable databases of traditional recipes, complete with video tutorials showing techniques that were previously only passed down orally. Food bloggers are documenting regional variations of dishes like amala, fufu, and pepper soup before urbanization homogenizes tastes. Some innovators are freeze-drying traditional ingredients like ogbono and egusi for diaspora communities craving authentic flavors. Others are creating spice blends that capture the essence of suya or yaji, making West African flavors accessible to home cooks worldwide. Social media has become a powerful preservation tool—TikTok videos of grandmothers making tuwo shinkafa or TikTok creators showing the proper way to eat fufu are racking up millions of views. This fusion of tradition and technology ensures that African culinary heritage will nourish future generations.",
                "category": "Culture",
                "categoryColor": "bg-red-100 text-red-800",
                "readTime": "5 min read",
                "featured": False,
                "likes": 167,
                "comments": 28,
                "tags": "Heritage, Culture, Tradition"
            },
            {
                "title": "10 Must-Have Spices for Your African Kitchen",
                "excerpt": "Stock your pantry with these essential African spices and transform your everyday cooking into something extraordinary.",
                "content": "The soul of African cooking lives in its spice cabinet. First and foremost, stock up on suya spice (yaji)—this complex blend of ground peanuts, ginger, paprika, and cayenne transforms grilled meats into legendary street food. Next, grab some iru (fermented locust beans), the secret umami bomb that elevates soups and stews. Whole calabash nutmeg (ehuru) adds warmth to pepper soup and rice dishes when freshly grated. Dried crayfish powder provides an irreplaceable seafood depth to virtually every Nigerian soup. For heat, nothing compares to Scotch bonnet peppers (ata rodo) and Cameroon pepper—both deliver fruity, intense spiciness. Grains of paradise (alligator pepper) offer a peppery, citrusy kick with hints of cardamom. Don't forget ogiri okpei, fermented oil bean seeds that add funk and complexity. A good curry powder, while not indigenous, has become essential in dishes like fried rice. Finally, stock up on dried thyme and bay leaves, the unsung heroes of Jollof rice and stews.",
                "category": "Kitchen Tips",
                "categoryColor": "bg-yellow-100 text-yellow-800",
                "readTime": "6 min read",
                "featured": False,
                "likes": 234,
                "comments": 41,
                "tags": "Spices, Cooking Tips, Pantry Essentials"
            },
            {
                "title": "Sustainable Farming in Nigeria",
                "excerpt": "Meet farmers revolutionizing agriculture with sustainable practices that protect the environment while increasing yield.",
                "content": "Nigeria's agricultural sector is undergoing a quiet revolution as farmers embrace sustainable methods that heal the land while feeding a growing population. In Oyo State, rice farmers are adopting the System of Rice Intensification (SRI), which uses 50% less water while doubling yields. Women's cooperatives in Kaduna are reviving indigenous seed banks, preserving crop diversity that multinational agribusiness threatened to erase. Agroforestry projects in Cross River State integrate fruit trees with cocoa cultivation, providing shade, improving soil health, and creating additional income streams. Young 'agripreneurs' are using solar-powered irrigation to extend growing seasons and mobile apps to monitor soil health in real-time. Zero-waste practices are gaining traction—cassava peels become animal feed, and palm kernel shells fuel biomass generators. These innovations are proving that sustainability and profitability can coexist, offering a model for climate-resilient agriculture across Africa.",
                "category": "Sustainability",
                "categoryColor": "bg-emerald-800",
                "readTime": "9 min read",
                "featured": False,
                "likes": 145,
                "comments": 23,
                "tags": "Farming, Sustainability, Agriculture"
            },
            {
                "title": "Festive Season: Traditional Nigerian Dishes for Celebrations",
                "excerpt": "Planning a celebration? Here are the must-have traditional dishes that make Nigerian parties unforgettable.",
                "content": "No Nigerian celebration is complete without a spread that feeds both body and soul. The undisputed star is party Jollof rice—smokier, richer, and more intensely flavored than everyday versions, often accompanied by perfectly fried plantains (dodo) and coleslaw. Fried rice, studded with liver, prawns, and mixed vegetables, shares the spotlight. Protein takes center stage with whole grilled or fried chickens, peppered snails, and assorted meat platters featuring ram, goat, and beef. Small chops—puff-puff, samosas, spring rolls, and peppered gizzards—keep guests satisfied while waiting for the main event. For larger gatherings, caterers prepare massive pots of egusi or efo riro served with an array of swallows like pounded yam, amala, and eba. Drinks flow freely—from zobo and chapman to premium champagne and small stout. The grand finale often includes chin-chin, coconut candy, and the ceremonial cutting of an elaborate cake. Remember, at Nigerian parties, the takeaway pack (or 'party pack') is a sacred tradition!",
                "category": "Holiday Special",
                "categoryColor": "bg-pink-100 text-pink-800",
                "readTime": "7 min read",
                "featured": False,
                "likes": 278,
                "comments": 52,
                "tags": "Festive, Celebration, Traditional Dishes"
            }
        ]

        # Clear existing blog posts
        Blog.objects.all().delete()
        self.stdout.write(self.style.WARNING('Cleared existing blog posts'))

        # Create blog posts
        created_count = 0
        failed_count = 0
        base_date = timezone.now() - timedelta(days=30)

        for i, post_data in enumerate(sample_posts):
            # Stagger dates for realism
            post_date = base_date + timedelta(days=i * 3)

            try:
                blog = Blog.objects.create(
                    title=post_data["title"],
                    excerpt=post_data["excerpt"],
                    content=post_data["content"],
                    category=post_data["category"],
                    categoryColor=post_data["categoryColor"],
                    author=user,
                    date=post_date.date(),
                    readTime=post_data["readTime"],
                    featured=post_data["featured"],
                    likes=post_data["likes"],
                    comments=post_data["comments"],
                    tags=post_data["tags"]
                )
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f'Created: {blog.title}'))
            except Exception as e:
                failed_count += 1
                self.stdout.write(self.style.WARNING(f'Failed to create: {post_data["title"]} - {str(e)}'))

        self.stdout.write(self.style.SUCCESS(f'\nSuccessfully created {created_count} blog posts!'))
        if failed_count > 0:
            self.stdout.write(self.style.WARNING(f'Failed to create {failed_count} blog posts.'))