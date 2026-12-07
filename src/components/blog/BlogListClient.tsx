"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BLOG_POSTS } from "@/data/blog";

export function BlogListClient() {
  const categories = ["All", ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const posts =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <section className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
      <div className="w-[92%] max-w-[1140px] mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider border cursor-pointer transition-colors ${
                  active
                    ? "bg-[var(--yellow)] text-black border-[var(--yellow)]"
                    : "bg-[var(--bg-card)] text-[var(--text-body)] border-[var(--yellow-border)] hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-[18px] overflow-hidden shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-[var(--yellow-border-hover)]"
            >
              <Link href={`/blog/${post.slug}`} className="block relative h-[220px] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>
              <div className="flex flex-col flex-1 p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--yellow-light)] mb-2">
                  {post.date} &bull; {post.category}
                </p>
                <h2 className="text-[22px] sm:text-[24px] text-[var(--yellow)] mb-3">
                  <Link href={`/blog/${post.slug}`} className="no-underline hover:underline">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-[16px] leading-[1.6] text-[var(--text-body)] mb-5 flex-1">
                  {post.excerpt}
                </p>
                <div className="pt-3 border-t border-white/10">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--yellow)] no-underline hover:underline"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
