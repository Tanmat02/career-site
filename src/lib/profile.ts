import "server-only";
import profile from "../../content/profile/profile.json";

export type Metric = { value: string; label: string };
export type Project = {
  slug: string; group: string; title: string; role: string; period: string; summary: string;
  metrics: Metric[]; image: string; imageAlt: string; post: string | null;
};
export type Profile = {
  name: string; role: string; headline: string; intro: string; school: string;
  links: { label: string; href: string }[];
  projects: Project[];
  education: { title: string; lines: string[] }[];
  next: { title: string; text: string };
};

export const PROFILE = profile as Profile;
