"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

interface TocItem {
  id: string;
  text: string;
}

export const DocToc = ({
  title,
  overview,
}: {
  title: string;
  overview: string;
}) => {
  const pathname = usePathname();
  const [items, setItems] = useState<TocItem[]>([]);
  const [active, setActive] = useState("main");

  // 本文の h2 から目次を生成（id が無ければ付与）
  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("#main h2")
    );
    const next = headings.map((h, i) => {
      if (!h.id) h.id = `toc-${i + 1}`;
      return { id: h.id, text: h.textContent?.trim() ?? "" };
    });
    setItems(next.filter((i) => i.text));
    setActive("main");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-80px 0px -65% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <aside className="docs-toc" aria-label={title}>
      <h2>{title}</h2>
      <a href="#main" aria-current={active === "main" ? "true" : undefined}>
        {overview}
      </a>
      {items.map((i) => (
        <a
          key={i.id}
          href={`#${i.id}`}
          aria-current={active === i.id ? "true" : undefined}
        >
          {i.text}
        </a>
      ))}
    </aside>
  );
};
