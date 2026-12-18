import type { ServiceIncludeIcon } from '../content'
import {
  A11yIcon,
  AnalyticsIcon,
  CodeIcon,
  DevicesIcon,
  GaugeIcon,
  GitHubIcon,
  LinkedInIcon,
  PaletteIcon,
  SeoIcon,
  SparkIcon,
  TelegramIcon,
} from './icons'

export const factIcons = {
  code: CodeIcon,
  spark: SparkIcon,
  gauge: GaugeIcon,
}

export const includeIcons = {
  design: PaletteIcon,
  devices: DevicesIcon,
  speed: GaugeIcon,
  seo: SeoIcon,
  analytics: AnalyticsIcon,
  a11y: A11yIcon,
} satisfies Record<ServiceIncludeIcon, unknown>

export const socialIcons = {
  github: GitHubIcon,
  telegram: TelegramIcon,
  linkedin: LinkedInIcon,
}
