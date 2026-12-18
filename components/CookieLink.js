'use client';
import { openCookieInstellingen } from './CookieBanner';

export default function CookieLink({ className }) {
  return (
    <button type="button" className={className} onClick={openCookieInstellingen}>
      Cookie-instellingen
    </button>
  );
}
