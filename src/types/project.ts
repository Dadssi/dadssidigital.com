// src/types/project.ts

export type ProjectCategory = 'motion' | 'web' | 'graphic' | 'video';

export interface ProjectI18n {
  title?: string;
  subtitle?: string;
  tags?: string[];
  tools?: string[];
  liveLabel?: string;
  snapshot?: {
    client?: string;
    industry?: string;
    projectType?: string;
    role?: string;
    deliverables?: string[];
    duration?: string;
  };
  context?: {
    clientDescription?: string;
    situation?: string;
    objective?: string;
  };
  challenge?: {
    overview?: string;
    points?: string[];
  };
  responsibilities?: string[];
  process?: {
    title?: string;
    description?: string;
    details?: string[];
  }[];
  skills?: string[];
  toolsUsed?: {
    name?: string;
    category?: string;
  }[];
  result?: {
    overview?: string;
    valuePoints?: string[];
  };
}

export interface Project {
  /** Core identity */
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;

  /** Preview image for Projects grid */
  thumbnail: string;
  thumbnailSrcSet?: string;
  thumbnailSizes?: string;

  /** Main media shown in project detail */
  heroMedia: {
    type: 'video' | 'image' | 'slider';
    src: string; // for image/video main
    poster?: string; // for video
    images?: string[]; // for slider (gallery style)
  };

  /** Tech & classification */
  tags: string[];
  tools: string[];

  /** Optional links */
  github?: string;

  /**
   * ✅ liveUrl
   * - REQUIRED for web projects
   * - Optional for motion/video/graphic
   */
  liveUrl?: string;

  /** Optional label for the live URL button (ex: "View on Behance") */
  liveLabel?: string;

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

  /**
   * ✅ Navigation
   * Now that you route by slug, keep nextProjectSlug instead of id
   */
  nextProjectSlug?: string;

  /** Optional translations */
  i18n?: {
    fr?: ProjectI18n;
  };
}
