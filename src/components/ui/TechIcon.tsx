import type { ComponentType } from 'react';
import { FaAws } from 'react-icons/fa6';
import {
  SiApollographql,
  SiCloudflare,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGithubactions,
  SiGo,
  SiGooglegemini,
  SiGraphql,
  SiJavascript,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from 'react-icons/si';
import { Boxes, Cpu, Database, FlaskConical, GitBranch, Globe, Server, Smartphone, Sparkles } from 'lucide-react';

type IconComponent = ComponentType<{ className?: string; size?: number; 'aria-hidden'?: boolean }>;

const ICON_MATCHERS: [RegExp, IconComponent][] = [
  [/node\.?js/i, SiNodedotjs],
  [/typescript/i, SiTypescript],
  [/javascript/i, SiJavascript],
  [/next\.?js/i, SiNextdotjs],
  [/react native|mobile/i, Smartphone],
  [/react/i, SiReact],
  [/postgres/i, SiPostgresql],
  [/mysql/i, SiMysql],
  [/sqlite/i, SiSqlite],
  [/prisma/i, SiPrisma],
  [/python/i, SiPython],
  [/docker/i, SiDocker],
  [/aws|cloudfront|s3/i, FaAws],
  [/gemini|applied ai|ia aplicada|\bai\b/i, SiGooglegemini],
  [/nestjs/i, SiNestjs],
  [/express/i, SiExpress],
  [/\bgo\b/i, SiGo],
  [/apollo/i, SiApollographql],
  [/graphql/i, SiGraphql],
  [/tailwind/i, SiTailwindcss],
  [/firebase/i, SiFirebase],
  [/cloudflare/i, SiCloudflare],
  [/github actions/i, SiGithubactions],
  [/ci\/cd/i, GitBranch],
  [/qa|test|vitest|pytest/i, FlaskConical],
  [/c\+\+/i, SiCplusplus],
  [/zod/i, SiZod],
  [/queue|worker|fila|backend|api/i, Server],
  [/data|sql/i, Database],
  [/cloud|oci|caddy/i, Globe],
  [/container|concurrent|concorrente/i, Boxes],
  [/iot|system/i, Cpu],
];

export function TechIcon({
  name,
  size = 13,
  className = 'shrink-0 text-ochre',
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const match = ICON_MATCHERS.find(([regex]) => regex.test(name));
  const Icon = match ? match[1] : Sparkles;
  return <Icon size={size} className={className} aria-hidden={true} />;
}
