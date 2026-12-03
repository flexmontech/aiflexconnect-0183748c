import { createFileRoute } from '@tanstack/react-router';
import { PageShell, Block } from '@/components/PageShell';

export const Route = createFileRoute('/terms')({
  head: () => ({ meta: [
    { title: 'Terms of Service — AI FLEX Connect' },
    { name: 'description', content: 'Terms for using AI FLEX Connect.' },
    { property: 'og:title', content: 'Terms of Service — AI FLEX Connect' },
    { property: 'og:description', content: 'Terms for using AI FLEX Connect.' },
  ] }),
  component: TermsPage,
});

function TermsPage() {
  return <PageShell label="Legal" title="Terms of Service" intro="Last updated: December 2026. By using AI FLEX Connect you agree to these terms.">
    <Block title="What we offer"><p>AI FLEX Connect is an information and education platform. We list AI work platforms and share tips, reviews, advice and interview help. We are not an employer or recruiter and do not guarantee work, acceptance or pay.</p></Block>
    <Block title="Independent platforms"><p>Platforms listed here are independent companies. Any work you do for them is under their own terms, usually as an independent contractor. Always check a platform's eligibility, pay terms and current dates on its official site.</p></Block>
    <Block title="Information only"><p>Pay ranges, requirements and news are provided for guidance and may change. Nothing here is legal, tax or financial advice.</p></Block>
    <Block title="Community conduct"><p>Give accurate information when you join, don't upload anything you don't have the right to share, and don't misuse the site or other members.</p></Block>
    <Block title="Membership content"><p>Some education and expert advice is reserved for community members. Membership content is for your personal use and may not be resold or republished.</p></Block>
    <Block title="Changes"><p>We may update these terms. Continued use of the site means you accept the latest version.</p></Block>
  </PageShell>;
}
