export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "riz" | "poissons" | "volailles" | "boissons" | "desserts";
  badge?: "SIGNATURE" | "POPULAIRE";
  image: string;
};

export const CATEGORIES = [
  { id: "tout", label: "Tout" },
  { id: "riz", label: "Riz & Grains" },
  { id: "poissons", label: "Poissons & Grillades" },
  { id: "volailles", label: "Volailles" },
  { id: "boissons", label: "Boissons" },
  { id: "desserts", label: "Desserts" },
] as const;

export const MENU: MenuItem[] = [
  { id: "fr-royal", name: "Royal Fried Rice", description: "Riz sauté aux épices royales, légumes, œuf", price: 2500, category: "riz", badge: "SIGNATURE", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800&q=80" },
  { id: "fr-blanc", name: "Riz Blanc Maison", description: "Riz nature accompagné de sauce", price: 1500, category: "riz", image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=800&q=80" },
  { id: "fr-jollof", name: "Riz Jollof Kings", description: "Version rouge épicée signature de la maison", price: 2800, category: "riz", badge: "POPULAIRE", image: "https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=800&q=80" },
  { id: "tilapia-braise", name: "Tilapia Braisée Royale", description: "Tilapia entier grillé, sauce tomate épicée, légumes", price: 4500, category: "poissons", badge: "SIGNATURE", image: "https://images.unsplash.com/photo-1535473895227-bdecb20fb157?w=800&q=80" },
  { id: "tilapia-frit", name: "Tilapia Frit Croustillant", description: "Tilapia frit doré, accompagné de plantain", price: 4000, category: "poissons", image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80" },
  { id: "poulet-braise", name: "Poulet Braisé Kings", description: "Demi-poulet grillé, marinade maison", price: 3500, category: "volailles", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80" },
  { id: "bissap", name: "Jus de Bissap Maison", description: "Boisson rafraîchissante à l'hibiscus", price: 500, category: "boissons", image: "https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=800&q=80" },
  { id: "eau", name: "Eau minérale", description: "Bouteille 50cl", price: 300, category: "boissons", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80" },
  { id: "biere", name: "Bières locales", description: "Awooyo, Pils ou Castel", price: 700, category: "boissons", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80" },
  { id: "soda", name: "Sodas", description: "Coca, Fanta, Sprite", price: 400, category: "boissons", image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=800&q=80" },
];

export const fmtPrice = (n: number) =>
  `${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} FCFA`;

export const WHATSAPP = "22890758686";
