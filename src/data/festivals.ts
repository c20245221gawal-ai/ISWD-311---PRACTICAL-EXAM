export interface Festival {
  id: string;
  name: string;
  description: string;
  usualPeriod: string;
  image: string;
  alt: string;
  activities: string[];
  highlights: string[];
}

export const festivals: Festival[] = [
  {
    id: "city-fiesta",
    name: "Vigan City Fiesta",
    description: "An annual religious and community celebration honoring the city's patron saint.",
    usualPeriod: "January",
    image: "/images/festivals/city-fiesta-placeholder.svg",
    alt: "Vigan City Fiesta event photo placeholder; an event photograph is not currently available",
    activities: ["Religious activities", "Community gatherings", "Cultural presentations"],
    highlights: ["Patron saint celebrations", "Community spirit", "Vigan cultural performances"],
  },
  {
    id: "longganisa-festival",
    name: "Longganisa Festival",
    description: "A celebration of Vigan's famous garlic-flavored longganisa and local food traditions.",
    usualPeriod: "January, associated with the city fiesta",
    image: "/images/festivals/longganisa-festival.jpg",
    alt: "Street dancers celebrating Vigan's Longganisa Festival",
    activities: ["Local food activities", "Culinary presentations", "Cultural and community performances"],
    highlights: ["Vigan longganisa", "Garlic-flavored local cuisine", "Community celebrations"],
  },
  {
    id: "binatbatan",
    name: "Viva Vigan Binatbatan Festival of the Arts",
    description: "A cultural celebration showcasing Vigan's traditional weaving, heritage, arts, and local creativity.",
    usualPeriod: "May",
    image: "/images/festivals/binatbatan-festival.jpg",
    alt: "Performers taking part in the Binatbatan Festival of the Arts",
    activities: ["Traditional weaving demonstrations", "Street dancing", "Cultural performances", "Arts activities"],
    highlights: ["Binatbatan traditions", "Traditional textiles", "Heritage and street arts"],
  },
  {
    id: "raniag",
    name: "Raniag Festival",
    description: "A cultural celebration featuring illuminated displays and creative presentations.",
    usualPeriod: "October",
    image: "/images/festivals/raniag-festival.jpg",
    alt: "Illuminated lanterns from Raniag Twilight Festival",
    activities: ["Lantern displays", "Illuminated attractions", "Community activities"],
    highlights: ["Creative illuminated displays", "Lantern installations", "Evening community atmosphere"],
  },
];
