'use client';

import { isValidElement, ReactNode, useRef } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { sanitizeExternalUrl } from '@/lib/projects-logic';
import { slugifyHeading } from '@/lib/readme-utils';

interface ReadmeMarkdownViewerProps {
  content: string;
}

function extractText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractText(node.props.children);
  }
  return '';
}

export default function ReadmeMarkdownViewer({ content }: ReadmeMarkdownViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleAnchorClick = (href: string) => {
    const rawSlug = href.replace(/^#/, '').replace(/^-+/, '');
    const container = containerRef.current;
    if (!container || !rawSlug) return;
    const target = container.querySelector<HTMLElement>(
      `[data-readme-slug="${rawSlug}"], [data-readme-slug="-${rawSlug}"]`
    );
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={containerRef}
      className="max-h-[540px] w-full overflow-y-auto rounded-xl border border-[#DCE1E4] bg-white p-5 text-sm leading-relaxed text-[#3C3E41] sm:p-7"
    >
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => {
            const slug = slugifyHeading(extractText(children));
            return (
              <h1
                data-readme-slug={slug}
                className="mb-3 mt-4 text-center text-xl font-bold tracking-tight text-[#1E2125] sm:text-2xl"
              >
                {children}
              </h1>
            );
          },
          h2: ({ children }) => {
            const slug = slugifyHeading(extractText(children));
            return (
              <h2
                data-readme-slug={slug}
                className="mb-3 mt-7 border-b border-[#DCE1E4] pb-2 text-lg font-bold tracking-tight text-[#1E2125]"
              >
                {children}
              </h2>
            );
          },
          h3: ({ children }) => {
            const slug = slugifyHeading(extractText(children));
            return (
              <h3
                data-readme-slug={slug}
                className="mb-2 mt-5 text-sm font-bold text-[#1E2125] sm:text-base"
              >
                {children}
              </h3>
            );
          },
          p: ({ children }) => <p className="my-2.5 leading-relaxed">{children}</p>,
          hr: () => <hr className="my-5 border-[#DCE1E4]" />,
          blockquote: ({ children }) => (
            <blockquote className="my-4 rounded-r-lg border-l-4 border-[#FF014F] bg-[#F8FAFC] px-4 py-2.5 text-xs leading-relaxed text-[#3C3E41] sm:text-sm">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="my-2.5 list-disc space-y-1.5 pl-5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2.5 list-decimal space-y-1.5 pl-5">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold">{children}</strong>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className) || String(children).includes('\n');
            if (isBlock) {
              return (
                <code className="font-mono text-xs leading-relaxed text-[#1E2125]">
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-[#ECF0F3] px-1.5 py-0.5 font-mono text-xs text-[#1E2125]">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-3 overflow-x-auto rounded-xl border border-[#DCE1E4] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#1E2125]">
              {children}
            </pre>
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-xl border border-[#DCE1E4]">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="border-b border-[#DCE1E4] bg-[#F8FAFC] text-[#1E2125]">
              {children}
            </thead>
          ),
          tbody: ({ children }) => (
            <tbody className="divide-y divide-[#DCE1E4] bg-white">{children}</tbody>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2.5 font-semibold text-[#1E2125]">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2.5 align-top leading-relaxed text-[#3C3E41]">
              {children}
            </td>
          ),
          a: ({ href, children }) => {
            if (!href) return <span>{children}</span>;
            if (href.startsWith('#')) {
              return (
                <button
                  type="button"
                  onClick={() => handleAnchorClick(href)}
                  className="font-semibold text-[#C4003B] underline-offset-2 hover:underline"
                >
                  {children}
                </button>
              );
            }
            const safeUrl = sanitizeExternalUrl(href);
            if (!safeUrl && !href.startsWith('mailto:')) {
              return <span>{children}</span>;
            }
            return (
              <a
                href={safeUrl ?? href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#C4003B] underline-offset-2 hover:underline"
              >
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            const safeSrc = typeof src === 'string' ? sanitizeExternalUrl(src) : undefined;
            if (!safeSrc) return null;
            const isBadge = safeSrc.includes('img.shields.io');
            if (isBadge) {
              return (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={safeSrc}
                  alt={alt || ''}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="my-1 mr-1 inline-block h-5 w-auto align-middle"
                />
              );
            }
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={safeSrc}
                alt={alt || ''}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="my-3 block h-auto w-full rounded-xl border border-[#DCE1E4] bg-[#F8FAFC] object-contain shadow-xs"
              />
            );
          },
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
