import React, { useEffect, useState } from 'react';
import { ArrowRight, Eye, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { ASSET_IMAGES } from '../data/seed';
import { localizeBlog } from '../i18n/contentEn';
import { formatDateVN } from '../lib/format';
import { Link } from '../lib/router';

export const BlogPage: React.FC = () => {
  const { state, trackEvent } = useStore();
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    trackEvent('page_view', 'Góc học tập', '/blog');
  }, [trackEvent]);

  const publishedRaw = state.blogPosts.filter((b) => b.published);
  const categories = Array.from(new Set(publishedRaw.map((b) => b.category)));
  const getCategoryLabel = (canonicalCategory: string) => {
    if (lang === 'vi') return canonicalCategory;
    const match = publishedRaw.find((b) => b.category === canonicalCategory);
    return match ? localizeBlog(match, lang).category : canonicalCategory;
  };

  const visibleRaw =
    selectedCategory === 'all'
      ? publishedRaw
      : publishedRaw.filter((b) => b.category === selectedCategory);
  const visible = visibleRaw.map((post) => localizeBlog(post, lang));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[13px] text-[#5C6459] mb-2">
          <Link to="/" className="hover:text-[#496B4A]">
            {t.common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#343B32]">{t.common.blog}</span>
        </div>
        <h1
          className="text-[28px] sm:text-[36px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.blog.title}
        </h1>
        <p className="mt-2 text-[15px] text-[#5C6459] max-w-2xl">{t.blog.subtitle}</p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`sd-btn px-4 py-2 rounded-lg text-[13px] font-medium ${
            selectedCategory === 'all'
              ? 'bg-[#496B4A] text-white sd-btn-primary'
              : 'bg-white border border-[#E5DACB] text-[#343B32] hover:border-[#496B4A]'
          }`}
        >
          {t.blog.allCategories} ({publishedRaw.length})
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`sd-btn px-4 py-2 rounded-lg text-[13px] font-medium ${
              selectedCategory === cat
                ? 'bg-[#496B4A] text-white sd-btn-primary'
                : 'bg-white border border-[#E5DACB] text-[#343B32] hover:border-[#496B4A]'
            }`}
          >
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((post) => (
          <article
            key={post.id}
            className="group sd-card bg-white border border-[#E5DACB] rounded-xl overflow-hidden flex flex-col hover:border-[#C5D1B8]"
          >
            <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-[#F5EBDD]">
              <img
                src={post.imageUrl ?? ASSET_IMAGES.blog}
                alt={post.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-2 text-[12px] text-[#5C6459] mb-2">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{formatDateVN(post.publishedAt, lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <Link
                to={`/blog/${post.slug}`}
                className="text-[18px] font-bold text-[#343B32] leading-snug group-hover:text-[#496B4A] transition-colors mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {post.title}
              </Link>

              <p className="text-[14px] text-[#5C6459] leading-relaxed mb-4 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-3 border-t border-[#F0E6D8] flex items-center justify-between text-[12px] text-[#5C6459]">
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> {post.views}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> {post.likes}
                  </span>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#496B4A] hover:underline"
                >
                  {t.blog.readMore} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
