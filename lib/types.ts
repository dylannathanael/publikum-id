export type UserRole = "pemred" | "editor" | "wartawan";

export type RubricName =
  | "NASIONAL"
  | "KAPITAL"
  | "KRONIK"
  | "URBAN & TECH"
  | "OPINI";

export type RubricSlug =
  | "nasional"
  | "kapital"
  | "kronik"
  | "urban-tech"
  | "opini";

export type ArticleStatus = "draft" | "in_review" | "published" | "archived";

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  avatar_url: string;
  role: UserRole;
  bio: string;
  created_at: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ArticleSummary {
  id: string;
  slug: string;
  title: string;
  deck: string;
  rubric: RubricName;
  tags: string[];
  author_name: string;
  published_at: string | null;
  is_breaking: boolean;
  is_featured: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  deck: string;
  rubric: RubricName;
  status: ArticleStatus;
  is_breaking: boolean;
  is_featured: boolean;
  cover_image_url: string;
  cover_image_caption: string;
  cover_image_credit: string;
  summary_points: string[];
  timeline_events: TimelineEvent[];
  sources?: ArticleSource[];
  content_markdown: string;
  tags: string[];
  author_id: string;
  editor_id: string | null;
  author: Profile;
  editor?: Profile | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface RubricMeta {
  name: RubricName;
  slug: RubricSlug;
  label: string;
  description: string;
  shortDesc: string;
  useMonochrome: boolean;
}

export const RUBRICS: RubricMeta[] = [
  {
    name: "NASIONAL",
    slug: "nasional",
    label: "Nasional",
    description:
      "Kebijakan publik, dinamika pemerintahan, penegakan hukum, dan isu strategis Indonesia.",
    shortDesc: "Kebijakan publik, pemerintahan & hukum",
    useMonochrome: false,
  },
  {
    name: "KAPITAL",
    slug: "kapital",
    label: "Kapital",
    description:
      "Ekonomi makro, pasar modal, investasi, UMKM, perpajakan, karier, serta dampak finansial bagi warga.",
    shortDesc: "Ekonomi, bisnis, pajak & dampak finansial",
    useMonochrome: false,
  },
  {
    name: "KRONIK",
    slug: "kronik",
    label: "Kronik",
    description:
      "Format linimasa kronologis terverifikasi yang menelusuri runtutan peristiwa dari hulu ke hilir tanpa distorsi.",
    shortDesc: "Linimasa peristiwa terverifikasi",
    useMonochrome: true,
  },
  {
    name: "URBAN & TECH",
    slug: "urban-tech",
    label: "Urban & Tech",
    description:
      "Kultur kota, kecerdasan buatan, transformasi digital, mobilitas, dan gaya hidup kerja generasi muda.",
    shortDesc: "Kultur kota, AI & gaya hidup digital",
    useMonochrome: false,
  },
  {
    name: "OPINI",
    slug: "opini",
    label: "Opini",
    description:
      "Esai analisis tajam dan sudut pandang terkurasi dari pakar, akademisi, dan praktisi lapangan.",
    shortDesc: "Esai analisis & sudut pandang pakar",
    useMonochrome: true,
  },
];

export const RUBRIC_BY_SLUG: Record<RubricSlug, RubricMeta> = RUBRICS.reduce(
  (acc, item) => {
    acc[item.slug] = item;
    return acc;
  },
  {} as Record<RubricSlug, RubricMeta>
);

export const RUBRIC_BY_NAME: Record<RubricName, RubricMeta> = RUBRICS.reduce(
  (acc, item) => {
    acc[item.name] = item;
    return acc;
  },
  {} as Record<RubricName, RubricMeta>
);
