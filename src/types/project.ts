// src/types/project.ts

export type ProjectCategory = 'motion' | 'web' | 'graphic' | 'video';

export interface Project {
  /** Core identity */
  id: number; // ✅ ID NUMÉRIQUE
  slug: string; // utile pour SEO et URLs propres
  title: string;
  subtitle: string;
  category: ProjectCategory;

  /** Preview image for Projects grid */
  thumbnail: string; // ✅ NOUVEAU (obligatoire)

  /** Main media shown in project detail */
  heroMedia: {
    type: 'video' | 'image' | 'slider';
    src: string;
    poster?: string;
    images?: string[];
  };

  /** Tech & classification */
  tags: string[];
  tools: string[];

  /** Optional links (mainly for dev projects) */
  github?: string; // ✅ NOUVEAU (optionnel)
  liveUrl?: string; // (optionnel mais très utile)

  /** Project snapshot (quick facts) */
  snapshot: {
    client: string;
    industry: string;
    projectType: string;
    role: string;
    deliverables: string[];
    duration?: string;
  };

  /** Context & objectives */
  context: {
    clientDescription: string;
    situation: string;
    objective: string;
  };

  /** Challenges */
  challenge: {
    overview: string;
    points: string[];
  };

  /** What you did */
  responsibilities: string[];

  /** Process breakdown */
  process: {
    title: string;
    description: string;
    details: string[];
  }[];

  /** Skills & tools */
  skills: string[];

  toolsUsed: {
    name: string;
    category: string;
  }[];

  /** Results & value */
  result: {
    overview: string;
    valuePoints: string[];
  };

  /** Navigation */
  nextProjectId?: number;
}
