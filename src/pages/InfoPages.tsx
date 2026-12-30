import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, LogOut, Package } from 'lucide-react';
import { WoodenBearIllustration, WoodenRainbowIllustration } from '../components/PlayfulDecor';
import { ProvinceSelect } from '../components/ProvinceSelect';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS } from '../data/seed';
import { isValidProvince, normalizeLegacyProvince } from '../data/vietnamProvinces';
import { FAQ_EN, POLICY_EN, PRODUCT_EN } from '../i18n/contentEn';
import {
  formatDateTimeVN,
  formatVND,
  getOrderStatusLabel,
  ORDER_STATUS_META,
} from '../lib/format';
import { Link } from '../lib/router';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div>
        <p className="text-[13px] font-semibold text-[#496B4A] mb-2">{t.about.kicker}</p>
        <h1
          className="text-[30px] sm:text-[38px] font-extrabold text-[#343B32] leading-tight"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.about.title}
        </h1>
        <p className="mt-4 text-[16px] leading-relaxed text-[#4C5449]">{t.about.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-3 sd-card-static">
          <h2
            className="text-[19px] font-bold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.about.pillarsHeading}
          </h2>
          <ul className="space-y-2 text-[14px] text-[#4C5449]">
            <li>{t.about.pillar1Title} — {t.about.pillar1Desc}</li>
            <li>{t.about.pillar2Title} — {t.about.pillar2Desc}</li>
            <li>{t.about.pillar3Title} — {t.about.pillar3Desc}</li>
          </ul>
        </div>

        <div className="bg-[#E8EDE4] border border-[#D3DEC9] rounded-2xl p-6 space-y-3 sd-shadow-sm">
          <h2
            className="text-[19px] font-bold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {lang === 'vi' ? 'Giá trị thương hiệu' : 'Brand values'}
          </h2>
          <p className="text-[14px] leading-relaxed text-[#343B32]">{t.about.storyP2}</p>
          <p className="text-[13px] font-semibold text-[#496B4A]">
            {lang === 'vi'
              ? 'Tự nhiên · Giáo dục · Vui tươi · Đáng tin cậy.'
              : 'Natural · Educational · Playful · Trustworthy.'}
          </p>
        </div>
      </div>

      <div className="bg-[#F5EBDD] border border-[#E5DACB] rounded-2xl p-6 text-[14px] text-[#4C5449] space-y-2">
        <h2
          className="text-[17px] font-bold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.about.storyHeading}
        </h2>
        <p>{t.about.storyP1}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/toy-finder"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
        >
          {t.about.ctaFinder} <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/shop"
          className="px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold"
        >
          {t.about.ctaShop}
        </Link>
      </div>
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { submitContact } = useStore();
  const { lang, t } = useLanguage();
  const [topicIdx, setTopicIdx] = useState(0);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const selectedTopic = t.contact.topics[topicIdx] ?? t.contact.topics[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact({ ...form, topic: selectedTopic });
    setSent(true);
    setForm({ name: '', email: '', phone: '', message: '' });
    setTopicIdx(0);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        className="text-[30px] sm:text-[36px] font-extrabold text-[#343B32] mb-2"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {t.contact.title}
      </h1>
      <p className="text-[15px] text-[#5C6459] mb-8 max-w-2xl">{t.contact.subtitle}</p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 bg-[#F5EBDD] border border-[#E5DACB] rounded-2xl p-6 space-y-4 text-[14px] text-[#4C5449] sd-shadow-sm">
          <h2
            className="text-[18px] font-bold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.contact.infoHeading}
          </h2>
          <div>
            <p className="font-semibold text-[#343B32]">{t.contact.emailLabel}</p>
            <p>{lang === 'vi' ? 'Đang cập nhật' : 'Updating'}</p>
          </div>
          <div>
            <p className="font-semibold text-[#343B32]">{t.contact.hoursLabel}</p>
            <p>{t.contact.hoursValue}</p>
          </div>
          <div>
            <p className="font-semibold text-[#343B32]">{t.contact.locationLabel}</p>
            <p>{t.contact.locationValue}</p>
          </div>
          <div>
            <p className="font-semibold text-[#343B32]">
              {lang === 'vi' ? 'Kênh mạng xã hội' : 'Social channels'}
            </p>
            <p>{lang === 'vi' ? 'Đang cập nhật' : 'Updating'}</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-4 sd-card-static"
        >
          {sent && (
            <div className="flex items-center gap-2 bg-[#E8EDE4] text-[#3A563B] p-3 rounded-xl text-[13px] font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.contact.sentTitle} {t.contact.sentDesc}</span>
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium mb-1">
                {t.contact.nameLabel} *
              </label>
              <input
                type="text"
                required
                value={form.name}
                placeholder={t.contact.namePlaceholder}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium mb-1">{t.account.phone}</label>
              <input
                type="tel"
                value={form.phone}
                placeholder={t.checkout.phonePlaceholder}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-[13px] font-medium mb-1">
              {t.contact.emailFieldLabel} *
            </label>
            <input
              type="email"
              required
              value={form.email}
              placeholder={t.contact.emailPlaceholder}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium mb-1">{t.contact.topicLabel}</label>
            <select
              value={topicIdx}
              onChange={(e) => setTopicIdx(Number(e.target.value))}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] bg-white text-[14px] outline-none"
            >
              {t.contact.topics.map((topic, idx) => (
                <option key={idx} value={idx}>
                  {topic}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[13px] font-medium mb-1">
              {t.contact.messageLabel} *
            </label>
            <textarea
              required
              rows={4}
              value={form.message}
              placeholder={t.contact.messagePlaceholder}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
          >
            {t.contact.submitBtn}
          </button>
        </form>
      </div>
    </div>
  );
};

export const FAQPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const items = lang === 'en' ? FAQ_EN : FAQ_ITEMS;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1
        className="text-[30px] sm:text-[36px] font-extrabold text-[#343B32] mb-2"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        {t.faq.title}
      </h1>
      <p className="text-[15px] text-[#5C6459] mb-8">{t.faq.subtitle}</p>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden sd-shadow-sm transition-shadow hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
            >
              <div>
                <p className="text-[12px] text-[#A67B4F] font-medium mb-0.5">{item.category}</p>
                <p
                  className="text-[15px] font-bold text-[#343B32]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.question}
                </p>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#496B4A] shrink-0 transition-transform ${
                  openIdx === idx ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openIdx === idx && (
              <div className="px-5 pb-4 text-[14px] leading-relaxed text-[#4C5449]">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AccountPage: React.FC<{ tab?: 'profile' | 'orders' }> = ({ tab = 'profile' }) => {
  const {
    currentCustomer,
    openAuthModal,
    logoutCustomer,
    updateCustomerAccount,
    getCustomerOrders,
  } = useStore();
  const { lang, t } = useLanguage();

  const [form, setForm] = useState({
    fullName: currentCustomer?.fullName ?? '',
    phone: currentCustomer?.phone ?? '',
    city: normalizeLegacyProvince(currentCustomer?.city),
    address: currentCustomer?.address ?? '',
  });
  const [cityErrorActive, setCityErrorActive] = useState(false);
  const [searchOrder, setSearchOrder] = useState('');

  const cityError = cityErrorActive ? t.validation.selectValidProvince : null;

  useEffect(() => {
    if (currentCustomer) {
      setForm({
        fullName: currentCustomer.fullName,
        phone: currentCustomer.phone,
        city: normalizeLegacyProvince(currentCustomer.city),
        address: currentCustomer.address ?? '',
      });
    }
  }, [currentCustomer]);

  if (!currentCustomer) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#E5DACB] rounded-2xl p-8 sm:p-10 space-y-5 sd-card-static">
          <div className="flex items-end justify-center gap-2">
            <WoodenRainbowIllustration className="w-16 h-10 opacity-90" />
            <WoodenBearIllustration className="w-16 h-16 hover-sd-wiggle" />
          </div>
          <h1
            className="text-[26px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.account.guestTitle}
          </h1>
          <p className="text-[15px] text-[#5C6459] leading-relaxed">{t.account.guestSubtitle}</p>
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
            >
              {t.account.loginBtn}
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('register')}
              className="px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
            >
              {t.account.registerBtn}
            </button>
          </div>
          <p className="text-[12px] text-[#5C6459]">{t.account.guestNote}</p>
        </div>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.city || !isValidProvince(form.city)) {
      setCityErrorActive(true);
      return;
    }
    setCityErrorActive(false);
    updateCustomerAccount(form);
  };

  const myOrders = getCustomerOrders();
  const orders = myOrders.filter((o) => {
    if (!searchOrder.trim()) return true;
    const q = searchOrder.trim().toLowerCase();
    return (
      o.orderNumber.toLowerCase().includes(q) ||
      o.customer.email.toLowerCase().includes(q) ||
      o.customer.phone.includes(q)
    );
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <h1
            className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.account.greeting(currentCustomer.fullName)}
          </h1>
          <p className="text-[14px] text-[#5C6459] mt-1">
            {currentCustomer.email} · {t.nav.customerRole} SD Wooden Toys
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/account"
            className={`px-4 py-2 rounded-lg text-[13px] font-semibold ${
              tab === 'profile'
                ? 'bg-[#496B4A] text-white'
                : 'bg-white border border-[#E5DACB] text-[#343B32]'
            }`}
          >
            {t.account.tabProfile}
          </Link>
          <Link
            to="/account/orders"
            className={`px-4 py-2 rounded-lg text-[13px] font-semibold ${
              tab === 'orders'
                ? 'bg-[#496B4A] text-white'
                : 'bg-white border border-[#E5DACB] text-[#343B32]'
            }`}
          >
            {t.account.tabOrders} ({myOrders.length})
          </Link>
          <button
            type="button"
            onClick={logoutCustomer}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D8CCB9] bg-white text-[#8F4A4A] text-[13px] font-medium hover:bg-[#F5E4E4] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.account.logoutBtn}</span>
          </button>
        </div>
      </div>

      {tab === 'profile' ? (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#E5DACB] rounded-2xl p-6 max-w-xl space-y-4 sd-card-static"
        >
          <div>
            <label className="block text-[13px] font-medium mb-1">{t.account.email}</label>
            <input
              type="email"
              disabled
              value={currentCustomer.email}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DACB] bg-[#FAF5EE] text-[#5C6459] text-[14px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium mb-1">{t.account.fullName} *</label>
            <input
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[13px] font-medium mb-1">{t.account.phone}</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
              />
            </div>
            <ProvinceSelect
              id="account-province"
              label={t.account.city}
              required
              value={form.city}
              onChange={(val) => {
                setForm({ ...form, city: val });
                setCityErrorActive(false);
              }}
              error={cityError}
              placeholder={t.province.placeholder}
            />
          </div>
          <div>
            <label className="block text-[13px] font-medium mb-1">{t.account.address}</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder={t.account.addressPlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
            />
          </div>
          <button
            type="submit"
            className="sd-btn sd-btn-primary px-6 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
          >
            {t.account.saveBtn}
          </button>
        </form>
      ) : (
        <div className="space-y-4">
          <input
            type="search"
            value={searchOrder}
            onChange={(e) => setSearchOrder(e.target.value)}
            placeholder={
              lang === 'vi'
                ? 'Tra cứu đơn của bạn theo mã đơn...'
                : 'Search your orders by order number...'
            }
            className="w-full max-w-md px-4 py-2.5 rounded-xl bg-white border border-[#E5DACB] text-[14px] outline-none focus:border-[#496B4A]"
          />

          {orders.length === 0 ? (
            <div className="bg-white border border-[#E5DACB] rounded-2xl p-10 text-center space-y-3">
              <Package className="w-8 h-8 text-[#A8B99B] mx-auto" />
              <p className="text-[15px] font-semibold text-[#343B32]">
                {t.account.ordersEmptyTitle}
              </p>
              <Link
                to="/shop"
                className="inline-flex px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold"
              >
                {t.account.ordersEmptyCta}
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => {
                const meta = ORDER_STATUS_META[order.status] ?? {
                  label: order.status,
                  labelEn: order.status,
                  colorClass: 'bg-[#F5EBDD] text-[#343B32]',
                };
                return (
                  <div
                    key={order.id}
                    className="bg-white border border-[#E5DACB] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#5C6459] mb-1">
                        <span className="font-bold text-[#343B32] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDateTimeVN(order.createdAt, lang)}</span>
                      </div>
                      <p className="text-[14px] text-[#4C5449]">
                        {order.items
                          .map((i) => {
                            const name =
                              lang === 'en' ? PRODUCT_EN[i.productId]?.name ?? i.name : i.name;
                            return `${name} (×${i.quantity})`;
                          })
                          .join(', ')}
                      </p>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                      <span className="text-[16px] font-extrabold text-[#496B4A] tabular-nums">
                        {formatVND(order.total, lang)}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded text-[12px] font-medium ${meta.colorClass}`}
                      >
                        {getOrderStatusLabel(order.status, lang)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export interface PolicyContent {
  title: string;
  subtitle: string;
  sections: { heading: string; body: string[] }[];
}

export const POLICY_CONTENT: Record<'privacy' | 'returns' | 'dispute' | 'shipping', PolicyContent> = {
  privacy: {
    title: 'Chính sách bảo mật và bảo vệ dữ liệu',
    subtitle: 'Cách SD Wooden Toys thu thập, sử dụng và bảo vệ thông tin khách hàng.',
    sections: [
      {
        heading: '1. Thông tin thu thập',
        body: [
          'Website chỉ thu thập thông tin cần thiết của người mua trưởng thành gồm họ tên, số điện thoại, email và địa chỉ giao hàng khi tạo tài khoản hoặc đặt hàng.',
          'Công cụ SD Toy Finder không thu thập tên trẻ em, ngày sinh, hình ảnh, trường học hoặc bất kỳ dữ liệu cá nhân nhạy cảm nào của trẻ.',
        ],
      },
      {
        heading: '2. Mục đích sử dụng',
        body: [
          'Thông tin đơn hàng chỉ nhằm mục đích xác nhận, giao nhận và hỗ trợ đổi trả. Địa chỉ email đăng ký bản tin chỉ dùng để gửi nội dung Góc học tập và ưu đãi khi bạn đồng ý.',
        ],
      },
      {
        heading: '3. Bảo mật và quyền của khách hàng',
        body: [
          'Khách hàng có thể tự xem và cập nhật hồ sơ cá nhân tại mục Tài khoản bất cứ lúc nào. Mọi yêu cầu xóa thông tin hoặc thắc mắc về quyền riêng tư có thể gửi qua mục Liên hệ.',
        ],
      },
      {
        heading: '4. Liên hệ về quyền riêng tư',
        body: [
          'Nếu có bất kỳ câu hỏi nào về việc bảo vệ thông tin cá nhân, vui lòng liên hệ với chúng tôi qua trang Liên hệ của cửa hàng.',
        ],
      },
    ],
  },
  returns: {
    title: 'Chính sách đổi trả và hoàn tiền',
    subtitle: 'Hỗ trợ đổi trả linh hoạt giúp phụ huynh yên tâm khi mua sắm cho bé.',
    sections: [
      {
        heading: '1. Điều kiện áp dụng',
        body: [
          'Sản phẩm được hỗ trợ đổi trả trong vòng 7 ngày kể từ khi nhận hàng nếu phát sinh lỗi từ nhà sản xuất, giao nhầm mẫu hoặc hư hỏng do vận chuyển.',
          'Sản phẩm gửi đổi trả cần còn đầy đủ chi tiết, bao bì và chưa qua sử dụng sai hướng dẫn.',
        ],
      },
      {
        heading: '2. Quy trình yêu cầu đổi trả',
        body: [
          'Bước 1: Gửi mã đơn hàng kèm mô tả hoặc hình ảnh tình trạng sản phẩm qua trang Liên hệ.',
          'Bước 2: Bộ phận chăm sóc khách hàng xác nhận tình trạng và hướng dẫn gửi trả.',
          'Bước 3: Đổi sản phẩm tương đương hoặc hoàn tiền theo phương thức đã thống nhất.',
        ],
      },
      {
        heading: '3. Phương thức hoàn tiền',
        body: [
          'Việc hoàn tiền được thực hiện theo phương thức thanh toán đã thống nhất sau khi cửa hàng nhận và kiểm tra sản phẩm đủ điều kiện đổi trả.',
        ],
      },
    ],
  },
  dispute: {
    title: 'Chính sách giải quyết tranh chấp & khiếu nại',
    subtitle: 'Cam kết lắng nghe và hỗ trợ minh bạch đối với mọi phản ánh từ khách hàng.',
    sections: [
      {
        heading: '1. Tiếp nhận khiếu nại',
        body: [
          'Khách hàng có thể gửi phản ánh về chất lượng sản phẩm, giao hàng hoặc thanh toán kèm mã đơn hàng thông qua trang Liên hệ.',
        ],
      },
      {
        heading: '2. Kiểm tra và phản hồi',
        body: [
          'Đội ngũ chăm sóc khách hàng sẽ tiếp nhận, xác minh thông tin đơn hàng và phản hồi phương án xử lý trong thời gian sớm nhất.',
        ],
      },
      {
        heading: '3. Nguyên tắc giải quyết',
        body: [
          'Mọi khiếu nại được ưu tiên thương lượng thiện chí trên tinh thần minh bạch, bảo vệ quyền lợi chính đáng của người tiêu dùng và tuân thủ quy định pháp luật Việt Nam.',
        ],
      },
    ],
  },
  shipping: {
    title: 'Chính sách vận chuyển và giao hàng',
    subtitle: 'Biểu phí và khung thời gian giao hàng áp dụng tại cửa hàng.',
    sections: [
      {
        heading: '1. Phương thức giao hàng',
        body: [
          'Giao hàng tiêu chuẩn (dự kiến 3–5 ngày làm việc): Miễn phí cho đơn hàng từ 600.000đ trở lên, phí 30.000đ cho đơn dưới 600.000đ.',
          'Giao hàng nhanh (dự kiến 1–2 ngày làm việc): Phí 55.000đ tùy khu vực giao nhận.',
        ],
      },
      {
        heading: '2. Theo dõi đơn hàng',
        body: [
          'Bạn có thể theo dõi trạng thái đơn hàng bất cứ lúc nào tại mục Tài khoản → Đơn của tôi. Hiện tại, các giao dịch thanh toán trên cửa hàng hoạt động ở chế độ mô phỏng để trải nghiệm.',
        ],
      },
      {
        heading: '3. Xử lý sự cố giao hàng',
        body: [
          'Trường hợp kiện hàng móp méo, thiếu chi tiết hoặc giao trễ so với dự kiến, vui lòng gửi mã đơn qua mục Liên hệ để được kiểm tra và hỗ trợ nhanh chóng.',
        ],
      },
    ],
  },
};

export const PolicyPage: React.FC<{ policyKey: keyof typeof POLICY_CONTENT }> = ({
  policyKey,
}) => {
  const { lang, t } = useLanguage();
  const policy: PolicyContent =
    lang === 'en'
      ? {
          title: POLICY_EN[policyKey].title,
          subtitle: POLICY_EN[policyKey].subtitle,
          sections: POLICY_EN[policyKey].sections.map((s) => ({
            heading: s.heading,
            body: s.bullets,
          })),
        }
      : POLICY_CONTENT[policyKey];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <div className="flex items-center gap-2 text-[13px] text-[#5C6459] mb-3">
          <Link to="/" className="hover:text-[#496B4A]">
            {t.common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#343B32]">{policy.title}</span>
        </div>
        <h1
          className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {policy.title}
        </h1>
        <p className="mt-2 text-[14px] text-[#A67B4F] font-medium">{policy.subtitle}</p>
      </div>

      <div className="bg-white border border-[#E5DACB] rounded-2xl p-6 sm:p-8 space-y-7 sd-card-static">
        {policy.sections.map((section) => (
          <section key={section.heading}>
            <h2
              className="text-[19px] font-bold text-[#343B32] mb-2"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {section.heading}
            </h2>
            <div className="space-y-2 text-[15px] leading-relaxed text-[#4C5449]">
              {section.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 text-[13px]">
        <Link to="/privacy" className="text-[#496B4A] hover:underline">
          {t.footer.privacy}
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/returns" className="text-[#496B4A] hover:underline">
          {t.footer.returns}
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/shipping" className="text-[#496B4A] hover:underline">
          {t.footer.shipping}
        </Link>
        <span aria-hidden="true">·</span>
        <Link to="/dispute-resolution" className="text-[#496B4A] hover:underline">
          {t.footer.dispute}
        </Link>
      </div>
    </div>
  );
};
