import { writeFileSync } from 'node:fs';
import prettier from 'prettier';

const brandsByCategory = {
	Audio: ['Sony', 'Bose', 'Sennheiser', 'JBL', 'Beats', 'Audio-Technica', 'Anker Soundcore'],
	Apparel: ['Uniqlo', 'Everlane', 'Gap', 'Levi Strauss', 'Madewell', 'J.Crew', 'Champion'],
	Accessories: ['Logitech', 'Belkin', 'Anker', 'Case-Mate', 'OtterBox', 'Spigen', 'Nomad'],
	Furniture: ['Herman Miller', 'Steelcase', 'Branch', 'West Elm', 'Article', 'IKEA', 'Burrow'],
	Home: ['Dyson', 'Philips Hue', 'Casper', 'Ruggable', 'Levoit', 'Bissell', 'Simplehuman'],
	Office: ['Herman Miller', 'Steelcase', 'Branch', 'Vari', 'Fully', 'Humanscale', 'Uplift Desk'],
	Kitchen: ['Breville', 'Ninja', 'KitchenAid', 'OXO', 'Cuisinart', 'Instant Pot', 'Zwilling'],
	Outdoors: ['Patagonia', 'Columbia', 'Yeti', 'Hydro Flask', 'REI Co-op', 'Coleman', 'Osprey'],
	Beauty: ['CeraVe', 'La Roche-Posay', 'The Ordinary', 'Neutrogena', "Paula's Choice", 'Supergoop'],
	Grocery: [
		'Blue Bottle',
		'La Colombe',
		'Kind',
		'RXBAR',
		"Bob's Red Mill",
		'Tazo',
		'Califia Farms'
	],
	Fitness: ['Garmin', 'Fitbit', 'Manduka', 'Therabody', 'Bowflex', 'Nike', 'Peloton'],
	Automotive: ['Chemical Guys', "Meguiar's", 'Garmin', 'Anker', 'Thule', 'Bosch', 'NOCO'],
	Electronics: ['Apple', 'Samsung', 'Dell', 'Lenovo', 'ASUS', 'Acer', 'Google']
};

