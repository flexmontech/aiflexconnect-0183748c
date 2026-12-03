import { createFileRoute } from '@tanstack/react-router';
import { PageShell, Block } from '@/components/PageShell';

export const Route = createFileRoute('/privacy')({
  head: () => ({ meta: [
    { title: 'Privacy Policy — AI FLEX Connect' },
    { name: 'description', content: 'How AI FLEX Connect collects, stores and protects your information.' },
    { property: 'og:title', content: 'Privacy Policy — AI FLEX Connect' },
    { property: 'og:description', content: 'How AI FLEX Connect handles your information.' },
  ] }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <PageShell label="Legal" title="Privacy Policy" intro="Last updated: December 2026. This page explains what information we collect and how we use it.">
    <Block title="What we collect"><p>When you join our community we collect your full name, email address and, if you choose to upload one, your résumé (PDF or Word, up to 5 MB). We do not ask for payment details.</p></Block>
    <Block title="How we use it"><p>We use your details to contact you about community membership, AI tips, education and relevant AI work opportunities. We do not sell your information.</p></Block>
    <Block title="Where it is stored"><p>Your details are kept in our secure cloud database, and résumés in private file storage that is not publicly accessible. Only the AI FLEX Connect team can access them.</p></Block>
    <Block title="Visitor analytics"><p>We use Lovable's built-in analytics. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify you. Lovable collects this data for us. <a className="text-crimson underline" href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
      <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links are clicked. Detailed data is kept for 90 days and daily summaries for a year.</p>
      <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p></Block>
    <Block title="Cookies"><p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p></Block>
    <Block title="Outside content"><p>Our news sections show headlines from public AI publications, and links to other websites open those sites, which have their own privacy policies.</p></Block>
    <Block title="Your rights"><p>You can ask us to see, correct or delete your information at any time by contacting the AI FLEX Connect team. We keep join requests only as long as needed for the community.</p></Block>
  </PageShell>;
}
