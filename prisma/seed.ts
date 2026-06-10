import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  {
    name: "Astra Linen Blazer",
    slug: "astra-linen-blazer",
    category: "outerwear",
    price: 14800,
    inventory: 24,
    featured: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A relaxed linen blazer with precise tailoring, deep pockets, and a breathable half lining.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Nocturne Slip Dress",
    slug: "nocturne-slip-dress",
    category: "dresses",
    price: 12200,
    inventory: 31,
    featured: true,
    sizes: ["XS", "S", "M", "L"],
    description: "Bias-cut satin with adjustable straps and a fluid silhouette for evening or layered daywear.",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Arc Studio Trousers",
    slug: "arc-studio-trousers",
    category: "bottoms",
    price: 9800,
    inventory: 42,
    featured: true,
    sizes: ["28", "30", "32", "34", "36"],
    description: "Pleated wide-leg trousers made from a structured cotton blend with an adjustable side tab.",
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Orbit Knit Polo",
    slug: "orbit-knit-polo",
    category: "tops",
    price: 7600,
    inventory: 55,
    featured: false,
    sizes: ["S", "M", "L", "XL"],
    description: "A soft ribbed polo with a clean open collar and easy drape.",
    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Mariner Poplin Shirt",
    slug: "mariner-poplin-shirt",
    category: "tops",
    price: 6900,
    inventory: 64,
    featured: false,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Crisp organic cotton poplin, oversized cuffs, and a slightly curved hem.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1588359348347-9bc6cbbb689e?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Keystone Denim Jacket",
    slug: "keystone-denim-jacket",
    category: "outerwear",
    price: 13200,
    inventory: 18,
    featured: true,
    sizes: ["S", "M", "L", "XL"],
    description: "Stone-washed organic denim jacket with utility pockets and matte hardware.",
    images: [
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Solstice Rib Tank",
    slug: "solstice-rib-tank",
    category: "tops",
    price: 4200,
    inventory: 88,
    featured: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A substantial ribbed tank with a clean scoop neck and soft stretch recovery.",
    images: [
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Harbor Utility Overshirt",
    slug: "harbor-utility-overshirt",
    category: "outerwear",
    price: 11800,
    inventory: 33,
    featured: false,
    sizes: ["S", "M", "L", "XL"],
    description: "Garment-dyed cotton twill overshirt with roomy chest pockets and a relaxed fit.",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Vale Midi Skirt",
    slug: "vale-midi-skirt",
    category: "bottoms",
    price: 8900,
    inventory: 27,
    featured: true,
    sizes: ["XS", "S", "M", "L"],
    description: "A softly structured midi skirt with a hidden side zip and movement-friendly slit.",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Cove Relaxed Hoodie",
    slug: "cove-relaxed-hoodie",
    category: "activewear",
    price: 8400,
    inventory: 73,
    featured: false,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "Brushed fleece hoodie with a generous hood, kangaroo pocket, and ribbed side panels.",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Pulse Bike Shorts",
    slug: "pulse-bike-shorts",
    category: "activewear",
    price: 5200,
    inventory: 95,
    featured: false,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "High-rise compression shorts with a smooth waistband and phone pocket.",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Mirage Wrap Dress",
    slug: "mirage-wrap-dress",
    category: "dresses",
    price: 13600,
    inventory: 22,
    featured: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "A printed wrap dress with an adjustable tie waist and an easy below-knee length.",
    images: [
      "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Northstar Wool Coat",
    slug: "northstar-wool-coat",
    category: "outerwear",
    price: 24200,
    inventory: 14,
    featured: true,
    sizes: ["S", "M", "L", "XL"],
    description: "Double-faced wool blend coat with a clean lapel, interior tie, and smooth drape.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Frame Straight Denim",
    slug: "frame-straight-denim",
    category: "bottoms",
    price: 10400,
    inventory: 61,
    featured: false,
    sizes: ["26", "28", "30", "32", "34", "36"],
    description: "Straight-leg denim in a mid-blue wash with a comfortable high rise.",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1604176424472-9d7e558b7a74?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Luma Silk Scarf",
    slug: "luma-silk-scarf",
    category: "accessories",
    price: 5800,
    inventory: 48,
    featured: false,
    sizes: ["One Size"],
    description: "Printed silk twill scarf finished with hand-rolled edges.",
    images: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592878849122-facb97520f9e?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Atlas Leather Belt",
    slug: "atlas-leather-belt",
    category: "accessories",
    price: 6400,
    inventory: 67,
    featured: false,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Smooth leather belt with brushed metal hardware and five-hole adjustment.",
    images: [
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Dune Canvas Tote",
    slug: "dune-canvas-tote",
    category: "accessories",
    price: 7200,
    inventory: 52,
    featured: true,
    sizes: ["One Size"],
    description: "Structured recycled-canvas tote with leather handles and an interior zip pocket.",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Reef Camp Collar Shirt",
    slug: "reef-camp-collar-shirt",
    category: "tops",
    price: 7900,
    inventory: 46,
    featured: false,
    sizes: ["S", "M", "L", "XL"],
    description: "Lightweight camp collar shirt with corozo buttons and a relaxed vacation-ready cut.",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=1200&q=80"
    ]
  },
  {
    name: "Tempo Track Jacket",
    slug: "tempo-track-jacket",
    category: "activewear",
    price: 9600,
    inventory: 39,
    featured: true,
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Lightweight zip track jacket with breathable mesh lining and secure hand pockets.",
    images: [
      "https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
    ]
  }
];

async function main() {
  const categories = [
    { name: "Tops", slug: "tops", description: "Shirts, polos, knits, and refined essentials." },
    { name: "Bottoms", slug: "bottoms", description: "Trousers, denim, skirts, and everyday foundations." },
    { name: "Dresses", slug: "dresses", description: "Event-ready silhouettes and easy one-piece dressing." },
    { name: "Outerwear", slug: "outerwear", description: "Layering pieces for weather and polish." },
    { name: "Activewear", slug: "activewear", description: "Soft layers, stretch pieces, and movement essentials." },
    { name: "Accessories", slug: "accessories", description: "Belts, bags, scarves, and finishing touches." }
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category
    });
  }

  for (const product of products) {
    const { category: categorySlug, ...productData } = product;
    const category = await prisma.category.findUniqueOrThrow({ where: { slug: categorySlug } });
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: { ...productData, categoryId: category.id },
      create: { ...productData, categoryId: category.id }
    });
  }

  const passwordHash = await bcrypt.hash("admin12345", 12);
  await prisma.user.upsert({
    where: { email: "admin@stylesphere.dev" },
    update: { role: Role.ADMIN, passwordHash },
    create: {
      name: "StyleSphere Admin",
      email: "admin@stylesphere.dev",
      passwordHash,
      role: Role.ADMIN
    }
  });
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