const targetProducts = [
	product(
		'prod-001',
		'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
		'Sony',
		'Audio',
		349.99,
		4.8,
		[
			'Known-item match for shoppers searching sony wh-1000xm5. Over-ear Bluetooth headphones with adaptive noise cancellation, 30-hour battery life, multipoint pairing, and travel case.'
		],
		{
			model: 'WH-1000XM5',
			color: 'black',
			connection: 'bluetooth',
			useCase: ['travel', 'focus work']
		}
	),
	product(
		'prod-002',
		'Sony WH-1000XM4 Wireless Noise Canceling Headphones',
		'Sony',
		'Audio',
		279.99,
		4.7,
		[
			'Previous-generation Sony wireless headphones. Close lexical match to WH-1000XM5 but older model, useful near-miss for known-item relevance judgments.'
		],
		{ model: 'WH-1000XM4', color: 'black', connection: 'bluetooth' }
	),
	product(
		'prod-003',
		'Bose QuietComfort Ultra Wireless Headphones',
		'Bose',
		'Audio',
		429,
		4.6,
		[
			'Premium wireless headphones with immersive audio, strong noise cancellation, and soft ear cushions for long flights and offices.'
		],
		{ color: 'white smoke', connection: 'bluetooth', useCase: ['travel', 'office'] }
	),
	product(
		'prod-004',
		'Audio-Technica ATH-M50xBT2 Wireless Studio Headphones',
		'Audio-Technica',
		'Audio',
		199,
		4.5,
		[
			'Wireless studio headphones tuned for detailed listening, editing, podcasts, and long desk sessions.'
		],
		{ color: 'black', connection: 'bluetooth', useCase: ['studio', 'editing'] }
	),
	product(
		'prod-005',
		'Uniqlo Supima Cotton Crew Neck T-Shirt - Blue',
		'Uniqlo',
		'Apparel',
		19.9,
		4.4,
		[
			'Blue cotton t-shirt under $30 with clean crew neck, midweight Supima cotton, and everyday fit. Good result for attribute and price-constrained query.'
		],
		{
			productType: 't-shirt',
			color: 'blue',
			material: 'cotton',
			fit: 'regular',
			priceBand: 'under 30'
		}
	),
	product(
		'prod-006',
		'Everlane Organic Cotton Box-Cut Tee - Washed Navy',
		'Everlane',
		'Apparel',
		28,
		4.3,
		['Cotton t-shirt under $30 in a blue-navy shade, boxy fit, and opaque organic cotton jersey.'],
		{
			productType: 't-shirt',
			color: 'blue',
			material: 'cotton',
			fit: 'boxy',
			priceBand: 'under 30'
		}
	),
	product(
		'prod-007',
		'Gap Vintage Soft Cotton T-Shirt - Light Blue',
		'Gap',
		'Apparel',
		24.95,
		4.1,
		['Light blue cotton t-shirt under $30 with soft washed feel and casual everyday cut.'],
		{
			productType: 't-shirt',
			color: 'blue',
			material: 'cotton',
			fit: 'regular',
			priceBand: 'under 30'
		}
	),
	product(
		'prod-008',
		'Madewell Garment-Dyed Cotton Tee - Blue Dusk',
		'Madewell',
		'Apparel',
		39.5,
		4.2,
		[
			'Blue cotton t-shirt with better fabric hand-feel but price is over $30, useful soft match that violates price constraint.'
		],
		{
			productType: 't-shirt',
			color: 'blue',
			material: 'cotton',
			fit: 'relaxed',
			priceBand: 'over 30'
		}
	),
	product(
		'prod-009',
		'Spigen Ultra Hybrid MagFit Case for iPhone 17',
		'Spigen',
		'Accessories',
		34.99,
		4.5,
		[
			'Clear MagSafe-compatible phone case made for iPhone 17 with raised camera ring and slim shock-absorbing bumper.'
		],
		{ productType: 'phone case', color: 'clear', device: 'iPhone 17', protection: 'slim' },
		['iPhone 17']
	),
	product(
		'prod-010',
		'OtterBox Symmetry Case for iPhone 17',
		'OtterBox',
		'Accessories',
		49.95,
		4.6,
		[
			'Protective case for iPhone 17 with drop-tested shell, grippy edge, wireless charging support, and black finish.'
		],
		{
			productType: 'phone case',
			color: 'black',
			device: 'iPhone 17',
			protection: 'drop protection'
		},
		['iPhone 17']
	),
	product(
		'prod-011',
		'Case-Mate Twinkle Case for iPhone 17 Pro',
		'Case-Mate',
		'Accessories',
		44.99,
		4.2,
		['Glitter case for iPhone 17 Pro, not standard iPhone 17. Useful compatibility near-miss.'],
		{ productType: 'phone case', color: 'clear glitter', device: 'iPhone 17 Pro' },
		['iPhone 17 Pro']
	),
	product(
		'prod-012',
		'Belkin ScreenForce Tempered Glass for iPhone 17',
		'Belkin',
		'Accessories',
		29.99,
		4.4,
		[
			'Screen protector compatible with iPhone 17. Mentions device but is not a case, useful retrieval trap.'
		],
		{ productType: 'screen protector', device: 'iPhone 17' },
		['iPhone 17']
	),
	product(
		'prod-013',
		'Logitech Studio Series Desk Mat',
		'Logitech',
		'Accessories',
		19.99,
		4.6,
		[
			'Large mouse pad for desk setups with spill-resistant cloth surface, anti-slip rubber base, and enough room for keyboard and mouse. Strong candidate for best mouse pad when shopper wants clean office style.'
		],
		{ productType: 'mouse pad', size: 'large', surface: 'cloth', useCase: ['office', 'gaming'] }
	),
	product(
		'prod-014',
		'SteelSeries QcK Heavy Gaming Mouse Pad',
		'SteelSeries',
		'Accessories',
		29.99,
		4.7,
		[
			'Thick gaming mouse pad with dense cloth weave and stable base. Strong candidate for best mouse pad when shopper values control.'
		],
		{ productType: 'mouse pad', size: 'large', surface: 'cloth', useCase: 'gaming' }
	),
	product(
		'prod-015',
		'Kensington Duo Gel Keyboard Wrist Rest',
		'Kensington',
		'Accessories',
		18.49,
		4.3,
		[
			'Gel wrist rest for keyboard workstations. Designed to reduce wrist pressure while working and keep hands in a neutral position.'
		],
		{ productType: 'wrist rest', ergonomic: 'yes', useCase: ['wrist pain', 'office work'] }
	),
	product(
		'prod-016',
		'Logitech Lift Vertical Ergonomic Mouse',
		'Logitech',
		'Accessories',
		69.99,
		4.5,
		[
			'Vertical ergonomic wireless mouse for small to medium hands. Helps reduce wrist rotation during long work sessions.'
		],
		{
			productType: 'mouse',
			ergonomic: 'yes',
			connection: 'bluetooth',
			useCase: ['wrist pain', 'office work']
		}
	),
	product(
		'prod-017',
		'Microsoft Sculpt Ergonomic Keyboard',
		'Microsoft',
		'Accessories',
		89.95,
		4.2,
		[
			'Split ergonomic keyboard with cushioned palm rest for more natural typing posture and reduced wrist strain.'
		],
		{ productType: 'keyboard', ergonomic: 'yes', useCase: ['wrist pain', 'typing'] }
	),
	product(
		'prod-018',
		"Levi's 511 Slim Jeans - Gray Stretch Denim",
		'Levi Strauss',
		'Apparel',
		69.5,
		4.4,
		[
			'Gray jeans with slim cut and stretch denim. Good result for second product group in blue t-shirts and gray jeans query.'
		],
		{ productType: 'jeans', color: 'gray', material: 'stretch denim', fit: 'slim' }
	),
	product(
		'prod-019',
		'Madewell Perfect Vintage Jean - Washed Gray',
		'Madewell',
		'Apparel',
		128,
		4.5,
		['Gray straight-leg jeans with structured vintage denim and high rise.'],
		{ productType: 'jeans', color: 'gray', material: 'denim', fit: 'straight' }
	),
	product(
		'prod-020',
		'West Elm Andes Sofa - Performance Chenille',
		'West Elm',
		'Furniture',
		1499,
		4.4,
		[
			'Modern living room sofa with durable performance fabric, deep cushions, and modular sizing for shoppers saying remodel my living room.'
		],
		{ productType: 'sofa', room: 'living room', style: 'modern', useCase: 'remodel' }
	),
	product(
		'prod-021',
		'Article Ceni Walnut Coffee Table',
		'Article',
		'Furniture',
		349,
		4.3,
		[
			'Walnut coffee table for remodel my living room searches, compact apartments, and mid-century seating layouts.'
		],
		{ productType: 'coffee table', room: 'living room', material: 'wood', style: 'mid-century' }
	),
	product(
		'prod-022',
		'Ruggable Kamran Washable Area Rug 8x10',
		'Ruggable',
		'Home',
		399,
		4.5,
		[
			'Washable area rug for remodel my living room projects, layered seating areas, and homes with pets or kids.'
		],
		{ productType: 'area rug', room: 'living room', size: '8x10', washable: 'yes' }
	),
	product(
		'prod-023',
		'Philips Hue White and Color Ambiance Floor Lamp',
		'Philips Hue',
		'Home',
		249.99,
		4.4,
		[
			'Smart floor lamp for remodel my living room searches with app-controlled color scenes and warm white ambient lighting.'
		],
		{
			productType: 'floor lamp',
			room: 'living room',
			connection: 'wifi',
			useCase: 'ambient lighting'
		}
	),
	product(
		'prod-024',
		'Supergoop Unseen Sunscreen SPF 40',
		'Supergoop',
		'Beauty',
		38,
		4.6,
		[
			'Invisible daily sunscreen for summer essentials, beach bags, travel kits, and outdoor routines.'
		],
		{ productType: 'sunscreen', season: 'summer', spf: '40', useCase: 'sun protection' }
	),
	product(
		'prod-025',
		'Yeti Rambler 26 oz Water Bottle',
		'Yeti',
		'Outdoors',
		40,
		4.8,
		['Insulated water bottle for summer essentials, hikes, beach days, commuting, and gym bags.'],
		{ productType: 'water bottle', season: 'summer', insulation: 'double wall' }
	),
	product(
		'prod-026',
		'Coleman Portable Quad Chair with Cooler',
		'Coleman',
		'Outdoors',
		44.99,
		4.5,
		[
			'Folding outdoor chair with side cooler and cup holder for summer essentials, camping, tailgates, and parks.'
		],
		{ productType: 'camp chair', season: 'summer', useCase: ['camping', 'park'] }
	),
	product(
		'prod-027',
		'Herman Miller Aeron Chair Size B - Graphite',
		'Herman Miller',
		'Office',
		1495,
		4.8,
		[
			'Premium office chair with PostureFit SL support, breathable mesh, adjustable arms, and long-workday ergonomics.'
		],
		{ productType: 'office chair', ergonomic: 'yes', qualityTier: 'premium', material: 'mesh' }
	),
	product(
		'prod-028',
		'Steelcase Gesture Ergonomic Office Chair',
		'Steelcase',
		'Office',
		1424,
		4.7,
		[
			'Premium office chair designed for modern sitting postures with adjustable arms, seat depth, lumbar support, and durable frame.'
		],
		{ productType: 'office chair', ergonomic: 'yes', qualityTier: 'premium', material: 'fabric' }
	),
	product(
		'prod-029',
		'Branch Ergonomic Chair Pro',
		'Branch',
		'Office',
		499,
		4.4,
		[
			'Mid-priced ergonomic office chair with adjustable lumbar, tilt, seat depth, and breathable back.'
		],
		{ productType: 'office chair', ergonomic: 'yes', qualityTier: 'midrange' }
	),
	product(
		'prod-030',
		'IKEA Markus Office Chair',
		'IKEA',
		'Office',
		289,
		4.1,
		[
			'Budget office chair with tall mesh back and basic tilt lock. Related result but not premium.'
		],
		{ productType: 'office chair', ergonomic: 'basic', qualityTier: 'budget' }
	)
];

