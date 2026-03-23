export const siteConfig = {
  name: "Pranay Kharabe",
  role: "Senior Software Engineer",
  email: "pranaykharabe.work+portfolio@gmail.com",
  socials: {
    github: "https://github.com/pranaykharabe",
    linkedin: "https://linkedin.com/in/pranaykharabe/",
  },
};

export const featureToggles = {
  ai_enabled: true,
  blog_enabled: false,
  donate_enabled: true,
  analytics_enabled: true,
  projects_enabled: true,
  services_enabled: true,
};

export type FeatureKey = keyof typeof featureToggles;

export function isFeatureEnabled(feature: FeatureKey): boolean {
  // In production, this can be fetched from a DB or Edge Config
  return featureToggles[feature];
}
