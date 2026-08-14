export type BusinessCeoModuleKey =
  | 'portfolio-specialist'
  | 'crm'
  | 'calendar'
  | 'documents'
  | 'hunting'
  | 'whatsapp'
  | 'studio'
  | 'advertising-design'
  | 'marketing-specialist'
  | 'developer'
  | 'partner-finder'
  | 'authorized-pool'
  | 'deed-tracking'
  | 'company-ceo';

export type BusinessCeoModuleDefinition = {
  key: BusinessCeoModuleKey;
  step?: number;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  actionLabel: string;
  accent: 'cyan' | 'violet' | 'blue';
};

export const BUSINESS_CEO_MODULES: {
  workflow: readonly BusinessCeoModuleDefinition[];
  secondary: readonly BusinessCeoModuleDefinition[];
} = {
  workflow: [
    {
      key: 'portfolio-specialist',
      step: 1,
      title: 'Portföyler',
      shortTitle: 'Portföyler',
      description: 'Aktif portföylerinizi ve ilan hazırlığını yönetin.',
      href: '/fabrika/portfoyler',
      actionLabel: 'Portföyleri aç',
      accent: 'cyan',
    },
    {
      key: 'crm',
      step: 2,
      title: 'CRM',
      shortTitle: 'CRM',
      description: 'Müşteri, malik ve fırsat kayıtlarını takip edin.',
      href: '/fabrika/crm',
      actionLabel: 'CRM’i aç',
      accent: 'cyan',
    },
    {
      key: 'calendar',
      step: 3,
      title: 'Takvim',
      shortTitle: 'Takvim',
      description: 'Görevleri, takipleri ve randevuları planlayın.',
      href: '/fabrika/takvim',
      actionLabel: 'Takvimi aç',
      accent: 'blue',
    },
    {
      key: 'documents',
      step: 4,
      title: 'Belgeler',
      shortTitle: 'Belgeler',
      description: 'Sözleşme, teklif ve işlem belgelerini yönetin.',
      href: '/fabrika/belgeler',
      actionLabel: 'Belgeleri aç',
      accent: 'blue',
    },
  ],
  secondary: [
    {
      key: 'hunting',
      title: 'Avcı',
      shortTitle: 'Avcı',
      description: 'Dış portföy fırsatlarını inceleyip CRM’e hazırlayın.',
      href: '/fabrika/avci',
      actionLabel: 'Avcı’yı aç',
      accent: 'cyan',
    },
    {
      key: 'whatsapp',
      title: 'WhatsApp',
      shortTitle: 'WhatsApp',
      description: 'Bağlantı durumunu ve müşteri mesajlaşmasını yönetin.',
      href: '/fabrika/whatsapp',
      actionLabel: 'WhatsApp’ı aç',
      accent: 'blue',
    },
    {
      key: 'deed-tracking',
      title: 'Tapu Takip',
      shortTitle: 'Tapu Takip',
      description: 'Tapu evraklarını ve işlem adımlarını takip edin.',
      href: '/fabrika/tapu-takip',
      actionLabel: 'Tapu takibini aç',
      accent: 'blue',
    },
  ],
} as const;

export type SalesConversationMessage = {
  id: string;
  role: string;
  content: string;
  createdAt: string;
};

export type SalesConversationStatus = 'NEW' | 'WAITING' | 'APPOINTMENT' | 'ACTIVE';

export function latestConversationMessage<T extends SalesConversationMessage>(
  messages: readonly T[]
) {
  return [...messages].sort(
    (left, right) =>
      new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
  )[0] ?? null;
}

export function deriveSalesConversationStatus({
  latestRole,
  messageCount,
  appointmentStatuses,
}: {
  latestRole: string | null;
  messageCount: number;
  appointmentStatuses: readonly string[];
}): SalesConversationStatus {
  if (
    appointmentStatuses.some((status) =>
      ['PENDING', 'APPROVED', 'CONFIRMED'].includes(status)
    )
  ) {
    return 'APPOINTMENT';
  }
  if (messageCount === 0) return 'NEW';
  if (latestRole === 'customer') return 'WAITING';
  return 'ACTIVE';
}