const templates = [
	{
		category: 'Audio',
		types: [
			'wireless earbuds',
			'Bluetooth speaker',
			'soundbar',
			'open-back headphones',
			'USB microphone'
		],
		modifiers: ['noise reducing', 'portable', 'home theater', 'studio monitor', 'work call'],
		attributes: ['bluetooth', 'USB-C', 'water resistant', 'active noise cancellation', 'multipoint']
	},
	{
		category: 'Apparel',
		types: [
			'cotton t-shirt',
			'linen shirt',
			'straight jeans',
			'running shorts',
			'hoodie',
			'rain jacket'
		],
		modifiers: [
			'organic cotton',
			'relaxed fit',
			'stretch denim',
			'packable',
			'midweight',
			'washed'
		],
		attributes: ['blue', 'gray', 'black', 'cotton', 'denim', 'linen', 'water resistant']
	},
	{
		category: 'Accessories',
		types: [
			'phone case',
			'charging stand',
			'USB-C hub',
			'laptop sleeve',
			'mouse pad',
			'keyboard wrist rest'
		],
		modifiers: [
			'MagSafe compatible',
			'slim protective',
			'desk setup',
			'travel ready',
			'ergonomic',
			'clear'
		],
		attributes: ['iPhone 17', 'iPhone 17 Pro', 'MacBook Air', 'gel', 'cloth', 'aluminum']
	},
	{
		category: 'Furniture',
		types: ['sofa', 'coffee table', 'media console', 'accent chair', 'bookcase', 'side table'],
		modifiers: [
			'living room',
			'small space',
			'walnut',
			'performance fabric',
			'modular',
			'mid-century'
		],
		attributes: ['living room', 'oak', 'walnut', 'fabric', 'storage', 'apartment']
	},
	{
		category: 'Home',
		types: [
			'area rug',
			'floor lamp',
			'air purifier',
			'robot vacuum',
			'throw blanket',
			'storage basket'
		],
		modifiers: ['washable', 'smart home', 'quiet', 'pet friendly', 'warm white', 'living room'],
		attributes: ['living room', 'bedroom', 'washable', 'HEPA', 'wool', 'LED']
	},
	{
		category: 'Office',
		types: ['office chair', 'standing desk', 'monitor arm', 'desk lamp', 'cable tray', 'foot rest'],
		modifiers: [
			'ergonomic',
			'premium',
			'height adjustable',
			'mesh back',
			'lumbar support',
			'compact'
		],
		attributes: ['office', 'ergonomic', 'premium', 'black', 'white', 'standing']
	},
	{
		category: 'Kitchen',
		types: [
			'espresso machine',
			'coffee grinder',
			'air fryer',
			'chef knife',
			'mixing bowl set',
			'food scale'
		],
		modifiers: [
			'stainless steel',
			'programmable',
			'compact',
			'precision',
			'dishwasher safe',
			'barista'
		],
		attributes: ['steel', 'ceramic', 'coffee', 'meal prep', 'digital', 'nonstick']
	},
	{
		category: 'Outdoors',
		types: ['water bottle', 'cooler', 'camp chair', 'hiking backpack', 'sun hat', 'beach towel'],
		modifiers: ['summer', 'insulated', 'packable', 'trail ready', 'quick dry', 'UV protection'],
		attributes: ['summer', 'camping', 'beach', 'trail', 'insulated', 'lightweight']
	},
	{
		category: 'Beauty',
		types: [
			'sunscreen',
			'moisturizer',
			'cleanser',
			'retinol serum',
			'lip balm',
			'mineral SPF stick'
		],
		modifiers: ['fragrance free', 'summer', 'sensitive skin', 'daily', 'hydrating', 'matte finish'],
		attributes: ['SPF 30', 'SPF 40', 'summer', 'sensitive skin', 'hydrating', 'travel size']
	},
	{
		category: 'Electronics',
		types: ['laptop', 'tablet', '4K monitor', 'smartwatch', 'mesh router', 'portable SSD'],
		modifiers: ['OLED', 'ultralight', 'creator', 'productivity', 'Wi-Fi 7', 'rugged'],
		attributes: ['USB-C', '4K', 'OLED', 'Wi-Fi 7', '1TB', 'travel']
	}
];

