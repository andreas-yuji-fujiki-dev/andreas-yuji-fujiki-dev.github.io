import {
  Bot,
  Braces,
  Cloud,
  Cpu,
  CreditCard,
  Database,
  FileCode2,
  GitBranch,
  GitPullRequest,
  Layers,
  Network,
  ScanEye,
  Server,
  Sparkles,
  Terminal,
  Wand2,
  Workflow,
} from 'lucide-react';
import { Language } from '../types/portfolio';
import './TechMarquee.scss';

interface TechMarqueeProps {
  lang: Language;
}

const AI_ITEMS = [
  { label: 'Claude', icon: Sparkles },
  { label: 'Antigravity', icon: Cpu },
  { label: 'Prompt Engineering', icon: Wand2 },
  { label: 'AI Code Review', icon: GitPullRequest },
  { label: 'LLM Agents', icon: Bot },
  { label: 'OCR & Vision', icon: ScanEye },
  { label: 'AI Workflows', icon: Workflow },
  { label: 'Self-Hosted AI', icon: Server },
];

const STACK_ITEMS = [
  { label: 'TypeScript', icon: FileCode2 },
  { label: 'React', icon: Layers },
  { label: 'React Native', icon: Layers },
  { label: 'Svelte', icon: Braces },
  { label: 'Node.js', icon: Terminal },
  { label: 'NestJS', icon: Cpu },
  { label: 'Microservices', icon: Network },
  { label: 'Express.js', icon: Server },
  { label: 'Prisma ORM', icon: Database },
  { label: 'MariaDB / MySQL', icon: Database },
  { label: 'Cloudflare', icon: Cloud },
  { label: 'AWS', icon: Cloud },
  { label: 'Azure', icon: Cloud },
  { label: 'SCSS / CSS3', icon: FileCode2 },
  { label: 'PHP', icon: Braces },
  { label: 'Laravel', icon: Layers },
  { label: 'Omarchy Linux', icon: Terminal },
  { label: 'Ubuntu Server', icon: Server },
  { label: 'Asaas API', icon: CreditCard },
  { label: 'Git & GitHub', icon: GitBranch },
];

export function TechMarquee({ lang }: TechMarqueeProps) {
  return (
    <div className="tech-marquee" aria-label="Carrossel de IA e Stacks">
      <div className="marquee-row">
        <span className="marquee-row__label">
          {lang === 'pt' ? 'ECOSSISTEMA I.A' : 'AI ECOSYSTEM'}
        </span>
        <div className="marquee-viewport">
          <div className="marquee-track marquee-track--ai">
            {[...AI_ITEMS, ...AI_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={`ai-${idx}`} className="marquee-item marquee-item--ai">
                  <Icon size={14} className="marquee-item__icon" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="marquee-row">
        <span className="marquee-row__label">
          {lang === 'pt' ? 'STACKS & CLOUD' : 'STACKS & CLOUD'}
        </span>
        <div className="marquee-viewport">
          <div className="marquee-track marquee-track--stack">
            {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={`stack-${idx}`} className="marquee-item">
                  <Icon size={14} className="marquee-item__icon" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
