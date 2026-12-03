import { createFileRoute } from '@tanstack/react-router';
import { PageShell, Block } from '@/components/PageShell';

const hubs = [
  ['DeepLearning.AI', 'https://www.deeplearning.ai/'],
  ['Hugging Face Learn', 'https://huggingface.co/learn'],
  ['Stanford HAI', 'https://hai.stanford.edu/'],
  ['Fast.ai', 'https://www.fast.ai/'],
  ['Google AI Essentials', 'https://grow.google/ai-essentials/'],
  ['Kaggle Learn', 'https://www.kaggle.com/learn'],
  ['OpenAI Research', 'https://openai.com/research'],
  ['Anthropic Research', 'https://www.anthropic.com/research'],
  ['MIT Technology Review — AI', 'https://www.technologyreview.com/topic/artificial-intelligence/'],
  ['arXiv — Artificial Intelligence', 'https://arxiv.org/list/cs.AI/recent'],
];

export const Route = createFileRoute('/about')({
  head: () => ({ meta: [
    { title: 'About — AI FLEX Connect' },
    { name: 'description', content: 'Mission, objectives and education & research mission of AI FLEX Connect.' },
    { property: 'og:title', content: 'About — AI FLEX Connect' },
    { property: 'og:description', content: 'Connecting everyday AI trainers to legitimate work and practical education.' },
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return <PageShell label="About" title="About AI FLEX Connect" intro="A simple home for AI model trainers: find legitimate AI work and learn how to do it well.">
    <Block title="Mission & vision"><p>We connect everyday workers, specialists and students with genuine human-in-the-loop AI training and evaluation work, and we demystify what that work involves — RLHF, prompt evaluation, red teaming and annotation.</p></Block>
    <Block title="Our objectives"><ul className="list-disc space-y-1 pl-5">
      <li>Transparent discovery of real AI work platforms, their owners, pay and requirements.</li>
      <li>Practical education: assessment tips, rubric skills and interview help.</li>
      <li>Honest guidance on pay, project stability and working across platforms.</li>
    </ul></Block>
    <Block title="Education & research mission"><p>High-quality human feedback is the foundation of safer, more reliable AI. We curate learning paths that help members grow from entry-level annotation into specialist evaluation roles, and we share research in plain language.</p></Block>
    <Block title="Recommended AI teaching hubs"><ul className="grid gap-2 sm:grid-cols-2">
      {hubs.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="font-medium text-crimson underline underline-offset-4">{n}</a></li>)}
    </ul></Block>
  </PageShell>;
}