const colors = ['Black', 'White', 'Navy', 'Blue', 'Gray', 'Sage', 'Natural', 'Charcoal'];
const suffixes = [
	'2026 Edition',
	'Pro',
	'Plus',
	'Everyday',
	'Studio',
	'Traveler',
	'Home Kit',
	'Core'
];
const adjectives = [
	'durable',
	'lightweight',
	'quiet',
	'premium',
	'compact',
	'reliable',
	'soft-touch',
	'adjustable'
];
const productTypeCounters = new Map();

let seed = 20260722;
function random() {
	seed = (seed * 1664525 + 1013904223) % 4294967296;
	return seed / 4294967296;
}

function pick(items) {
	return items[Math.floor(random() * items.length)];
}

function priceFor(category, index) {
	const ranges = {
		Audio: [39, 449],
		Apparel: [14, 168],
		Accessories: [9, 129],
		Furniture: [89, 2299],
		Home: [18, 599],
		Office: [24, 1595],
		Kitchen: [12, 899],
		Outdoors: [14, 399],
		Beauty: [7, 68],
		Grocery: [5, 36],
		Fitness: [14, 799],
		Automotive: [8, 549],
		Electronics: [49, 1899]
	};
	const [min, max] = ranges[category] ?? [10, 500];
	const raw = min + random() * (max - min);
	return Number((Math.round(raw * 4) / 4 + (index % 2 ? 0.99 : 0)).toFixed(2));
}

