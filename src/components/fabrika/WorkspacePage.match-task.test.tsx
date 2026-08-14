import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { CrmExactWorkspace } from './WorkspacePage';

describe('CrmExactWorkspace match handoff', () => {
  it('shows follow-up action with score and reasons intact', () => {
    const markup = renderToStaticMarkup(
      <CrmExactWorkspace
        crmFilter="all"
        crmView="customers"
        onAddNote={vi.fn()}
        onCreateContact={vi.fn()}
        onCreateDeal={vi.fn()}
        onCreateMatchTask={vi.fn()}
        onCreateMatchViewing={vi.fn()}
        onCreateTask={vi.fn()}
        onEditContact={vi.fn()}
        onFilterChange={vi.fn()}
        onMoveDeal={vi.fn()}
        onQueryChange={vi.fn()}
        onScoreContact={vi.fn()}
        onSelectContact={vi.fn()}
        onViewChange={vi.fn()}
        profileView="overview"
        query=""
        saving={false}
        contacts={[
          {
            id: 'contact-a',
            name: 'Aylin Kaya',
            phone: '+905551112233',
            email: null,
            type: 'BUYER',
            stage: 'CONTACTED',
            source: 'WEB_FORM',
            desiredLocation: 'Alanya',
            desiredRoomCount: '3+1',
            budgetMin: 5000000,
            budgetMax: 7000000,
            notes: null,
            tags: [],
            score: 78,
            scoreReasons: ['Son 14 günde etkileşim kaydı var'],
            scoreSource: 'RULES',
            scoreUpdatedAt: '2026-08-14T10:00:00.000Z',
            consentStatus: 'GRANTED',
            nextActionAt: null,
            assignedMember: { id: 'member-a', name: 'Ayşe' },
            updatedAt: '2026-08-14T10:00:00.000Z',
          },
        ]}
        selectedContact={{
          id: 'contact-a',
          name: 'Aylin Kaya',
          phone: '+905551112233',
          email: null,
          type: 'BUYER',
          stage: 'CONTACTED',
          source: 'WEB_FORM',
          desiredLocation: 'Alanya',
          desiredRoomCount: '3+1',
          budgetMin: 5000000,
          budgetMax: 7000000,
          notes: null,
          tags: [],
          score: 78,
          scoreReasons: ['Son 14 günde etkileşim kaydı var'],
          scoreSource: 'RULES',
          scoreUpdatedAt: '2026-08-14T10:00:00.000Z',
          consentStatus: 'GRANTED',
          nextActionAt: null,
          assignedMember: { id: 'member-a', name: 'Ayşe' },
          updatedAt: '2026-08-14T10:00:00.000Z',
        }}
        selectedContactActivities={[]}
        selectedContactDeals={[]}
        selectedContactTasks={[]}
        workspace={{
          account: {
            id: 'company-a',
            companyName: 'Akar Group',
            ownerName: 'Efe',
            ownerEmail: null,
            slug: 'akar',
            subscriptionPlan: null,
            subscriptionStatus: null,
            subscriptionEndsAt: null,
            workspaceEnabled: true,
            createdAt: '2026-01-01T00:00:00.000Z',
          },
          permissions: {
            canManageTeam: true,
            canManageSecrets: true,
            canViewSubscription: true,
            canEditReports: true,
          },
          members: [],
          contacts: [
            {
              id: 'contact-a',
              name: 'Aylin Kaya',
              phone: '+905551112233',
              email: null,
              type: 'BUYER',
              stage: 'CONTACTED',
              source: 'WEB_FORM',
              desiredLocation: 'Alanya',
              desiredRoomCount: '3+1',
              budgetMin: 5000000,
              budgetMax: 7000000,
              notes: null,
              tags: [],
              score: 78,
              scoreReasons: ['Son 14 günde etkileşim kaydı var'],
              scoreSource: 'RULES',
              scoreUpdatedAt: '2026-08-14T10:00:00.000Z',
              consentStatus: 'GRANTED',
              nextActionAt: null,
              assignedMember: { id: 'member-a', name: 'Ayşe' },
              updatedAt: '2026-08-14T10:00:00.000Z',
            },
          ],
          properties: [],
          deals: [],
          tasks: [],
          matches: [
            {
              id: 'match-a',
              contactId: 'contact-a',
              propertyId: 'property-a',
              score: 87,
              reasons: ['Bölge tercihi eşleşiyor', 'Bütçe aralığında'],
              status: 'NEW',
              contact: {
                id: 'contact-a',
                name: 'Aylin Kaya',
                phone: '+905551112233',
              },
              property: {
                id: 'property-a',
                title: 'Deniz manzaralı daire',
                location: 'Alanya / Oba',
                roomCount: '3+1',
                price: 6500000,
              },
            },
          ],
          activities: [],
          metrics: {
            contacts: 1,
            activeProperties: 0,
            openDeals: 0,
            overdueTasks: 0,
            upcomingCriticalTasks: 0,
            pipelineValue: 0,
            wonCommission: 0,
            averageMatchScore: 87,
          },
        }}
      />
    );

    expect(markup).toContain('Takip oluştur');
    expect(markup).toContain('Ziyaret planla');
    expect(markup).toContain('%87 Eşleşme');
    expect(markup).toContain('Bölge tercihi eşleşiyor · Bütçe aralığında');
  });

  it('keeps match actions disabled while saving', () => {
    const markup = renderToStaticMarkup(
      <CrmExactWorkspace
        crmFilter="all"
        crmView="customers"
        onAddNote={vi.fn()}
        onCreateContact={vi.fn()}
        onCreateDeal={vi.fn()}
        onCreateMatchTask={vi.fn()}
        onCreateMatchViewing={vi.fn()}
        onCreateTask={vi.fn()}
        onEditContact={vi.fn()}
        onFilterChange={vi.fn()}
        onMoveDeal={vi.fn()}
        onQueryChange={vi.fn()}
        onScoreContact={vi.fn()}
        onSelectContact={vi.fn()}
        onViewChange={vi.fn()}
        profileView="overview"
        query=""
        saving={true}
        contacts={[
          {
            id: 'contact-a',
            name: 'Aylin Kaya',
            phone: '+905551112233',
            email: null,
            type: 'BUYER',
            stage: 'CONTACTED',
            source: 'WEB_FORM',
            desiredLocation: 'Alanya',
            desiredRoomCount: '3+1',
            budgetMin: 5000000,
            budgetMax: 7000000,
            notes: null,
            tags: [],
            score: 78,
            scoreReasons: ['Son 14 günde etkileşim kaydı var'],
            scoreSource: 'RULES',
            scoreUpdatedAt: '2026-08-14T10:00:00.000Z',
            consentStatus: 'GRANTED',
            nextActionAt: null,
            assignedMember: { id: 'member-a', name: 'Ayşe' },
            updatedAt: '2026-08-14T10:00:00.000Z',
          },
        ]}
        selectedContact={{
          id: 'contact-a',
          name: 'Aylin Kaya',
          phone: '+905551112233',
          email: null,
          type: 'BUYER',
          stage: 'CONTACTED',
          source: 'WEB_FORM',
          desiredLocation: 'Alanya',
          desiredRoomCount: '3+1',
          budgetMin: 5000000,
          budgetMax: 7000000,
          notes: null,
          tags: [],
          score: 78,
          scoreReasons: ['Son 14 günde etkileşim kaydı var'],
          scoreSource: 'RULES',
          scoreUpdatedAt: '2026-08-14T10:00:00.000Z',
          consentStatus: 'GRANTED',
          nextActionAt: null,
          assignedMember: { id: 'member-a', name: 'Ayşe' },
          updatedAt: '2026-08-14T10:00:00.000Z',
        }}
        selectedContactActivities={[]}
        selectedContactDeals={[]}
        selectedContactTasks={[]}
        workspace={{
          account: {
            id: 'company-a',
            companyName: 'Akar Group',
            ownerName: 'Efe',
            ownerEmail: null,
            slug: 'akar',
            subscriptionPlan: null,
            subscriptionStatus: null,
            subscriptionEndsAt: null,
            workspaceEnabled: true,
            createdAt: '2026-01-01T00:00:00.000Z',
          },
          permissions: {
            canManageTeam: true,
            canManageSecrets: true,
            canViewSubscription: true,
            canEditReports: true,
          },
          members: [],
          contacts: [],
          properties: [],
          deals: [],
          tasks: [],
          matches: [
            {
              id: 'match-a',
              contactId: 'contact-a',
              propertyId: 'property-a',
              score: 87,
              reasons: ['Bölge tercihi eşleşiyor'],
              status: 'NEW',
              contact: {
                id: 'contact-a',
                name: 'Aylin Kaya',
                phone: '+905551112233',
              },
              property: {
                id: 'property-a',
                title: 'Deniz manzaralı daire',
                location: 'Alanya / Oba',
                roomCount: '3+1',
                price: 6500000,
              },
            },
          ],
          activities: [],
          metrics: {
            contacts: 0,
            activeProperties: 0,
            openDeals: 0,
            overdueTasks: 0,
            upcomingCriticalTasks: 0,
            pipelineValue: 0,
            wonCommission: 0,
            averageMatchScore: 87,
          },
        }}
      />
    );

    expect(markup).toContain('Ziyaret planla');
    expect(markup).toContain('disabled');
  });
});
