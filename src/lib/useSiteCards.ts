import { useEffect, useState } from 'react';
import { SiteCard, SiteCardPage } from '../types';
import { FirebaseService } from '../services/firebaseService';

export function useSiteCards(page?: SiteCardPage): SiteCard[] {
  const [cards, setCards] = useState<SiteCard[]>(() => FirebaseService.getSiteCards(page));

  useEffect(() => {
    setCards(FirebaseService.getSiteCards(page));
    return FirebaseService.onChange(() => {
      setCards(FirebaseService.getSiteCards(page));
    });
  }, [page]);

  return cards;
}

export function findSiteCard(
  cards: SiteCard[],
  id: string,
  fallback: Partial<SiteCard> & { title: string; content: string }
): SiteCard {
  const found = cards.find((c) => c.id === id);
  if (found) return found;
  return {
    id,
    page: fallback.page || 'home',
    section: fallback.section || 'general',
    title: fallback.title,
    subtitle: fallback.subtitle,
    badge: fallback.badge,
    content: fallback.content,
    bullets: fallback.bullets,
    linkUrl: fallback.linkUrl,
    sortOrder: fallback.sortOrder ?? 0,
  };
}

export function getSectionSiteCards(cards: SiteCard[], section: string): SiteCard[] {
  return cards
    .filter((c) => c.section === section)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
