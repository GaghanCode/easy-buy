/* eslint-disable no-console */
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '@/models/User';
import Product from '@/models/Product';
import Order from '@/models/Order';
import Review from '@/models/Review';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://your-connection-string';

const PRODUCTS = [
  // ═══════════════════════════════════════════════════════
  // ELECTRONICS (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Wireless Noise-Canceling Headphones', description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound. Features memory foam ear cushions and foldable design for portability.', price: 299.99, comparePrice: 399.99, category: 'Electronics', stock: 45, featured: true, images: [''], rating: 4.8, reviewCount: 124 },
  { name: 'Smart Fitness Watch Pro', description: 'Advanced fitness tracker with GPS, heart rate monitor, sleep tracking, and 7-day battery life. Water-resistant up to 50m with always-on AMOLED display.', price: 199.99, comparePrice: 249.99, category: 'Electronics', stock: 80, featured: true, images: [''], rating: 4.6, reviewCount: 89 },
  { name: 'Mechanical Keyboard RGB', description: 'Compact 75% layout mechanical keyboard with hot-swappable switches, per-key RGB backlighting, and premium PBT keycaps. USB-C connection.', price: 129.99, category: 'Electronics', stock: 55, featured: true, images: [''], rating: 4.7, reviewCount: 156 },
  { name: 'Wireless Charging Pad', description: 'Fast 15W wireless charging pad compatible with all Qi-enabled devices. Ultra-slim design with LED indicator and anti-slip surface.', price: 24.99, comparePrice: 34.99, category: 'Electronics', stock: 180, featured: false, images: [''], rating: 4.1, reviewCount: 64 },
  { name: 'Smart Home Speaker', description: 'Premium smart speaker with rich 360-degree sound, built-in voice assistant, and multi-room audio support. Sleek fabric-wrapped design.', price: 149.99, comparePrice: 199.99, category: 'Electronics', stock: 35, featured: false, images: [''], rating: 4.5, reviewCount: 107 },
  { name: 'Bluetooth Earbuds Pro', description: 'True wireless earbuds with active noise cancellation, transparency mode, and spatial audio. IPX5 water-resistant with 8-hour battery life.', price: 179.99, comparePrice: 229.99, category: 'Electronics', stock: 60, featured: true, images: [''], rating: 4.7, reviewCount: 203 },
  { name: 'Ultra-Wide 4K Monitor', description: '34-inch ultra-wide curved 4K monitor with 144Hz refresh rate, 1ms response time, and HDR600 support. Perfect for gaming and productivity.', price: 549.99, comparePrice: 699.99, category: 'Electronics', stock: 20, featured: true, images: [''], rating: 4.9, reviewCount: 87 },
  { name: 'Portable Bluetooth Speaker', description: 'Rugged waterproof portable speaker with 20-hour battery life, deep bass, and 360-degree sound. IP67 rated for pool and beach adventures.', price: 79.99, comparePrice: 99.99, category: 'Electronics', stock: 95, featured: false, images: [''], rating: 4.4, reviewCount: 176 },
  { name: 'Wireless Gaming Mouse', description: 'Ultra-lightweight wireless gaming mouse with 25K DPI sensor, 70-hour battery life, and customizable RGB. Features 5 programmable buttons.', price: 89.99, category: 'Electronics', stock: 70, featured: false, images: [''], rating: 4.6, reviewCount: 142 },
  { name: 'USB-C Hub Docking Station', description: '12-in-1 USB-C hub with dual HDMI, Ethernet, SD card reader, USB 3.0 ports, and 100W power delivery. Aluminum unibody design.', price: 59.99, comparePrice: 79.99, category: 'Electronics', stock: 110, featured: false, images: [''], rating: 4.3, reviewCount: 98 },

  // ═══════════════════════════════════════════════════════
  // CLOTHING (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Premium Cotton Crew T-Shirt', description: 'Ultra-soft 100% organic cotton t-shirt with a relaxed fit. Pre-shrunk fabric ensures lasting comfort. Available in multiple colors.', price: 34.99, category: 'Clothing', stock: 200, featured: false, images: [''], rating: 4.3, reviewCount: 56 },
  { name: 'Slim Fit Chino Pants', description: 'Classic slim-fit chinos made from stretch cotton twill for all-day comfort. Features a modern tapered leg and reinforced seams.', price: 59.99, comparePrice: 79.99, category: 'Clothing', stock: 120, featured: false, images: [''], rating: 4.5, reviewCount: 73 },
  { name: 'Denim Jacket Classic', description: 'Timeless denim jacket with a modern fit. Features brass button closure, chest pockets, and adjustable waist tabs. Premium heavyweight denim.', price: 89.99, category: 'Clothing', stock: 60, featured: true, images: [''], rating: 4.6, reviewCount: 88 },
  { name: 'Linen Button-Down Shirt', description: 'Relaxed-fit linen shirt perfect for warm weather. Features a classic collar, chest pocket, and mother-of-pearl buttons.', price: 69.99, category: 'Clothing', stock: 80, featured: false, images: [''], rating: 4.4, reviewCount: 41 },
  { name: 'Merino Wool Sweater', description: 'Luxurious merino wool crew-neck sweater with ribbed cuffs and hem. Temperature-regulating and naturally breathable for year-round comfort.', price: 99.99, comparePrice: 129.99, category: 'Clothing', stock: 45, featured: true, images: [''], rating: 4.8, reviewCount: 67 },
  { name: 'Performance Joggers', description: 'Technical joggers with four-way stretch fabric, zippered pockets, and tapered fit. Moisture-wicking and quick-dry for active lifestyles.', price: 54.99, category: 'Clothing', stock: 130, featured: false, images: [''], rating: 4.5, reviewCount: 112 },
  { name: 'Waterproof Shell Jacket', description: 'Lightweight waterproof jacket with sealed seams, adjustable hood, and packable design. Breathable membrane keeps you dry in any weather.', price: 149.99, comparePrice: 199.99, category: 'Clothing', stock: 35, featured: true, images: [''], rating: 4.7, reviewCount: 54 },
  { name: 'Vintage Graphic Hoodie', description: 'Premium heavyweight cotton-blend hoodie with vintage-inspired graphic print. Features kangaroo pocket, drawstring hood, and brushed fleece interior.', price: 74.99, category: 'Clothing', stock: 90, featured: false, images: [''], rating: 4.4, reviewCount: 83 },
  { name: 'Tailored Wool Blazer', description: 'Sophisticated tailored blazer in premium Italian wool. Features notch lapels, two-button closure, and functional button cuffs. Half-canvas construction.', price: 249.99, comparePrice: 329.99, category: 'Clothing', stock: 25, featured: true, images: [''], rating: 4.9, reviewCount: 39 },
  { name: 'Bamboo Fiber Polo Shirt', description: 'Eco-friendly polo shirt made from bamboo fiber blend. Naturally antibacterial, moisture-wicking, and incredibly soft. Classic three-button placket.', price: 44.99, category: 'Clothing', stock: 150, featured: false, images: [''], rating: 4.2, reviewCount: 61 },

  // ═══════════════════════════════════════════════════════
  // ACCESSORIES (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Leather Minimalist Wallet', description: 'Handcrafted genuine leather wallet with RFID blocking technology. Features 8 card slots, 2 bill compartments, and a sleek profile design.', price: 49.99, category: 'Accessories', stock: 150, featured: true, images: [''], rating: 4.7, reviewCount: 201 },
  { name: 'Polarized Aviator Sunglasses', description: 'Classic aviator sunglasses with polarized lenses for 100% UV protection. Lightweight titanium frame with adjustable nose pads.', price: 89.99, comparePrice: 129.99, category: 'Accessories', stock: 90, featured: false, images: [''], rating: 4.4, reviewCount: 45 },
  { name: 'Silk Blend Scarf', description: 'Luxurious silk-blend scarf with hand-rolled edges. Features a versatile pattern that works with both casual and formal outfits.', price: 45.99, category: 'Accessories', stock: 110, featured: false, images: [''], rating: 4.3, reviewCount: 31 },
  { name: 'Canvas Backpack', description: 'Durable waxed canvas backpack with leather accents. Features padded laptop sleeve (fits up to 15"), multiple pockets, and water-resistant coating.', price: 79.99, comparePrice: 99.99, category: 'Accessories', stock: 70, featured: true, images: [''], rating: 4.6, reviewCount: 94 },
  { name: 'Titanium Chronograph Watch', description: 'Elegant titanium chronograph watch with sapphire crystal glass, Swiss movement, and 100m water resistance. Genuine leather strap.', price: 399.99, comparePrice: 499.99, category: 'Accessories', stock: 15, featured: true, images: [''], rating: 4.9, reviewCount: 43 },
  { name: 'Leather Belt Collection', description: 'Set of 3 premium leather belts in black, brown, and tan. Features quick-release buckles and full-grain Italian leather construction.', price: 64.99, category: 'Accessories', stock: 85, featured: false, images: [''], rating: 4.5, reviewCount: 77 },
  { name: 'Cashmere Beanie', description: 'Ultra-soft pure cashmere beanie with ribbed knit pattern. Double-layered for warmth. One size fits most with natural stretch.', price: 39.99, category: 'Accessories', stock: 120, featured: false, images: [''], rating: 4.6, reviewCount: 58 },
  { name: 'Vintage Leather Messenger Bag', description: 'Handcrafted full-grain leather messenger bag with brass hardware. Padded 14" laptop compartment, adjustable strap, and organizer pockets.', price: 159.99, comparePrice: 199.99, category: 'Accessories', stock: 30, featured: true, images: [''], rating: 4.8, reviewCount: 66 },
  { name: 'Sapphire Cufflinks Set', description: 'Premium sterling silver cufflinks with genuine sapphire inlay. Comes in a luxury gift box with polishing cloth. Perfect for formal occasions.', price: 89.99, category: 'Accessories', stock: 40, featured: false, images: [''], rating: 4.7, reviewCount: 29 },
  { name: 'Bamboo Wood Watch', description: 'Eco-friendly wristwatch with natural bamboo wood case and band. Japanese quartz movement, mineral crystal, and splash-resistant design.', price: 54.99, comparePrice: 69.99, category: 'Accessories', stock: 65, featured: false, images: [''], rating: 4.3, reviewCount: 84 },

  // ═══════════════════════════════════════════════════════
  // HOME & GARDEN (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Ceramic Plant Pot Set', description: 'Set of 3 modern ceramic planters with drainage holes and bamboo saucers. Perfect for succulents, herbs, and small indoor plants.', price: 44.99, category: 'Home & Garden', stock: 65, featured: false, images: [''], rating: 4.2, reviewCount: 38 },
  { name: 'Luxury Scented Candle Collection', description: 'Set of 4 hand-poured soy wax candles with essential oil blends. Includes Lavender Dreams, Ocean Breeze, Vanilla Bean, and Forest Pine.', price: 39.99, category: 'Home & Garden', stock: 100, featured: true, images: [''], rating: 4.9, reviewCount: 167 },
  { name: 'Organic Green Tea Set', description: 'Premium Japanese organic green tea collection. Includes Sencha, Matcha, Gyokuro, and Hojicha varieties. 100 tea bags total.', price: 32.99, category: 'Home & Garden', stock: 85, featured: false, images: [''], rating: 4.4, reviewCount: 52 },
  { name: 'Stainless Steel Cookware Set', description: 'Professional 10-piece stainless steel cookware set with tri-ply construction. Includes pots, pans, lids, and utensils. Oven-safe up to 500F.', price: 249.99, comparePrice: 349.99, category: 'Home & Garden', stock: 25, featured: false, images: [''], rating: 4.9, reviewCount: 76 },
  { name: 'Smart LED Desk Lamp', description: 'Adjustable LED desk lamp with 5 color temperatures, wireless charging base, and USB port. Touch-sensitive controls with memory function.', price: 69.99, comparePrice: 89.99, category: 'Home & Garden', stock: 75, featured: true, images: [''], rating: 4.6, reviewCount: 93 },
  { name: 'Indoor Herb Garden Kit', description: 'Complete indoor herb garden with LED grow light, self-watering system, and 6 herb pod kits. Grow basil, cilantro, mint, and more year-round.', price: 59.99, category: 'Home & Garden', stock: 55, featured: false, images: [''], rating: 4.5, reviewCount: 118 },
  { name: 'Luxury Egyptian Cotton Towel Set', description: 'Set of 6 premium Egyptian cotton towels. Includes 2 bath towels, 2 hand towels, and 2 washcloths. 700 GSM for maximum softness.', price: 79.99, comparePrice: 109.99, category: 'Home & Garden', stock: 60, featured: true, images: [''], rating: 4.7, reviewCount: 145 },
  { name: 'Minimalist Wall Clock', description: 'Scandinavian-inspired wall clock with silent quartz movement. Solid oak frame, matte finish, and easy-mount hardware. 12-inch diameter.', price: 49.99, category: 'Home & Garden', stock: 90, featured: false, images: [''], rating: 4.3, reviewCount: 47 },
  { name: 'French Press Coffee Maker', description: 'Double-wall insulated stainless steel French press. Keeps coffee hot for hours. 34oz capacity with 4-level filtration system.', price: 34.99, comparePrice: 44.99, category: 'Home & Garden', stock: 100, featured: false, images: [''], rating: 4.6, reviewCount: 203 },
  { name: 'Velvet Throw Pillow Set', description: 'Set of 2 luxury velvet throw pillows with hidden zipper. Hypoallergenic polyester fill. 18x18 inches. Machine washable covers.', price: 29.99, category: 'Home & Garden', stock: 140, featured: false, images: [''], rating: 4.4, reviewCount: 71 },

  // ═══════════════════════════════════════════════════════
  // SPORTS (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Professional Yoga Mat', description: 'Extra-thick 6mm non-slip yoga mat with alignment lines. Made from eco-friendly TPE material. Includes carrying strap.', price: 54.99, comparePrice: 69.99, category: 'Sports', stock: 75, featured: false, images: [''], rating: 4.6, reviewCount: 92 },
  { name: 'Insulated Water Bottle', description: 'Double-wall vacuum insulated stainless steel bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, 750ml capacity.', price: 29.99, category: 'Sports', stock: 200, featured: false, images: [''], rating: 4.5, reviewCount: 143 },
  { name: 'Running Shoes Ultra Boost', description: 'Lightweight performance running shoes with responsive cushioning and breathable knit upper. Features energy-return technology for maximum comfort.', price: 159.99, comparePrice: 189.99, category: 'Sports', stock: 40, featured: true, images: [''], rating: 4.8, reviewCount: 215 },
  { name: 'Resistance Band Set', description: 'Complete set of 5 resistance bands with varying tension levels. Includes door anchor, ankle straps, and carrying bag. Perfect for home workouts.', price: 24.99, category: 'Sports', stock: 150, featured: false, images: [''], rating: 4.3, reviewCount: 118 },
  { name: 'Adjustable Dumbbell Set', description: 'Space-saving adjustable dumbbells from 5-52.5 lbs each. Quick-change weight selection with dial system. Includes storage tray.', price: 349.99, comparePrice: 449.99, category: 'Sports', stock: 18, featured: true, images: [''], rating: 4.9, reviewCount: 87 },
  { name: 'Carbon Fiber Tennis Racket', description: 'Tournament-grade carbon fiber tennis racket with vibration dampening technology. Pre-strung with synthetic gut. Includes racket cover.', price: 189.99, category: 'Sports', stock: 30, featured: false, images: [''], rating: 4.6, reviewCount: 34 },
  { name: 'Smart Jump Rope', description: 'Digital jump rope with LCD counter, calorie tracker, and adjustable length. Ball-bearing handles for smooth rotation. Weighted option available.', price: 19.99, comparePrice: 29.99, category: 'Sports', stock: 160, featured: false, images: [''], rating: 4.2, reviewCount: 96 },
  { name: 'Foam Roller Recovery Set', description: '3-piece foam roller set with high-density EVA foam. Includes full-size roller, lacrosse ball, and massage stick for deep tissue recovery.', price: 34.99, category: 'Sports', stock: 85, featured: false, images: [''], rating: 4.5, reviewCount: 79 },
  { name: 'Trail Running Backpack', description: 'Lightweight 15L hydration-compatible trail running vest. Features dual soft flasks, breathable mesh, and reflective accents for visibility.', price: 89.99, comparePrice: 119.99, category: 'Sports', stock: 45, featured: true, images: [''], rating: 4.7, reviewCount: 52 },
  { name: 'Premium Basketball', description: 'Official size and weight indoor/outdoor basketball. Composite leather cover with deep channel design for superior grip and control.', price: 39.99, category: 'Sports', stock: 100, featured: false, images: [''], rating: 4.4, reviewCount: 127 },

  // ═══════════════════════════════════════════════════════
  // BOOKS (10 products)
  // ═══════════════════════════════════════════════════════
  { name: 'Bestseller Novel Collection', description: 'Curated collection of 5 award-winning novels from contemporary authors. Includes hardcover editions with beautiful dust jackets.', price: 64.99, comparePrice: 89.99, category: 'Books', stock: 50, featured: true, images: [''], rating: 4.8, reviewCount: 78 },
  { name: 'Programming Masterclass Book', description: 'Comprehensive guide to modern software development. Covers algorithms, system design, clean code, and best practices. 600+ pages.', price: 49.99, category: 'Books', stock: 40, featured: false, images: [''], rating: 4.7, reviewCount: 189 },
  { name: 'The Art of Photography', description: 'Stunning coffee table book featuring 300+ award-winning photographs from around the world. Hardcover with premium matte paper.', price: 54.99, comparePrice: 69.99, category: 'Books', stock: 35, featured: true, images: [''], rating: 4.9, reviewCount: 56 },
  { name: 'Mindfulness & Meditation Guide', description: 'Practical guide to mindfulness with 30-day meditation program. Includes breathing exercises, body scans, and guided visualizations.', price: 24.99, category: 'Books', stock: 110, featured: false, images: [''], rating: 4.5, reviewCount: 134 },
  { name: 'World History Encyclopedia', description: 'Comprehensive 3-volume world history encyclopedia spanning ancient civilizations to modern times. Richly illustrated with maps and timelines.', price: 89.99, comparePrice: 119.99, category: 'Books', stock: 20, featured: true, images: [''], rating: 4.8, reviewCount: 42 },
  { name: 'Gourmet Cookbook Collection', description: 'Master chef cookbook with 500+ recipes from 30 cuisines. Step-by-step photography, nutritional info, and wine pairing suggestions.', price: 44.99, category: 'Books', stock: 65, featured: false, images: [''], rating: 4.6, reviewCount: 97 },
  { name: 'Science Fiction Anthology', description: 'Collection of 20 groundbreaking sci-fi short stories from Hugo and Nebula award winners. Includes exclusive author introductions.', price: 29.99, category: 'Books', stock: 80, featured: false, images: [''], rating: 4.4, reviewCount: 63 },
  { name: 'Business Strategy Handbook', description: 'Essential business strategy guide covering market analysis, competitive advantage, and growth frameworks. Used by top MBA programs worldwide.', price: 39.99, comparePrice: 54.99, category: 'Books', stock: 55, featured: true, images: [''], rating: 4.7, reviewCount: 151 },
  { name: 'Children\'s Adventure Series', description: 'Complete 8-book adventure series for ages 8-12. Award-winning illustrations and engaging stories that inspire creativity and curiosity.', price: 49.99, category: 'Books', stock: 90, featured: false, images: [''], rating: 4.6, reviewCount: 208 },
  { name: 'Architectural Design Patterns', description: 'In-depth exploration of modern architectural design with case studies of iconic buildings. 400+ photos, floor plans, and 3D renderings.', price: 69.99, comparePrice: 89.99, category: 'Books', stock: 25, featured: false, images: [''], rating: 4.5, reviewCount: 38 },
];

