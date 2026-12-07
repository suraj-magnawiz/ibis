import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IbisButton } from "@/components/ui/IbisButton";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { BLOG_POSTS } from "@/data/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative bg-black pt-12 pb-28 sm:pt-16 sm:pb-32">
        <div className="w-[90%] max-w-[900px] mx-auto relative z-[5]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[var(--yellow-light)] no-underline hover:underline mb-5"
          >
            &larr; Back to Blog
          </Link>
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--yellow-light)] mb-2">
            {post.date} &bull; {post.category} &bull; {post.author}
          </p>
          <h1 className="text-[28px] sm:text-[38px] lg:text-[42px] font-black italic text-[var(--yellow)] mb-7">
            {post.title}
          </h1>
          <div className="relative w-full h-[260px] sm:h-[380px] rounded-xl overflow-hidden border border-[var(--yellow-border)] shadow-2xl">
            <Image src={post.image} alt={post.title} fill priority className="object-cover" />
          </div>
        </div>
        <WaveDivider variant="to-charcoal" />
      </section>

      <article className="bg-[var(--bg-charcoal)] py-14 sm:py-16">
        <div className="w-[90%] max-w-[840px] mx-auto space-y-6">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              {sec.heading && (
                <h2 className="text-[24px] sm:text-[28px] text-[var(--yellow)] pt-2">
                  {sec.heading}
                </h2>
              )}
              {sec.subheading && (
                <h3 className="text-[20px] sm:text-[22px] text-[var(--yellow-light)] pt-1">
                  {sec.subheading}
                </h3>
              )}
              {sec.paragraphs?.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[17px] leading-[1.7] text-[var(--text-body)] m-0"
                >
                  {para}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-none m-0 p-0 space-y-2.5 pt-1">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="relative pl-5 text-[16.5px] leading-[1.65] text-[var(--text-body)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.62em] w-2 h-2 rounded-full bg-[var(--yellow)]"
                      />
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {post.faqs && post.faqs.length > 0 && (
            <section className="pt-8 mt-8 border-t border-[var(--yellow-border)] space-y-5">
              <h2 className="text-[24px] sm:text-[28px] text-[var(--yellow)]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {post.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="bg-[var(--bg-card)] border border-[var(--yellow-border)] rounded-lg p-5"
                  >
                    <h3 className="text-[18px] text-white mb-2">{faq.question}</h3>
                    <p className="text-[16px] leading-[1.6] text-[var(--text-body)] m-0">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10 bg-[var(--bg-card)] border border-[var(--yellow-border-hover)] rounded-xl p-7 text-center">
            <h3 className="text-[22px] text-[var(--yellow)] mb-2">
              Need Equipments, Filter Media, or Spare Parts?
            </h3>
            <p className="text-[16px] text-[var(--text-body)] mb-5">
              Explore our full Equipments Catalogue or send your machine details to our engineering and parts team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <IbisButton href="/equipments" size="md">
                Browse Equipments
              </IbisButton>
              <IbisButton href="/contact-us" variant="outline" size="md">
                Request a Quote
              </IbisButton>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
