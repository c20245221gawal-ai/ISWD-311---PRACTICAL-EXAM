export interface TravelMethod {
  title: string;
  description: string;
}

export interface TravelPeriod {
  period: string;
  description: string;
}

export const travelMethods: TravelMethod[] = [
  { title: "By bus from Manila", description: "Long-distance buses travel north to Vigan. Allow approximately 8–10 hours, depending on the operator, traffic, and road conditions; verify current schedules before departure." },
  { title: "By private vehicle", description: "Travel via the North Luzon Expressway and major northern highways. The drive may take around 6–8 hours, depending on route, traffic, stops, and road conditions." },
  { title: "By air and land", description: "Fly to Laoag and continue to Vigan by land. The road journey is roughly 2 hours, but connection times and road conditions vary; verify current flight and transport schedules." },
];

export const travelPeriods: TravelPeriod[] = [
  { period: "November to February", description: "Generally cooler weather, popular for walking through the heritage district." },
  { period: "March to May", description: "Warmer and generally drier weather; carry water and sun protection." },
  { period: "June to October", description: "Rainy season with possible typhoons. Weather conditions can change quickly." },
];

export const transportation = [
  "Walking around the heritage district",
  "Traditional kalesa rides",
  "Local tricycles",
  "Public transportation",
];

export const visitorEtiquette = [
  "Respect historic buildings and cultural properties.",
  "Ask permission before photographing local residents.",
  "Keep heritage streets clean.",
  "Respect religious sites and traditions.",
  "Support local artisans and traditional crafts.",
  "Follow local tourism guidelines.",
];
