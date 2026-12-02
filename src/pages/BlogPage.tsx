import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useData } from '../context/DataContext';
import { usePageSEO } from '../utils/seo';

export default function BlogPage() {
  const { blogs } = useData();
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeBlogs = useMemo(() => blogs.filter((b) => b.active !== false), [blogs]);
  const selectedArticle = slug ? activeBlogs.find((b) => b.slug === slug) : null;

  usePageSEO({
    title: selectedArticle
      ? `${selectedArticle.title} | ELITE HOLIDAYS Travel Guides`
      : 'Blog & Travel Guides | Ayodhya, Varanasi & India Travel Tips – ELITE HOLIDAYS',
    description: selectedArticle
      ? selectedArticle.excerpt
      : 'Read practical travel guides on Ayodhya darshan, Varanasi Ganga Aarti, Prayagraj Sangam, and planning India holidays with Elite Holidays.',
    path: selectedArticle ? `/blog/${selectedArticle.slug}` : '/blog',
  });

  if (selectedArticle) {
    return (
      <article className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A7410] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Travel Guides</span>
          </Link>

          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-[#9A7410]">{selectedArticle.category}</span>
              {selectedArticle.readTime && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.readTime}</span>
                </>
              )}
              {selectedArticle.author && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.author}</span>
                </>
              )}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] leading-tight">
              {selectedArticle.title}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">{selectedArticle.excerpt}</p>
          </header>

          {selectedArticle.imageUrl && (
            <div className="aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 bg-[#0B192C]">
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-4 text-slate-700 leading-relaxed whitespace-pre-line text-base">
            {selectedArticle.content}
          </div>
        </div>
      </article>
    );
  }

  const categories = ['All', ...Array.from(new Set(activeBlogs.map((b) => b.category)))];
  const visible = activeBlogs.filter(
    (b) => selectedCategory === 'All' || b.category === selectedCategory
  );

  return (
    <div>
      <section className="bg-[#0B192C] text-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5C158]">
              <BookOpen className="w-4 h-4" />
              <span>Travel Intelligence &amp; Guides</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white">
              Blog &amp; Travel Guides
            </h1>
            <p className="text-base text-slate-300">
              Practical insights from our Ayodhya travel planners covering temple darshan logistics, highway routes, and seasonal holiday advisories.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-[#0B192C] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B192C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((article) => (
              <article
                key={article.id}
                className="border border-slate-200 rounded-lg overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow"
              >
                <Link to={`/blog/${article.slug}`} className="block aspect-[4/3] bg-[#0B192C] overflow-hidden">
                  {article.imageUrl ? (
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#E5C158] font-display text-xl p-6 text-center">
                      {article.category}
                    </div>
                  )}
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#9A7410]">
                      {article.category}
                      {article.readTime ? ` · ${article.readTime}` : ''}
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0B192C]">
                      <Link to={`/blog/${article.slug}`} className="hover:text-[#9A7410]">
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    to={`/blog/${article.slug}`}
                    className="text-xs font-semibold text-[#0B192C] hover:text-[#9A7410] pt-3 border-t border-slate-100"
                  >
                    Read Full Guide →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
