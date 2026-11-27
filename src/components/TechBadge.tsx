import { useState } from 'react';

const TECH_ICON_URLS: Record<string, string> = {
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  'React / Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  'Next.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
  'React Native': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  'React Native (Expo)': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  Expo: 'https://cdn.simpleicons.org/expo/6366F1',
  NestJS: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  'Java / Spring Boot': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
  'Java Spring Boot': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg',
  Python: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
  'Socket.IO': 'https://cdn.simpleicons.org/socketdotio/06B6D4',
  'AWS DynamoDB': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dynamodb/dynamodb-original.svg',
  'AWS S3 / EC2 / Chime': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  'AWS Chime': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  'AWS S3': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  'MySQL / SQL Server': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  SQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  Redis: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg',
  RabbitMQ: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg',
  'MQTT / ESP32': 'https://cdn.simpleicons.org/espressif/E7352C',
  'Three.js': 'https://cdn.simpleicons.org/threedotjs/0EA5E9',
  Docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
  Turborepo: 'https://cdn.simpleicons.org/turborepo/EF4444',
  Prisma: 'https://cdn.simpleicons.org/prisma/0EA5E9',
  Playwright: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg',
  Capacitor: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/capacitor/capacitor-original.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  Vercel: 'https://cdn.simpleicons.org/vercel/0EA5E9',
  OpenRouter: 'https://cdn.simpleicons.org/openai/10A37F',
};

interface TechBadgeProps {
  name: string;
  size?: 'sm' | 'md';
}

export default function TechBadge({ name, size = 'md' }: TechBadgeProps) {
  const [imgError, setImgError] = useState(false);
  const iconUrl = TECH_ICON_URLS[name];

  const pad = size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-2.5 sm:px-3 py-1.5 text-xs sm:text-[13px]';
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  return (
    <span
      className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-slate-100 hover:bg-cyan-50 dark:bg-white/[0.05] dark:hover:bg-cyan-500/15 border border-slate-200 dark:border-white/[0.1] hover:border-cyan-400/50 font-medium text-slate-800 dark:text-slate-100 transition-colors ${pad}`}
    >
      {iconUrl && !imgError ? (
        <img
          src={iconUrl}
          alt={name}
          onError={() => setImgError(true)}
          className={`${iconSize} object-contain shrink-0`}
        />
      ) : (
        <span className="w-2 h-2 rounded-full bg-cyan-500 shrink-0" />
      )}
      <span>{name}</span>
    </span>
  );
}
