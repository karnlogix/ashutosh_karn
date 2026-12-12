import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { SeoHead } from '../components/seo/SeoHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FinalCtaSection } from '../components/home/FinalCtaSection';
import { RESOURCE_ARTICLES, ResourceArticle } from '../data/articlesData';

const ARTICLE_CATEGORIES: Array<'All' | ResourceArticle['category']> = [
  'All',
  'GST',
  'Income Tax',
  'TDS',
  'Bookkeeping & MIS',
  'Business Compliance',
];

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResourceArticle['category']>(
    'All',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESOURCE_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <>
      <SeoHead
        title="Resources & Indian Tax, GST & Bookkeeping Guides | Ashutosh Karn"
        description="Practical, date-aware guides on GST registration, GSTR-1 vs GSTR-3B, ITR filing, Old vs New tax regime, TDS returns, LLP compliance, and bookkeeping in India."
        path="/resources"
      />

      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Resources' }]} />

          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2457D6] mb-2">
              RESOURCES &amp; KNOWLEDGE CENTRE
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101C35] leading-tight">
              Indian Accounting, Taxation &amp; Compliance Guides
            </h1>
            <p className="text-base text-slate-600 mt-3.5 leading-relaxed">
              Clear, date-aware reference articles designed to help founders, freelancers, and
              business owners navigate Indian GST, Income Tax, TDS, LLP compliance, and monthly
              bookkeeping—with direct references to official government portals.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter articles by topic"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F9FC] border border-slate-200 rounded-md"
            >
              {ARTICLE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#101C35] text-white'
                        : 'text-slate-600 hover:text-[#101C35] hover:bg-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides (e.g. GSTR-2B, TDS)..."
                aria-label="Search articles"
                className="w-full pl-9 pr-3.5 py-2 min-h-[42px] text-sm bg-white border border-slate-300 rounded-md text-[#101C35] placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F9FC] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-lg p-10 text-center">
              <p className="font-display text-base font-bold text-[#101C35]">
                No guides matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="text-sm text-slate-600 mt-1.5">
                Try clearing your search filter or selecting another category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#2457D6] hover:bg-[#1B46B2] rounded-md"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-white border border-slate-200 hover:border-slate-300 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <p className="text-xs text-slate-500">
                      {article.category} &middot; {article.publishedDate} &middot;{' '}
                      {article.readingTime}
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#101C35] mt-2.5 leading-snug">
                      <Link
                        to={`/resources/${article.slug}`}
                        className="hover:text-[#2457D6] transition-colors"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Reviewed: {article.lastReviewed}
                    </span>
                    <Link
                      to={`/resources/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457D6] hover:text-[#1B46B2]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
