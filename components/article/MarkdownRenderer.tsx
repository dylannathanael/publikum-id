import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Article } from "@/lib/types";

interface MarkdownRendererProps {
  content: string;
  relatedInline?: Article | null;
}

function renderInlineFormatting(text: string): React.ReactNode[] {
  // Parse **bold**, *italic*, and [label](url) cleanly without unsafe HTML injection
  const tokens: React.ReactNode[] = [];
  const regex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\((https?:\/\/[^)\s]+|\/[^)\s]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyCounter = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      tokens.push(
        <strong key={`b-${keyCounter++}`}>{token.slice(2, -2)}</strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      tokens.push(<em key={`i-${keyCounter++}`}>{token.slice(1, -1)}</em>);
    } else if (token.startsWith("[")) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        tokens.push(
          <a
            key={`a-${keyCounter++}`}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            {label}
          </a>
        );
      }
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex));
  }
  return tokens;
}

export function MarkdownRenderer({
  content,
  relatedInline,
}: MarkdownRendererProps) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let paragraphCount = 0;
  let inlineInserted = false;

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Embedded image ![caption](url)
    const imgMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/);
    if (imgMatch) {
      const [, alt, src] = imgMatch;
      blocks.push(
        <figure key={`img-${i}`} className="my-8">
          <div className="overflow-hidden border border-[#E4E4E7] dark:border-[#27272A] bg-[#F4F4F0] dark:bg-[#141418]">
            <img
              src={src}
              alt={alt || "Foto ilustrasi berita"}
              className="w-full h-auto object-cover editorial-photo"
              loading="lazy"
            />
          </div>
          {alt && (
            <figcaption className="mt-2.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {alt}
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push(<h2 key={`h2-${i}`}>{line.slice(3).trim()}</h2>);
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(<h3 key={`h3-${i}`}>{line.slice(4).trim()}</h3>);
      i++;
      continue;
    }

    if (line.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote key={`bq-${i}`}>
          <p>{renderInlineFormatting(quoteLines.join(" "))}</p>
        </blockquote>
      );
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (
        i < lines.length &&
        (lines[i].trim().startsWith("- ") || lines[i].trim().startsWith("* "))
      ) {
        items.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <ul key={`ul-${i}`}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Standard paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].trim().startsWith("## ") &&
      !lines[i].trim().startsWith("### ") &&
      !lines[i].trim().startsWith("> ") &&
      !lines[i].trim().startsWith("- ") &&
      !lines[i].trim().startsWith("* ") &&
      !/^!\[(.*?)\]\((.*?)\)$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }

    paragraphCount++;
    blocks.push(
      <p key={`p-${i}`}>{renderInlineFormatting(paraLines.join(" "))}</p>
    );

    // Insert clean "Baca Juga" inline card after 2nd paragraph
    if (paragraphCount === 2 && relatedInline && !inlineInserted) {
      inlineInserted = true;
      blocks.push(
        <aside
          key="baca-juga-inline"
          aria-label="Baca Juga"
          className="my-8 border-y border-[#E4E4E7] dark:border-[#27272A] py-4"
        >
          <Link
            href={`/berita/${relatedInline.slug}`}
            className="group flex items-center justify-between gap-4"
          >
            <div>
              <span className="font-display text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#E11D2E]">
                Baca Juga • {relatedInline.rubric}
              </span>
              <p className="mt-1 font-display text-base font-bold leading-snug tracking-[-0.02em] text-[#0B0B0D] dark:text-white group-hover:text-[#E11D2E] transition-colors">
                {relatedInline.title}
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-[#52525B] group-hover:text-[#E11D2E] transition-colors" />
          </Link>
        </aside>
      );
    }
  }

  return <div className="article-prose">{blocks}</div>;
}
