const PRODUCTS = [
	// Electronics & Gadgets
	{
		id: 1,
		name: "Samsung Galaxy S23",
		price: 74999,
		description:
			"Flagship 5G smartphone with 6.1-inch AMOLED display and 256GB storage.",
		category: "Electronics & Gadgets",
	},
	{
		id: 2,
		name: "Apple iPhone 15 Pro",
		price: 134999,
		description:
			"6.1-inch Super Retina XDR display with A17 Pro chip and 256GB storage.",
		category: "Electronics & Gadgets",
	},
	{
		id: 3,
		name: "OnePlus 12",
		price: 65999,
		description:
			"Premium smartphone with Snapdragon 8 Gen 3 and 120Hz AMOLED display.",
		category: "Electronics & Gadgets",
	},
	{
		id: 4,
		name: "Dell Inspiron 15 Laptop",
		price: 55999,
		description: "15.6-inch laptop with Intel i5, 8GB RAM, and 512GB SSD.",
		category: "Electronics & Gadgets",
	},
	{
		id: 5,
		name: "MacBook Air M2",
		price: 119999,
		description:
			"13.6-inch Retina display, Apple M2 chip, 8GB RAM, 256GB SSD.",
		category: "Electronics & Gadgets",
	},
	{
		id: 6,
		name: "HP Pavilion Gaming Laptop",
		price: 78999,
		description:
			"15.6-inch laptop with Ryzen 7, 16GB RAM, and NVIDIA RTX 3060.",
		category: "Electronics & Gadgets",
	},
	{
		id: 7,
		name: "Apple Watch Series 9",
		price: 41999,
		description:
			"Smartwatch with Always-On Retina display, GPS, and health tracking.",
		category: "Electronics & Gadgets",
	},
	{
		id: 8,
		name: "Samsung Galaxy Watch 6",
		price: 29999,
		description:
			"Fitness smartwatch with AMOLED display and body composition tracking.",
		category: "Electronics & Gadgets",
	},
	{
		id: 9,
		name: "Sony WH-1000XM5 Headphones",
		price: 29999,
		description: "Premium noise-canceling over-ear wireless headphones.",
		category: "Electronics & Gadgets",
	},
	{
		id: 10,
		name: "Apple AirPods Pro (2nd Gen)",
		price: 24999,
		description:
			"True wireless earbuds with active noise cancellation and adaptive audio.",
		category: "Electronics & Gadgets",
	},
	{
		id: 11,
		name: "Canon EOS 1500D DSLR Camera",
		price: 38999,
		description:
			"24.1MP DSLR camera with 18-55mm lens kit and WiFi connectivity.",
		category: "Electronics & Gadgets",
	},
	{
		id: 12,
		name: "Sony PlayStation 5",
		price: 59999,
		description:
			"Next-gen gaming console with ultra-fast SSD and 4K gaming support.",
		category: "Electronics & Gadgets",
	},
	{
		id: 13,
		name: "Microsoft Xbox Series X",
		price: 57999,
		description:
			"Powerful gaming console with 1TB SSD and 4K HDR gaming support.",
		category: "Electronics & Gadgets",
	},
	{
		id: 14,
		name: "Logitech MX Master 3S Mouse",
		price: 9999,
		description: "Ergonomic wireless mouse with MagSpeed scrolling.",
		category: "Electronics & Gadgets",
	},
	{
		id: 15,
		name: "JBL Flip 6 Bluetooth Speaker",
		price: 11999,
		description:
			"Portable waterproof Bluetooth speaker with 12 hours playtime.",
		category: "Electronics & Gadgets",
	},

	// Fashion & Apparel
	{
		id: 16,
		name: "Levi's Men's 511 Slim Fit Jeans",
		price: 3499,
		description: "Classic slim fit denim jeans in stretchable cotton.",
		category: "Fashion & Apparel",
	},
	{
		id: 17,
		name: "Nike Air Force 1 Sneakers",
		price: 7999,
		description: "Iconic leather sneakers with cushioned midsole.",
		category: "Fashion & Apparel",
	},
	{
		id: 18,
		name: "Adidas Ultraboost 23",
		price: 13999,
		description: "Running shoes with responsive Boost cushioning.",
		category: "Fashion & Apparel",
	},
	{
		id: 19,
		name: "H&M Women's Summer Dress",
		price: 1999,
		description: "Floral printed cotton dress with short sleeves.",
		category: "Fashion & Apparel",
	},
	{
		id: 20,
		name: "Zara Men's Cotton T-Shirt",
		price: 1299,
		description: "Round-neck cotton t-shirt available in multiple colors.",
		category: "Fashion & Apparel",
	},
	{
		id: 21,
		name: "Ray-Ban Aviator Sunglasses",
		price: 8999,
		description:
			"Classic metal frame aviator sunglasses with UV protection.",
		category: "Fashion & Apparel",
	},
	{
		id: 22,
		name: "Louis Philippe Formal Shirt",
		price: 2299,
		description: "Men’s full-sleeve cotton formal shirt in slim fit.",
		category: "Fashion & Apparel",
	},
	{
		id: 23,
		name: "Puma Training Joggers",
		price: 2499,
		description: "Comfortable sports joggers with adjustable waist.",
		category: "Fashion & Apparel",
	},
	{
		id: 24,
		name: "Gucci Leather Belt",
		price: 25999,
		description: "Premium leather belt with signature GG buckle.",
		category: "Fashion & Apparel",
	},

	// Grocery & Essentials
	{
		id: 25,
		name: "Amul Butter 500g",
		price: 280,
		description: "Creamy salted butter pack.",
		category: "Groceries & Essentials",
	},
	{
		id: 26,
		name: "Fortune Sunflower Oil 1L",
		price: 160,
		description: "Refined sunflower cooking oil.",
		category: "Groceries & Essentials",
	},
	{
		id: 27,
		name: "Tata Salt 1kg",
		price: 28,
		description: "Iodized crystal white salt.",
		category: "Groceries & Essentials",
	},
	{
		id: 28,
		name: "Aashirvaad Atta 10kg",
		price: 480,
		description: "Whole wheat flour pack.",
		category: "Groceries & Essentials",
	},
	{
		id: 29,
		name: "Red Label Tea 1kg",
		price: 550,
		description: "Strong and aromatic tea leaves.",
		category: "Groceries & Essentials",
	},
	{
		id: 30,
		name: "Nestlé Nescafé Classic 200g",
		price: 550,
		description: "Instant coffee powder.",
		category: "Groceries & Essentials",
	},
	{
		id: 31,
		name: "Britannia Good Day Biscuits",
		price: 30,
		description: "Cashew cookies pack of 100g.",
		category: "Groceries & Essentials",
	},
	{
		id: 32,
		name: "Bananas (1 Dozen)",
		price: 60,
		description: "Fresh yellow bananas, dozen pack.",
		category: "Groceries & Essentials",
	},
	{
		id: 33,
		name: "Apples (1kg)",
		price: 180,
		description: "Fresh red apples.",
		category: "Groceries & Essentials",
	},
	{
		id: 34,
		name: "Amul Gold Milk 1L",
		price: 70,
		description: "Full cream buffalo milk.",
		category: "Groceries & Essentials",
	},

	// Home Appliances
	{
		id: 35,
		name: "LG 1.5 Ton Split AC",
		price: 39999,
		description:
			"Inverter split air conditioner with dual inverter compressor.",
		category: "Home Appliances",
	},
	{
		id: 36,
		name: "Samsung 55-inch 4K Smart TV",
		price: 52999,
		description: "Crystal UHD 4K LED smart television with HDR10+.",
		category: "Home Appliances",
	},
	{
		id: 37,
		name: "Whirlpool 7kg Washing Machine",
		price: 23999,
		description: "Fully automatic front-load washing machine.",
		category: "Home Appliances",
	},
	{
		id: 38,
		name: "Philips Mixer Grinder",
		price: 3499,
		description: "750W powerful motor mixer grinder with 3 jars.",
		category: "Home Appliances",
	},
	{
		id: 39,
		name: "Prestige Electric Kettle 1.5L",
		price: 1399,
		description: "Stainless steel automatic cut-off kettle.",
		category: "Home Appliances",
	},
	{
		id: 40,
		name: "Dyson V12 Cordless Vacuum",
		price: 58999,
		description: "Powerful cordless vacuum cleaner with LCD screen.",
		category: "Home Appliances",
	},

	// Beauty & Personal Care
	{
		id: 41,
		name: "L'Oréal Paris Shampoo 1L",
		price: 599,
		description: "Keratin smooth shampoo for silky hair.",
		category: "Beauty & Personal Care",
	},
	{
		id: 42,
		name: "Nivea Men Face Wash 150ml",
		price: 299,
		description: "Deep cleansing face wash for men.",
		category: "Beauty & Personal Care",
	},
	{
		id: 43,
		name: "Maybelline Fit Me Foundation",
		price: 549,
		description: "Matte + poreless liquid foundation.",
		category: "Beauty & Personal Care",
	},
	{
		id: 44,
		name: "Lakmé Kajal Eyeliner",
		price: 249,
		description: "Smudge-proof black kajal eyeliner.",
		category: "Beauty & Personal Care",
	},
	{
		id: 45,
		name: "Beardo Beard Oil",
		price: 399,
		description: "Nourishing beard oil for grooming.",
		category: "Beauty & Personal Care",
	},
	{
		id: 46,
		name: "Colgate Total Toothpaste 200g",
		price: 125,
		description: "Antibacterial toothpaste for cavity protection.",
		category: "Beauty & Personal Care",
	},
	{
		id: 47,
		name: "Pond's Moisturizing Cream",
		price: 249,
		description: "Daily use face cream for soft and smooth skin.",
		category: "Beauty & Personal Care",
	},
	{
		id: 48,
		name: "Dove Body Lotion 400ml",
		price: 449,
		description: "Deep nourishing body lotion for dry skin.",
		category: "Beauty & Personal Care",
	},

	// Sports & Fitness
	{
		id: 49,
		name: "Yonex Muscle Power Badminton Racket",
		price: 2299,
		description: "Lightweight badminton racket for powerful smashes.",
		category: "Sports & Fitness",
	},
	{
		id: 50,
		name: "Cosco Football Size 5",
		price: 999,
		description: "Durable PU football, standard size.",
		category: "Sports & Fitness",
	},
	{
		id: 51,
		name: "SG Cricket Bat",
		price: 3999,
		description: "English willow cricket bat for professional play.",
		category: "Sports & Fitness",
	},
	{
		id: 52,
		name: "Nivia Basketball Size 7",
		price: 1299,
		description: "Official size basketball with high grip.",
		category: "Sports & Fitness",
	},
	{
		id: 53,
		name: "Decathlon Yoga Mat",
		price: 999,
		description: "6mm non-slip yoga mat for comfort and grip.",
		category: "Sports & Fitness",
	},
	{
		id: 54,
		name: "Adidas Gym Bag",
		price: 1999,
		description: "Spacious gym duffel bag with compartments.",
		category: "Sports & Fitness",
	},
	{
		id: 55,
		name: "Fitbit Charge 6 Fitness Band",
		price: 12999,
		description:
			"Fitness tracker with heart rate monitor and sleep tracking.",
		category: "Sports & Fitness",
	},

	// Stationery & Books
	{
		id: 56,
		name: "Classmate Notebook 200 Pages",
		price: 60,
		description: "Single ruled notebook for students.",
		category: "Stationery & Books",
	},
	{
		id: 57,
		name: "Parker Fountain Pen",
		price: 799,
		description: "Classic fountain pen with smooth ink flow.",
		category: "Stationery & Books",
	},
	{
		id: 58,
		name: "Apsara Pencil Box (10pcs)",
		price: 50,
		description: "Pack of 10 wooden pencils.",
		category: "Stationery & Books",
	},
	{
		id: 59,
		name: "JK Copier A4 Paper 500 Sheets",
		price: 350,
		description: "High-quality printing and photocopy paper.",
		category: "Stationery & Books",
	},
	{
		id: 60,
		name: "Atomic Habits Book",
		price: 599,
		description: "Self-help book by James Clear.",
		category: "Stationery & Books",
	},
	{
		id: 61,
		name: "Rich Dad Poor Dad Book",
		price: 399,
		description: "Finance book by Robert Kiyosaki.",
		category: "Stationery & Books",
	},
];

export default PRODUCTS;
