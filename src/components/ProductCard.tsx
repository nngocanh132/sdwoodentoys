import React, { useState } from 'react';
import { Check, Eye, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { localizeCategory, localizeProduct } from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { Link } from '../lib/router';
import { Product } from '../types';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { lang, t } = useLanguage();
  const { state, currentCustomer, addToCart } = useStore();
  const localizedProduct = localizeProduct(product, lang);
  const rawCategory = state.categories.find((c) => c.id === product.categoryId);
  const category = rawCategory ? localizeCategory(rawCategory, lang) : undefined;
  const isOutOfStock = product.stock <= 0;
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product.id, 1);
    if (currentCustomer && !isOutOfStock) {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 900);
    }
  };

  return (
    <article className="group sd-card flex flex-col h-full bg-white border border-[#E5DACB] rounded-xl overflow-hidden hover:border-[#C5D1B8]">
      <Link to={`/products/${product.slug}`} className="relative block overflow-hidden">
        <ProductVisual
          product={localizedProduct}
          aspectClass="aspect-[4/3]"
          showIllustrativeLabel={false}
        />
        <span className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 text-[#343B32] border border-[#E5DACB] text-[12px] font-semibold sd-shadow-sm opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <Eye className="w-3.5 h-3.5 text-[#496B4A]" />
          <span>{t.productCard.viewDetail}</span>
        </span>
      </Link>

      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 text-xs text-[#5C6459] mb-2">
          <span className="tabular-nums font-medium">{product.sku}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{category?.label ?? (lang === 'en' ? 'Wooden toys' : 'Đồ chơi gỗ')}</span>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="text-[16px] font-bold leading-snug text-[#343B32] hover:text-[#496B4A] transition-colors mb-1.5 line-clamp-2"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {localizedProduct.name}
        </Link>

        <p className="text-[13px] text-[#5C6459] mb-4 line-clamp-1">{localizedProduct.ageLabel}</p>

        <div className="mt-auto pt-3 border-t border-[#F0E6D8] flex items-center justify-between gap-3">
          <div>
            <p className="text-[16px] font-semibold text-[#343B32] tabular-nums leading-tight">
              {formatVND(product.price, lang)}
            </p>
            <p
              className={`text-[12px] mt-0.5 ${
                isOutOfStock ? 'text-[#8F4A4A]' : 'text-[#5C6459]'
              }`}
            >
              {isOutOfStock
                ? t.productCard.outOfStock
                : lang === 'en'
                ? `${product.stock} in stock`
                : `Còn ${product.stock} bộ`}
            </p>
          </div>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAdd}
            aria-label={`${t.productCard.addToCart}: ${localizedProduct.name}`}
            className={`sd-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 ${
              isOutOfStock
                ? 'bg-[#ECE6DD] text-[#8B877F] cursor-not-allowed'
                : justAdded
                ? 'bg-[#3A563B] text-white sd-added-pop'
                : 'bg-[#496B4A] text-white hover:bg-[#3A563B] sd-btn-primary'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>{t.productCard.added}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                <span>{lang === 'en' ? 'Add' : 'Thêm'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
