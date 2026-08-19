const Product = require('../models/Product');

const sampleProducts = [
  // Electronics
  { title: 'Wireless Noise-Cancelling Headphones', description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and foldable design.', price: 79.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', stock: 50 },
  { title: 'Mechanical Gaming Keyboard', description: 'RGB backlit mechanical keyboard with tactile switches, anti-ghosting, and detachable USB-C cable.', price: 49.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', stock: 30 },
  { title: 'Portable Bluetooth Speaker', description: 'Waterproof IPX7 portable speaker with 360° surround sound and 12-hour playtime.', price: 39.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400', stock: 75 },
  { title: '4K Ultra HD Smart TV 55"', description: 'Crystal clear 4K display with HDR, built-in streaming apps, and voice control.', price: 499.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=400', stock: 20 },
  { title: 'Wireless Gaming Mouse', description: 'High-precision 16000 DPI gaming mouse with customizable RGB and 70-hour battery.', price: 44.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400', stock: 60 },
  { title: 'USB-C Hub 7-in-1', description: 'Multiport hub with HDMI 4K, 3x USB-A, SD card reader, and 100W PD charging.', price: 34.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400', stock: 90 },
  { title: 'Smartwatch Fitness Tracker', description: 'Tracks heart rate, sleep, steps, SpO2, and notifications. Water-resistant 50m.', price: 89.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', stock: 45 },
  { title: 'Wireless Earbuds Pro', description: 'True wireless earbuds with ANC, transparency mode, and 28-hour total battery life.', price: 69.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1631867675167-90a456a90863?w=400', stock: 80 },
//   { title: 'Portable Power Bank 20000mAh', description: 'Fast-charge 20000mAh power bank with dual USB-A and USB-C ports.', price: 29.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1609592806985-43d382516c01?w=400', stock: 120 },
  { title: 'Webcam 1080p HD', description: 'Full HD webcam with built-in stereo microphone, auto-focus, and privacy cover.', price: 49.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400', stock: 55 },
  { title: 'Noise-Isolating In-Ear Monitors', description: 'Professional-grade in-ear monitors with balanced armature drivers and detachable cable.', price: 59.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400', stock: 40 },
  { title: 'Wireless Charging Pad', description: '15W fast wireless charging pad compatible with all Qi-enabled devices.', price: 19.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1603539947678-cd3954ed515d?w=400', stock: 150 },
  { title: 'Mechanical Numpad', description: 'Compact RGB mechanical numpad with hot-swappable switches, USB-C connection.', price: 27.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400', stock: 35 },
  { title: 'Smart LED Desk Lamp', description: 'Touch-controlled LED desk lamp with adjustable brightness, color temperature, and USB charging port.', price: 36.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400', stock: 70 },
  { title: 'Action Camera 4K', description: 'Waterproof 4K action camera with image stabilization, Wi-Fi, and wide-angle lens.', price: 119.99, category: 'Electronics', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400', stock: 25 },

  // Clothing
  { title: 'Slim Fit Casual T-Shirt', description: '100% organic cotton slim-fit t-shirt, available in 8 colors. Machine washable.', price: 19.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', stock: 150 },
  { title: 'Classic Denim Jacket', description: 'Timeless denim jacket with button front, two chest pockets, and relaxed fit.', price: 54.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=400', stock: 60 },
  { title: 'Slim Chino Pants', description: 'Stretch slim-fit chino trousers in 6 colors. Perfect for casual and smart-casual wear.', price: 39.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', stock: 80 },
//   { title: 'Hoodie Pullover Sweatshirt', description: 'Fleece-lined pullover hoodie with kangaroo pocket and adjustable drawstring.', price: 44.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400', stock: 100 },
  { title: 'Formal Dress Shirt', description: 'Wrinkle-resistant slim-fit dress shirt in white and light blue. Perfect for office wear.', price: 34.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', stock: 70 },
  { title: 'Bomber Jacket', description: 'Lightweight satin bomber jacket with ribbed cuffs and hem, zip closure.', price: 64.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400', stock: 45 },
  { title: 'Graphic Print Tee', description: 'Oversized graphic tee in 100% cotton with artistic print. Unisex fit.', price: 24.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400', stock: 120 },
  { title: 'Cargo Shorts', description: '6-pocket cargo shorts in ripstop fabric. Great for outdoor activities.', price: 29.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400', stock: 90 },
  { title: 'Thermal Base Layer Set', description: 'Moisture-wicking thermal top and bottom set for cold weather activities.', price: 49.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1617952236317-0bd127407984?w=400', stock: 55 },
  { title: 'Zip-Up Fleece Vest', description: 'Lightweight fleece vest with full zip, two side pockets, and collar.', price: 37.99, category: 'Clothing', image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400', stock: 65 },

  // Footwear
  { title: 'Running Sneakers', description: 'Lightweight and breathable running shoes with cushioned sole and arch support.', price: 59.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', stock: 100 },
  { title: 'Leather Oxford Shoes', description: 'Genuine leather Oxford dress shoes with Goodyear welt construction and leather sole.', price: 89.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400', stock: 40 },
  { title: 'Slip-On Canvas Sneakers', description: 'Classic slip-on canvas sneakers with cushioned insole and rubber outsole.', price: 29.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400', stock: 120 },
//   { title: 'Hiking Boots', description: 'Waterproof mid-cut hiking boots with ankle support and aggressive lug sole.', price: 99.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1520219306100-ec4afcdb9d4d?w=400', stock: 35 },
  { title: 'Flip Flops Beach Sandals', description: 'Comfortable EVA foam flip flops with arch support and non-slip outsole.', price: 14.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400', stock: 200 },
  { title: 'Chunky Platform Sneakers', description: 'Trendy chunky platform sneakers with thick rubber sole and lace-up front.', price: 69.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1612015670817-0127d21628d4?w=400', stock: 50 },
  { title: 'Chelsea Boots', description: 'Elastic-sided Chelsea boots in genuine leather with stacked heel.', price: 79.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400', stock: 45 },
  { title: 'Trail Running Shoes', description: 'All-terrain trail running shoes with protective toe cap and drainage ports.', price: 74.99, category: 'Footwear', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400', stock: 60 },

  // Sports
  { title: 'Stainless Steel Water Bottle', description: 'Insulated 32oz water bottle that keeps drinks cold for 24 hours or hot for 12 hours. BPA-free.', price: 24.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', stock: 200 },
//   { title: 'Yoga Mat', description: 'Non-slip 6mm thick yoga mat with alignment lines, carrying strap, and eco-friendly materials.', price: 29.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1601925228842-ab6f24ef3923?w=400', stock: 80 },
  { title: 'Resistance Bands Set', description: 'Set of 5 resistance bands (10-50 lbs) with handles, door anchor, and carrying bag.', price: 22.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1517344368193-41552b6ad3f5?w=400', stock: 150 },
  { title: 'Adjustable Dumbbell 20kg', description: 'Quick-adjust dumbbell set from 2kg to 20kg with 15 weight settings.', price: 129.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=400', stock: 25 },
  { title: 'Jump Rope Speed Cable', description: 'Adjustable speed jump rope with ball bearings and foam handles. Ideal for HIIT.', price: 12.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400', stock: 180 },
  { title: 'Foam Roller Massage', description: 'High-density EVA foam roller for muscle recovery, myofascial release, and stretching.', price: 18.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400', stock: 100 },
//   { title: 'Gym Gloves', description: 'Full-finger gym gloves with wrist support and anti-slip grip. Machine washable.', price: 16.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1520334363881-e97a4f60bb1c?w=400', stock: 130 },
  { title: 'Pull-Up Bar Doorway', description: 'Multi-grip doorway pull-up bar, no screws required. Supports up to 120kg.', price: 27.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400', stock: 70 },
  { title: 'Running Belt Waist Pack', description: 'Slim running belt with water-resistant zipper pocket fits phone up to 6.5".', price: 15.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400', stock: 110 },
  { title: 'Compression Knee Sleeve', description: 'Pair of compression knee sleeves for joint support during workouts. Sizes S-XL.', price: 19.99, category: 'Sports', image: 'https://images.unsplash.com/photo-1535743686920-55e4145369b9?w=400', stock: 160 },

  // Accessories
//   { title: 'Leather Wallet', description: 'Slim genuine leather bifold wallet with RFID blocking, 6 card slots, and bill compartment.', price: 34.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400', stock: 60 },
  { title: 'Aviator Sunglasses', description: 'Classic metal aviator sunglasses with UV400 protection and polarised lenses.', price: 24.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400', stock: 90 },
  { title: 'Canvas Backpack 30L', description: '30L canvas backpack with laptop sleeve, multiple compartments, and padded straps.', price: 44.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', stock: 75 },
  { title: 'Beanie Knit Hat', description: 'Soft acrylic knit beanie with fleece lining. One size fits most.', price: 12.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400', stock: 200 },
  { title: 'Leather Belt', description: 'Full-grain leather dress belt with polished buckle. Available in black and brown.', price: 27.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a45?w=400', stock: 85 },
  { title: 'Crossbody Shoulder Bag', description: 'Compact crossbody bag in vegan leather with adjustable strap and zip closure.', price: 36.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', stock: 55 },
  { title: 'Watch Strap Leather 20mm', description: 'Genuine leather watch strap with quick-release pins. Fits 20mm lug width.', price: 18.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400', stock: 140 },
  { title: 'Wool Scarf', description: 'Soft 100% merino wool scarf. 180cm long, available in 6 colors.', price: 22.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=400', stock: 95 },
  { title: 'Leather Gloves', description: 'Touchscreen-compatible leather gloves with cashmere lining. Sizes S-XL.', price: 32.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?w=400', stock: 70 },
  { title: 'Card Holder Minimalist', description: 'Ultra-slim aluminum card holder with RFID blocking. Holds up to 8 cards.', price: 14.99, category: 'Accessories', image: 'https://images.unsplash.com/photo-1612690669207-fed642192c40?w=400', stock: 180 },

  // Home & Kitchen
  { title: 'French Press Coffee Maker', description: '34oz borosilicate glass French press with stainless steel filter and heat-resistant handle.', price: 27.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', stock: 85 },
  { title: 'Cast Iron Skillet 10"', description: 'Pre-seasoned 10-inch cast iron skillet. Oven safe up to 500°F. Works on all cooktops.', price: 34.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', stock: 60 },
  { title: 'Bamboo Cutting Board Set', description: 'Set of 3 bamboo cutting boards in different sizes with juice grooves.', price: 22.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?w=400', stock: 110 },
  { title: 'Digital Kitchen Scale', description: 'Precision 5kg kitchen scale with tare function, LCD display, and stainless steel platform.', price: 16.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', stock: 130 },
  { title: 'Insulated Lunch Box', description: 'Leakproof stainless steel lunch box with 3 compartments and insulated bag.', price: 24.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=400', stock: 90 },
  { title: 'Silicone Cooking Utensil Set', description: 'Heat-resistant silicone 6-piece cooking utensil set with stainless steel handles.', price: 19.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400', stock: 100 },
  { title: 'Pour Over Coffee Dripper', description: 'Ceramic pour-over coffee dripper with spiral ridges for even extraction. Fits most mugs.', price: 21.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400', stock: 75 },
  { title: 'Airtight Food Storage Containers', description: 'Set of 10 BPA-free airtight containers in various sizes. Dishwasher safe.', price: 28.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400', stock: 120 },
  { title: 'Herb Garden Kit', description: 'Indoor herb garden kit with 6 pots, soil discs, seeds (basil, mint, parsley), and tray.', price: 29.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400', stock: 65 },
  { title: 'Cocktail Shaker Set', description: 'Stainless steel 5-piece cocktail shaker set with jigger, strainer, muddler, and bar spoon.', price: 32.99, category: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=400', stock: 55 },

  // Books
  { title: 'The Psychology of Money', description: 'Morgan Housel explores the strange ways people think about money and financial decisions.', price: 14.99, category: 'Books', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400', stock: 200 },
//   { title: 'Atomic Habits', description: 'James Clear's guide to building good habits and breaking bad ones through tiny changes.', price: 13.99, category: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400', stock: 180 },
  { title: 'Deep Work', description: 'Cal Newport argues for the value of focused, distraction-free work in a noisy world.', price: 12.99, category: 'Books', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400', stock: 150 },
  { title: 'Sapiens: A Brief History', description: 'Yuval Noah Harari traces human history from the Stone Age to the modern era.', price: 15.99, category: 'Books', image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400', stock: 160 },
  { title: 'Clean Code', description: 'Robert C. Martin shares principles and best practices for writing clean, maintainable code.', price: 34.99, category: 'Books', image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400', stock: 90 },
  { title: 'The Lean Startup', description: 'Eric Ries explains how to build successful startups through validated learning and iteration.', price: 13.99, category: 'Books', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400', stock: 120 },
  { title: 'Thinking, Fast and Slow', description: 'Daniel Kahneman explores the two systems that drive human thought and decision-making.', price: 14.99, category: 'Books', image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400', stock: 140 },
  { title: 'Zero to One', description: 'Peter Thiel offers contrarian insights on innovation and building companies that create new things.', price: 12.99, category: 'Books', image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400', stock: 110 },

  // Beauty & Personal Care
  { title: 'Vitamin C Face Serum', description: '20% Vitamin C serum with hyaluronic acid and vitamin E for brightening and anti-aging.', price: 22.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400', stock: 120 },
//   { title: 'Electric Toothbrush', description: 'Sonic electric toothbrush with 3 modes, 2-minute timer, and 4 brush heads included.', price: 39.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1559591935-c0d4d2a2b96f?w=400', stock: 85 },
  { title: 'Natural Beard Grooming Kit', description: 'Complete beard kit with balm, oil, wooden comb, boar bristle brush, and scissors.', price: 28.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400', stock: 70 },
  { title: 'Jade Roller & Gua Sha Set', description: 'Natural jade stone face roller and gua sha tool for facial massage and lymphatic drainage.', price: 17.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400', stock: 95 },
  { title: 'Retinol Night Cream', description: 'Advanced retinol night cream with peptides and niacinamide for skin renewal while you sleep.', price: 31.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400', stock: 80 },
  { title: 'Argan Oil Hair Treatment', description: '100% pure Moroccan argan oil for hair shine, frizz control, and deep conditioning.', price: 19.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400', stock: 110 },
  { title: 'Makeup Brush Set 16pc', description: 'Professional 16-piece vegan makeup brush set with synthetic bristles and roll-up pouch.', price: 24.99, category: 'Beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400', stock: 90 },

  // Toys & Games
  { title: 'Building Blocks Set 500pc', description: 'Creative 500-piece building blocks set compatible with major brands. Ages 6+.', price: 34.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400', stock: 75 },
  { title: 'Remote Control Car', description: '1:16 scale RC car with 2.4GHz remote, 25km/h top speed, and rechargeable battery.', price: 44.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400', stock: 50 },
  { title: 'Strategy Board Game', description: 'Award-winning strategy board game for 2-4 players. Ages 10+. Avg playtime 60 min.', price: 39.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=400', stock: 60 },
  { title: 'Puzzle 1000 Pieces', description: 'Vibrant 1000-piece jigsaw puzzle featuring world landmarks. Finished size 68x48cm.', price: 17.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=400', stock: 100 },
//   { title: 'Card Game Party Pack', description: 'Hilarious adult party card game for 4-30 players. 500 cards included.', price: 22.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1596374615771-ce6e3a3c1adc?w=400', stock: 130 },
  { title: 'Wooden Chess Set', description: 'Classic folding wooden chess board with hand-carved pieces. Board size 38x38cm.', price: 29.99, category: 'Toys', image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400', stock: 45 }
];

async function seedProducts() {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
    console.log(`Seeded ${sampleProducts.length} products`);
  }
}

module.exports = seedProducts;
