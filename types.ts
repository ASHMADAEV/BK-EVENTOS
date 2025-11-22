export type Language = 'pt' | 'en' | 'fr' | 'es' | 'de';

export type CategoryKey = 'all' | 'wedding' | 'capoeira' | 'social' | 'portrait';

export interface Project {
  id: number;
  title: string;
  categoryKey: CategoryKey; // Chave interna para lógica
  categoryLabel: string;    // Texto para exibição
  imageUrl: string;
  description?: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: React.ElementType;
  priceRange?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: React.ElementType;
}

export interface NavLink {
  name: string;
  path: string;
}