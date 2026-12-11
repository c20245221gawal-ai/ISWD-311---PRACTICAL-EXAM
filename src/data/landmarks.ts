export interface Landmark {
  id: string;
  name: string;
  description: string;
  location: string;
  image: string;
  alt: string;
  highlights: string[];
  category: string;
}

export const landmarks: Landmark[] = [
  {
    id: "calle-crisologo",
    name: "Calle Crisologo",
    description: "A famous cobblestone street featuring preserved Spanish colonial architecture and ancestral houses.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/calle-crisologo.jpg",
    alt: "Historic ancestral houses and cobblestone street along Calle Crisologo",
    highlights: ["Preserved Spanish colonial architecture", "Ancestral houses", "Evening heritage walks"],
    category: "Historic District",
  },
  {
    id: "bantay-bell-tower",
    name: "Bantay Bell Tower",
    description: "A historic bell tower known for its traditional architecture and scenic surroundings.",
    location: "Bantay, Ilocos Sur (near Vigan)",
    image: "/images/landmarks/bantay-bell-tower.jpg",
    alt: "Historic Bantay Bell Tower overlooking the surrounding Ilocos landscape",
    highlights: ["Historic bell tower", "Scenic views", "Nearby heritage church"],
    category: "Religious Heritage",
  },
  {
    id: "plaza-salcedo",
    name: "Plaza Salcedo",
    description: "A historic public plaza featuring the Salcedo Obelisk, beautiful gardens, and a famous dancing fountain.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/plaza-salcedo.jpg",
    alt: "Plaza Salcedo public square in Vigan City",
    highlights: ["Discover Vigan's rich history and enjoy its beautiful Spanish colonial surroundings"],
    category: "PUBLIC SQUARE",
  },
  {
    id: "vigan-cathedral",
    name: "Vigan Cathedral",
    description: "A historic religious landmark representing the city's Spanish colonial heritage.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/vigan-cathedral.jpg",
    alt: "Facade of the Metropolitan Cathedral in Vigan",
    highlights: ["Spanish colonial architecture", "Religious heritage", "Historic plaza setting"],
    category: "Religious Heritage",
  },
  {
    id: "crisologo-museum",
    name: "Crisologo Museum",
    description: "A heritage museum preserving objects and historical memories connected to the Crisologo family and Vigan.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/crisologo-museum.jpg",
    alt: "Exhibit area inside the Crisologo Museum",
    highlights: ["Local political history", "Family collections", "Heritage house"],
    category: "Museum",
  },
  {
    id: "national-museum",
    name: "National Museum of the Philippines – Ilocos Regional Complex",
    description: "A museum destination featuring historical and cultural collections connected to the Ilocos region.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/national-museum.jpg",
    alt: "National Museum of the Philippines Ilocos Regional Complex in Vigan",
    highlights: ["Regional history", "Cultural collections", "Heritage education"],
    category: "Museum",
  },
  {
    id: "plaza-burgos",
    name: "Plaza Burgos",
    description: "A historic public square associated with the city's cultural life and local food traditions.",
    location: "Vigan City, Ilocos Sur",
    image: "/images/landmarks/plaza-burgos.jpg",
    alt: "Plaza Burgos and its monument in Vigan City",
    highlights: ["Local food culture", "Historic surroundings", "Heritage district"],
    category: "Public Square",
  },
];
