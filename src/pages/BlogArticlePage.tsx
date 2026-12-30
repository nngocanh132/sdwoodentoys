import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Eye, Heart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { ASSET_IMAGES } from '../data/seed';
import { localizeBlog } from '../i18n/contentEn';
import { formatDateVN } from '../lib/format';
import { Link } from '../lib/router';

interface BlogArticlePageProps {
  slug: string;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({ slug }) => {
  const { state, incrementBlogView, toggleBlogLike } = useStore();
  const { lang, t } = useLanguage();
  const rawPost = state.blogPosts.find((b) => b.slug === slug && b.published);

  useEffect(() => {
    if (rawPost) {
      incrementBlogView(rawPost.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawPost?.id]);

  if (!rawPost) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1
          className="text-[26px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.blog.notFoundTitle}
        </h1>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.blog.backToBlog}</span>
        </Link>
      </div>
    );
  }

  const post = localizeBlog(rawPost, lang);
  const isLiked = state.likedBlogIds.includes(post.id);
  const relatedProducts = state.products.filter(
    (p) => p.active && post.relatedProductIds.includes(p.id)
  );

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5C6459] mb-5">
        <Link to="/" className="hover:text-[#496B4A]">
          {t.common.home}
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/blog" className="hover:text-[#496B4A]">
          {t.common.blog}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#343B32] truncate">{post.category}</span>
      </div>

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5C6459] mb-3">
          <span className="font-medium text-[#496B4A]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{formatDateVN(post.publishedAt, lang)}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>{post.authorLabel}</span>
        </div>

        <h1
          className="text-[28px] sm:text-[38px] font-extrabold text-[#343B32] leading-[1.18]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {post.title}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[#4C5449]">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-[13px] text-[#5C6459] tabular-nums">
            <Eye className="w-4 h-4" />
            <span>
              {post.views} {t.blog.viewsSuffix}
            </span>
          </span>
          <button
            type="button"
            onClick={() => toggleBlogLike(post.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-[13px] font-medium transition-colors ${
              isLiked
                ? 'bg-[#496B4A] border-[#496B4A] text-white'
                : 'bg-white border-[#D8CCB9] text-[#343B32] hover:border-[#496B4A]'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
            <span className="tabular-nums">
              {isLiked ? t.blog.liked : t.blog.like} ({post.likes})
            </span>
          </button>
        </div>
      </header>

      <div className="relative rounded-2xl overflow-hidden border border-[#E5DACB] mb-10 bg-[#F5EBDD]">
        <img
          src={post.imageUrl ?? ASSET_IMAGES.blog}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full aspect-[16/9] object-cover"
        />
      </div>

      <div className="space-y-8 text-[16px] leading-[1.75] text-[#343B32]">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2
              className="text-[22px] sm:text-[24px] font-extrabold text-[#343B32] mb-3"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {section.heading}
            </h2>
            <div className="space-y-3 text-[#4C5449]">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* CTA Box */}
      <div className="mt-12 bg-[#E8EDE4] border border-[#D3DEC9] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3
            className="text-[19px] font-bold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.blog.ctaBoxTitle}
          </h3>
          <p className="text-[14px] text-[#4C5449] mt-1">{t.blog.ctaBoxDesc}</p>
        </div>
        <Link
          to="/toy-finder"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B] whitespace-nowrap shrink-0"
        >
          <span>{t.blog.ctaBoxBtn}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#E5DACB]">
          <h2
            className="text-[22px] font-extrabold text-[#343B32] mb-6"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.blog.relatedProductsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