function product(
	id,
	title,
	brand,
	category,
	price,
	rating,
	descriptionParts,
	attributes = {},
	compatibility
) {
	return {
		id,
		title,
		description: descriptionParts.join(' '),
		category,
		brand,
		price,
		rating,
		createdAt: new Date(Date.UTC(2026, 0, 1 + Number(id.slice(-3)))).toISOString(),
		attributes,
		...(compatibility ? { compatibility } : {})
	};
}

function generatedProduct(index) {
	const template = templates[index % templates.length];
	const brand = pick(brandsByCategory[template.category]);
	const type = pick(template.types);
	const modifier = pick(template.modifiers);
	const color = pick(colors);
	const suffix = pick(suffixes);
	const attributeA = pick(template.attributes);
	const attributeB = pick(template.attributes);
	const adjectiveA = pick(adjectives);
	const adjectiveB = pick(adjectives);
	const counterKey = `${brand}-${type}`;
	const counter = (productTypeCounters.get(counterKey) ?? 0) + 1;
	productTypeCounters.set(counterKey, counter);
	const title = `${brand} ${modifier} ${type} - ${color} ${suffix} ${counter}`;
	const id = `prod-${String(index).padStart(3, '0')}`;

	const compatibility =
		type === 'phone case'
			? [pick(['iPhone 17', 'iPhone 17 Pro', 'iPhone 16', 'Samsung Galaxy S26'])]
			: undefined;

	return product(
		id,
		title,
		brand,
		template.category,
		priceFor(template.category, index),
		Number((3.6 + random() * 1.3).toFixed(1)),
		[
			`${adjectiveA} ${type} for ${modifier} shopping needs.`,
			`Includes ${attributeA}, ${attributeB}, ${color.toLowerCase()} finish, and ${adjectiveB} construction.`,
			`Merchandising notes keep enough catalog signal for relevance judgments without making every match obvious.`
		],
		{
			productType: type,
			color: color.toLowerCase(),
			modifier,
			materialOrFeature: [attributeA, attributeB],
			qualitySignal: adjectiveB
		},
		compatibility
	);
}

const products = [...targetProducts];
while (products.length < 500) {
	products.push(generatedProduct(products.length + 1));
}

const prettierConfig = (await prettier.resolveConfig('data/products.json')) ?? {};
const formattedProducts = await prettier.format(JSON.stringify(products), {
	...prettierConfig,
	filepath: 'data/products.json'
});

writeFileSync('data/products.json', formattedProducts);
console.log(`Generated ${products.length} products`);
