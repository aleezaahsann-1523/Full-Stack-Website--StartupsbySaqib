import { ServiceItem, PortfolioItem, Testimonial } from "./types";

export const galleryImages = [
  {
    id: "g1",
    imageUrl: "Photos/infinity 2.jpg",
    title: "Scent Solitude Product Shoot",
    subtitle: "Aesthetic Glass Presentation"
  },
  {
    id: "g2",
    imageUrl: "Photos/Infinity wall.jpg",
    title: "Bespoke Cine Setup",
    subtitle: "Cinematic High-End Direction"
  },
  {
    id: "g3",
    imageUrl: "Photos/Office img.png",
    title: "Ambiance Audio Desk",
    subtitle: "Premium Podcast Capture"
  },
  {
    id: "g4",
    imageUrl: "Photos/systems.jpg",
    title: "High Fashion Portrait",
    subtitle: "Boutique Brand Campaign"
  },
  {
    id: "g5",
    imageUrl: "/Photos/Infinity wall.jpg",
    title: "Abstract Glass Form",
    subtitle: "3D Animation Simulation"
  },
  {
    id: "g6",
    imageUrl: "/Photos/sitting.jpg",
    title: "Creative Capture Lens",
    subtitle: "Studio Brand Storytelling"
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "product-shoot",
    title: "Product Shoot",
    description: "Professional commercial product photography designed for e-commerce, advertising, social media campaigns, catalogs, and brand storytelling. We create high-quality visuals that highlight product details, textures, and premium presentation.",
    iconName: "Camera"
  },
  {
    id: "podcast-production",
    title: "Podcast Production",
    description: "End-to-end podcast production including recording, editing, audio enhancement, multi-camera setups, branding assets, and distribution-ready content.",
    iconName: "Sliders"
  },
  {
    id: "video-production",
    title: "Video Production",
    description: "High-end 4K and 8K video production, cinematic storytelling, commercial shoots, branded content, motion graphics, VFX, color grading, and post-production services.",
    iconName: "Tv"
  },
  {
    id: "video-editing",
    title: "Video Editing",
    description: "Seamless pacing, custom sound design, soundscapes, dynamic typography, and high-fidelity grading.",
    iconName: "Film"
  },
  {
    id: "web-dev",
    title: "Web Development",
    description: "Fluid React applications, lighting-fast custom servers, architectural motion, and high-converting pages.",
    iconName: "Code"
  },
  {
    id: "shopify",
    title: "Shopify Store Development",
    description: "Elite headless stores, customized Theme implementations, subscriptions, and sub-second loading speeds.",
    iconName: "ShoppingBag"
  },
  {
    id: "3d-animation",
    title: "3D Animation",
    description: "Custom 3D animation, product visualization, CGI assets, animated commercials, explainer videos, and immersive brand experiences.",
    iconName: "Boxes"
  },
  {
    id: "ads-marketing",
    title: "Ads & Marketing",
    description: "Strategic advertising and marketing campaigns across social media, digital platforms, paid media, content marketing, and performance-driven brand growth.",
    iconName: "Sliders"
  }
];

