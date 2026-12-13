'use client';

import { useEffect } from 'react';
import { initRoom, type NbPage } from './initRoom';

export default function RoomClient({ locale, nb }: { locale: 'en' | 'ar'; nb: NbPage[] }) {
  const key = JSON.stringify(nb);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => initRoom({ locale, nb }), [locale, key]);
  return null;
}
