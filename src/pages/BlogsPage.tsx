import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, ChevronRight, Clock, User } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from '../data/cloudrData';
import editorialTeamImg from '../assets/images/editorial_library_insights_1798624661159.jpg';
import closingGuidesImg from '../assets/images/cloud_partners_ecosystem_1798624660621.jpg';

interface BlogsPageProps {
  mode?: 'list' | 'article';
}

export const BlogsPage: React.FC<BlogsPageProps> = ({ mode = 'list' }) => {
  const { category, slug } = useParams<{ category?: string; slug?: string }>();

  if (mode === 'article' && slug) {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (!article) {
      return (
        <div className="pt-32 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white text-center px-4">
          <h1 className="text-3xl font-extrabold text-[#1D54A6] dark:text-sky-300">Article Not Found</h1>
          <Link to="/blogs" className="inline-flex items-center gap-2 mt-6 text-sm font-bold text-[#1D54A6] dark:text-sky-300 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Back to Blogs
          </Link>
        </div>
      );
    }

    return (
      <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to="/blogs" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Blogs</Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link to={`/blogs/${article.categorySlug}`} className="hover:text-[#1D54A6] dark:hover:text-sky-300">
                {article.category}
              </Link>
            </nav>
            <Link
              to={`/blogs/${article.categorySlug}`}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1D54A6] dark:text-sky-300 hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to {article.category}
            </Link>
          </div>

          <header className="space-y-5">
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {article.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {article.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {article.readTime}</span>
            </div>
          </header>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 h-72 sm:h-96 bg-[#1B314E]">
            <img
              src={article.image}
              alt={article.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white dark:bg-[#112847] rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700/60 shadow-lg space-y-8">
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
              {article.excerpt}
            </p>

            {article.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-extrabold text-[#1D54A6] dark:text-sky-300">{section.heading}</h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{section.body}</p>
                {section.bullets && (
                  <ul className="space-y-2 pt-1 pl-5 list-disc text-sm sm:text-base text-slate-700 dark:text-slate-200">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono px-3 py-1 rounded-md bg-[#F4F7FB] dark:bg-[#17365E] text-slate-700 dark:text-sky-200 border border-slate-200 dark:border-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-700/60 bg-gradient-to-br from-[#0B1D36] to-[#1B3D68] text-white grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 p-8 flex flex-col justify-center space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-300 font-bold">
                Continue Exploring
              </span>
              <h3 className="text-2xl font-extrabold">More Engineering Guides & Case Studies</h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Read technical deep dives written by our cloud architects, data engineers, and AI specialists.
              </p>
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 text-sm font-bold text-sky-300 hover:text-white transition-colors pt-1"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="md:col-span-5 min-h-[190px] bg-[#0B1D36]">
              <img
                src={closingGuidesImg}
                alt="Global connected cloud architecture insights"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </article>
      </div>
    );
  }

  const activeCategory = category ? BLOG_CATEGORIES.find((c) => c.slug === category) : undefined;
  const filteredArticles = activeCategory
    ? BLOG_ARTICLES.filter((a) => a.categorySlug === activeCategory.slug)
    : BLOG_ARTICLES;

  return (
    <div className="pt-28 pb-24 min-h-screen bg-[#F4F7FB] dark:bg-[#0B1D36] text-slate-900 dark:text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
          <Link to="/" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/blogs" className="hover:text-[#1D54A6] dark:hover:text-sky-300">Blogs</Link>
          {activeCategory && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#1D54A6] dark:text-sky-300 font-bold">{activeCategory.name}</span>
            </>
          )}
        </nav>

        <div className="bg-gradient-to-br from-[#0B1D36] via-[#122C4F] to-[#1B3D68] rounded-[2rem] overflow-hidden text-white shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-9 sm:p-12 space-y-4 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-sky-300 text-xs font-mono uppercase tracking-widest font-bold">
              <BookOpen className="w-4 h-4" />
              <span>Insights & Publications</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
              {activeCategory ? activeCategory.name : 'Engineering Blogs & Guides'}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              {activeCategory
                ? activeCategory.description
                : 'Deep technical articles, enterprise transformation case studies, and reference architecture guides from Zion Logic Global Systems.'}
            </p>
          </div>
          <div className="lg:col-span-5 relative min-h-[250px] bg-[#0B1D36]">
            <img
              src={editorialTeamImg}
              alt="Engineering team reviewing architecture guides"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#122C4F]/55 lg:via-transparent" />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <Link
            to="/blogs"
            className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
              !activeCategory
                ? 'bg-[#1D54A6] text-white shadow-md'
                : 'bg-white dark:bg-[#112847] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#1D54A6]/50'
            }`}
          >
            All Insights
          </Link>
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/blogs/${cat.slug}`}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeCategory?.slug === cat.slug
                  ? 'bg-[#1D54A6] text-white shadow-md'
                  : 'bg-white dark:bg-[#112847] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#1D54A6]/50'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Featured Article Spotlight */}
        {filteredArticles.length > 0 && (
          <Link
            to={`/blogs/article/${filteredArticles[0].slug}`}
            className="bg-white dark:bg-[#112847] rounded-[2rem] overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-xl grid grid-cols-1 lg:grid-cols-12 group"
          >
            <div className="lg:col-span-6 h-64 lg:h-auto min-h-[280px] overflow-hidden bg-[#0B1D36]">
              <img
                src={filteredArticles[0].image}
                alt={filteredArticles[0].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#1D54A6] dark:text-sky-300 font-bold uppercase tracking-wider">
                <span>Featured</span>
                <span aria-hidden="true">·</span>
                <span>{filteredArticles[0].category}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors leading-snug">
                {filteredArticles[0].title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {filteredArticles[0].excerpt}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {filteredArticles[0].date} · {filteredArticles[0].readTime}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                  <span>Read Featured Guide</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          </Link>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(filteredArticles.length > 1 ? filteredArticles.slice(1) : filteredArticles).map((article, idx) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <Link
                to={`/blogs/article/${article.slug}`}
                className="h-full bg-white dark:bg-[#112847] rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-lg hover:-translate-y-1.5 hover:border-[#1D54A6]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="h-44 overflow-hidden bg-[#1B314E] relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D36]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-5 text-[11px] font-mono uppercase tracking-wider text-sky-200 font-bold">
                    {article.category}
                  </span>
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {article.date} · {article.readTime}
                    </div>
                    <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#1D54A6] dark:group-hover:text-sky-300 transition-colors leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#1D54A6] dark:text-sky-300">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