async function seed() {
  console.log('🌱 Connecting to MongoDB...');
  await mongoose.connect(MONGODB_URI);
  console.log('✅ Connected to MongoDB');

  // Clear existing data
  console.log('🧹 Clearing existing data...');
  await Promise.all([
    User.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    Review.deleteMany({}),
  ]);
  console.log('✅ Existing data cleared');

  // Create admin user
  console.log('👤 Creating users...');
  const adminPassword = await bcrypt.hash('admin123', 12);
  const userPassword = await bcrypt.hash('user123', 12);

  const [admin, demoUser] = await User.create([
    {
      name: 'Admin User',
      email: 'admin@store.com',
      password: adminPassword,
      role: 'admin',
      isVerified: true,
      addresses: [{
        label: 'Office',
        fullName: 'Admin User',
        street: '123 Business Ave',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94105',
        country: 'United States',
        isDefault: true,
      }],
    },
    {
      name: 'Demo User',
      email: 'user@store.com',
      password: userPassword,
      role: 'user',
      isVerified: true,
      addresses: [
        {
          label: 'Home',
          fullName: 'Demo User',
          street: '456 Residential St',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90001',
          country: 'United States',
          isDefault: true,
        },
        {
          label: 'Work',
          fullName: 'Demo User',
          street: '789 Corporate Blvd',
          city: 'Los Angeles',
          state: 'CA',
          zipCode: '90015',
          country: 'United States',
          isDefault: false,
        },
      ],
    },
  ]);
  console.log('✅ Users created');
  console.log('   Admin: admin@store.com / admin123');
  console.log('   User:  user@store.com / user123');

  // Create products
  console.log('📦 Creating products...');
  const createdProducts = await Product.create(
    PRODUCTS.map((p) => ({ ...p, isActive: true }))
  );
  console.log(`✅ ${createdProducts.length} products created`);

  // Create reviews
  console.log('⭐ Creating reviews...');
  const reviewData = [];
  const reviewComments = [
    'Absolutely love this product! Quality exceeded my expectations.',
    'Great value for the price. Would definitely recommend.',
    'Good product but shipping took a bit longer than expected.',
    'Perfect! Exactly what I was looking for.',
    'Decent quality. Does what it says on the tin.',
    'Amazing product, will buy again!',
    'Not bad, but I expected better quality for the price.',
    'Outstanding! Best purchase I\'ve made this year.',
  ];

  for (const product of createdProducts.slice(0, 12)) {
    const numReviews = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < numReviews; i++) {
      reviewData.push({
        user: Math.random() > 0.5 ? admin._id : demoUser._id,
        product: product._id,
        rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
        comment: reviewComments[Math.floor(Math.random() * reviewComments.length)],
      });
    }
  }

  const createdReviews = await Review.create(reviewData);
  console.log(`✅ ${createdReviews.length} reviews created`);

  // Update product ratings
  for (const product of createdProducts.slice(0, 12)) {
    const productReviews = createdReviews.filter(
      (r) => r.product.toString() === product._id.toString()
    );
    if (productReviews.length > 0) {
      const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
      await Product.findByIdAndUpdate(product._id, {
        rating: Math.round(avgRating * 10) / 10,
        reviewCount: productReviews.length,
      });
    }
  }
  console.log('✅ Product ratings updated');

  // Create sample orders
  console.log('📋 Creating sample orders...');
  const orders = [];
  const statuses: Array<{ order: string; payment: string }> = [
    { order: 'delivered', payment: 'paid' },
    { order: 'shipped', payment: 'paid' },
    { order: 'processing', payment: 'paid' },
    { order: 'pending', payment: 'pending' },
    { order: 'delivered', payment: 'paid' },
  ];

  for (let i = 0; i < 5; i++) {
    const numItems = Math.floor(Math.random() * 3) + 1;
    const items = [];
    const usedProducts = new Set();

    for (let j = 0; j < numItems; j++) {
      let product;
      do {
        product = createdProducts[Math.floor(Math.random() * createdProducts.length)];
      } while (usedProducts.has(product._id.toString()));
      usedProducts.add(product._id.toString());

      items.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: Math.floor(Math.random() * 3) + 1,
        image: product.images[0] || '',
      });
    }

    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    orders.push({
      user: demoUser._id,
      items,
      totalAmount: Math.round(totalAmount * 100) / 100,
      paymentStatus: statuses[i].payment,
      orderStatus: statuses[i].order,
      shippingAddress: demoUser.addresses[0],
      paymentIntentId: `pi_test_${Math.random().toString(36).slice(2)}`,
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
    });
  }

  await Order.create(orders as any);
  console.log(`✅ ${orders.length} sample orders created`);

  console.log('\n🎉 Seed completed successfully!');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('Admin login: admin@store.com / admin123');
  console.log('User login:  user@store.com / user123');
  console.log(`Products:    ${createdProducts.length}`);
  console.log(`Reviews:     ${createdReviews.length}`);
  console.log(`Orders:      ${orders.length}`);
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  await mongoose.disconnect();
  console.log('👋 Disconnected from MongoDB');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