export const portfolioData: PortfolioItem[] = [
  // Product Shoot
  {
    id: "p1",
    category: "Product Shoot",
    title: "Bin Kaab Dresses Shoot",
    imageUrl: "/Photos/p1.jpg",
    description: ""
  },
  {
    id: "p2",
    category: "Product Shoot",
    title: "Premium Bag Shoot",
    imageUrl: "/Photos/p2.png",
    description: ""
  },
  {
    id: "p3",
    category: "Product Shoot",
    title: "Scent Storm Fragrance Shoot",
    imageUrl: "/Photos/p3.png",
    description: ""
  },

  // Podcast Production
  {
    id: "p4",
    category: "Podcast Production",
    title: "idiaz by ZK Perfume Shoot",
    imageUrl: "/Photos/Aquatic.jpg",
    description: ""
  },
  {
    id: "p5",
    category: "Podcast Production",
    title: "idiaz by Zk Fragrance",
    imageUrl: "/Photos/Aura.png",
    description: ""
  },
  {
    id: "p6",
    category: "Podcast Production",
    title: "Scent Storm Petal Ambrosia Fragrance",
    imageUrl: "/Photos/Petal-Ambrosia.png",
    description: ""
  },

  // Video Production
  {
    id: "p7",
    category: "Video Production",
    title: "Monolith Red Cinema Capture",
    imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-professional-video-camera-42171-large.mp4",
    description: "Cinematic commercial campaign set under low key lighting."
  },
  {
    id: "p8",
    category: "Video Production",
    title: "Stabilized Horizon Sequences",
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=800",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cameraman-sliding-during-a-shoot-42175-large.mp4",
    description: "High-velocity fluid tracking shots for luxury mobility brands."
  },
  {
    id: "p9",
    category: "Video Production",
    title: "Hyper-Ambient Studio Campaign",
    imageUrl: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=800",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-recording-video-in-studio-with-camera-on-tripod-41611-large.mp4",
    description: "Cyberpunk stage production with immersive LED backdrops."
  },

  // Video Editing
  {
    id: "p10",
    category: "Video Editing",
    title: "Precision Cut Editorial",
    imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
    videoUrl: "/Videos/Florse.mp4",
    description: "Multi-layered timeline pacing and soundscape alignment."
  },
  {
    id: "p11",
    category: "Video Editing",
    title: "Luminance Grading Palette",
    imageUrl: "https://images.unsplash.com/photo-1621574539437-4b7cb63120b8?auto=format&fit=crop&q=80&w=800",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-post-production-software-color-correction-dashboard-42183-large.mp4",
    description: "Prograde color correction utilizing custom professional LUTs."
  },
  {
    id: "p12",
    category: "Video Editing",
    title: "Dynamic Kinetic Typo Layouts",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-close-up-of-video-editing-software-timeline-42185-large.mp4",
    description: "Complex typography synchronization and keyframing VFX."
  },

  // Web Development
  {
    id: "p13",
    category: "Web Development",
    title: "Ethereal Framer Portfolio",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
    description: "Immersive architectural portfolio utilizing React 19 and 3D curves."
  },
  {
    id: "p14",
    category: "Web Development",
    title: "Neoteric SaaS Interface",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
    description: "High-contrast modular control center and elegant widgets master."
  },
  {
    id: "p15",
    category: "Web Development",
    title: "Sub-zero Core API Dashboard",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    description: "Real-time backend control panel for rapid scaling startups."
  },

  // Shopify
  {
    id: "p16",
    category: "Shopify",
    title: "Onyx Perfume Boutique",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    description: "Immersive luxury e-commerce experience with interactive checkout."
  },
  {
    id: "p17",
    category: "Shopify",
    title: "Nomad Artisan Minimal Pack",
    imageUrl: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800",
    description: "Bespoke custom cart drawer integrations and fast conversion design."
  },
  {
    id: "p18",
    category: "Shopify",
    title: "Chronos Chronoscope Store",
    imageUrl: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800",
    description: "High-ticket automatic watch headless Shopify frontend with pre-orders."
  },

  // 3D Animation
  {
    id: "p19",
    category: "3D Animation",
    title: "Helios Glass Render",
    imageUrl: "https://images.unsplash.com/photo-1618005198143-e5283464405f?auto=format&fit=crop&q=80&w=800",
    description: "Spatial material shader testing of frosted refractive glass models."
  },
  {
    id: "p20",
    category: "3D Animation",
    title: "Marrow Cosmetic Mockups",
    imageUrl: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=800",
    description: "3D organic podium assembly under volumetric cloud atmosphere."
  },
  {
    id: "p21",
    category: "3D Animation",
    title: "Amorphous Silver Flow",
    imageUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=800",
    description: "Simulating heavy fluid textures for physical branding mockups."
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "t1",
    name: "Saad Sheikh",
    company: "Zardozi Apparel",
    role: "Marketing Director",
    review: "Working with Saqib's agency rebuilt our entire Shopify performance. Our conversion rate increased by 220% and the media campaigns they shot in Lahore are literally world-class. Absolute perfectionists.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t2",
    name: "Ayesha Virdi",
    company: "Kala Studio",
    role: "Founder",
    review: "The 3D product shoots they rendered for our modern skincare bottles looked more realistic than real photography could ever dream of. Elegant communication and hyper-premium delivery.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t3",
    name: "Kamran Malik",
    company: "Onyx Logistics",
    role: "CEO",
    review: "They developed a completely custom web frontend for our fleet management with fluid animations. The aesthetic matching premium design and clean performance has given us an unmatched competitive advantage.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t4",
    name: "Sofia Tariq",
    company: "The Luxe Co.",
    role: "Creative Director",
    review: "Saqib's editing team elevates standard media files into works of fine art. The color-grading they applied to our campaign films was stunning. Easily the best premium agency experience in the region.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200"
  }
];
