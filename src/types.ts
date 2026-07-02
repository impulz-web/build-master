export interface Service {
  id: string;
  title: string;
  description: string;
  fullDetails: string;
  iconName: string; // lucide icon identifier
}

export interface Project {
  id: string;
  name: string;
  category: string;
  location: string;
  year: number;
  description: string;
  imageUrl: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  metrics: { label: string; value: string }[];
}

export interface Leader {
  name: string;
  position: string;
  experience: number;
  expertise: string;
  imageUrl: string;
}

export interface Testimonial {
  name: string;
  company: string;
  project: string;
  rating: number;
  review: string;
  avatarUrl: string;
}

export interface OpenPosition {
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
}

export interface ActiveSite {
  id: string;
  name: string;
  location: string;
  progress: number;
  status: 'On Schedule' | 'Concrete Pour Phase' | 'Structural Steel Phase' | 'Interior Fitout' | 'Inspection Pending';
  workforce: number;
  temperature: string;
  lastSafetyAudit: string;
}

export interface SafetyMetric {
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
}
