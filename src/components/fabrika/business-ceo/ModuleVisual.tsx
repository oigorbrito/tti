import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  Code2,
  ContactRound,
  Crosshair,
  FileCheck2,
  FileText,
  Handshake,
  Images,
  Megaphone,
  MessageCircle,
  Network,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';

import type { BusinessCeoModuleKey } from '@/lib/business-ceo-dashboard';

import styles from './BusinessCeoDashboard.module.css';

const iconMap = {
  'portfolio-specialist': BriefcaseBusiness,
  crm: ContactRound,
  calendar: CalendarDays,
  documents: FileText,
  hunting: Crosshair,
  whatsapp: MessageCircle,
  studio: Images,
  'advertising-design': Video,
  'marketing-specialist': Megaphone,
  developer: Code2,
  'partner-finder': Handshake,
  'authorized-pool': ShieldCheck,
  'deed-tracking': FileCheck2,
  'company-ceo': ChartNoAxesCombined,
} satisfies Record<BusinessCeoModuleKey, typeof Code2>;

const orbitIcons: Partial<Record<BusinessCeoModuleKey, typeof Code2[]>> = {
  'portfolio-specialist': [Building2, Sparkles, Images],
  crm: [ContactRound, MessageCircle, CalendarDays],
  calendar: [CalendarDays, MessageCircle, FileText],
  documents: [FileText, FileCheck2, Building2],
  hunting: [Crosshair, Building2, ContactRound],
  whatsapp: [MessageCircle, ContactRound, CalendarDays],
  'marketing-specialist': [Network, ChartNoAxesCombined, Megaphone],
  'partner-finder': [Network, Handshake, Building2],
  'authorized-pool': [Building2, ShieldCheck, Network],
};

export function ModuleVisual({
  moduleKey,
  compact = false,
}: {
  moduleKey: BusinessCeoModuleKey;
  compact?: boolean;
}) {
  const Icon = iconMap[moduleKey];
  const satellites = orbitIcons[moduleKey] || [Sparkles, Building2, Network];

  return (
    <span
      aria-hidden="true"
      className={compact ? styles.moduleVisualCompact : styles.moduleVisual}
      data-module={moduleKey}
    >
      <span className={styles.moduleGrid} />
      <span className={styles.moduleGlow} />
      <span className={styles.moduleCore}>
        <Icon />
      </span>
      {!compact
        ? satellites.slice(0, 3).map((Satellite, index) => (
            <span
              className={styles.moduleSatellite}
              data-position={index + 1}
              key={`${moduleKey}-${index}`}
            >
              <Satellite />
            </span>
          ))
        : null}
    </span>
  );
}
