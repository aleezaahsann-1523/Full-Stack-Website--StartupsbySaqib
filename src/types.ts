export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  category: "Photoshoot" | "Photo Editing" | "Video Shoot" | "Video Editing" | "Web Development" | "Shopify" | "3D Product Shoot";
  title: string;
  imageUrl: string;
  videoUrl?: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  rating: number;
  imageUrl: string;
}

export interface LeadSubmission {
  id: string;
  type: "project" | "schedule" | "contact";
  timestamp: string;
  data: {
    // Project info
    firstName?: string;
    lastName?: string;
    category?: string;
    budget?: string;
    requirements?: string;
    // Call info
    name?: string;
    email: string;
    date?: string;
    time?: string;
    notes?: string;
    // Contact info
    subject?: string;
    message?: string;
  };
}
