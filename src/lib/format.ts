import type { Language } from '../context/LanguageContext';

export function formatVND(amount: number, lang: Language = 'vi'): string {
  const formatted = Math.round(amount).toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN');
  return lang === 'en' ? `${formatted}₫` : `${formatted}đ`;
}

export function formatDateVN(isoDate: string, lang: Language = 'vi'): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: lang === 'en' ? 'short' : '2-digit',
    year: 'numeric',
  });
}

export function formatDateTimeVN(isoDate: string, lang: Language = 'vi'): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleString(lang === 'en' ? 'en-US' : 'vi-VN', {
    day: '2-digit',
    month: lang === 'en' ? 'short' : '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateId(prefix = 'sd'): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${rand}`;
}

export function generateOrderNumber(): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const code = Math.floor(1000 + Math.random() * 9000);
  return `SD${yy}${mm}${dd}-${code}`;
}

export const ORDER_STATUS_META: Record<
  string,
  { label: string; labelEn: string; colorClass: string }
> = {
  Pending: {
    label: 'Chờ xác nhận',
    labelEn: 'Pending',
    colorClass: 'text-[#8C6134] bg-[#F6EBDD]',
  },
  Confirmed: {
    label: 'Đã xác nhận',
    labelEn: 'Confirmed',
    colorClass: 'text-[#3A563B] bg-[#E8EDE4]',
  },
  Processing: {
    label: 'Đang chuẩn bị hàng',
    labelEn: 'Preparing order',
    colorClass: 'text-[#3A563B] bg-[#E8EDE4]',
  },
  Shipped: {
    label: 'Đang giao hàng',
    labelEn: 'Shipped',
    colorClass: 'text-[#343B32] bg-[#E7E3DC]',
  },
  Delivered: {
    label: 'Đã giao thành công',
    labelEn: 'Delivered',
    colorClass: 'text-[#FFFFFF] bg-[#496B4A]',
  },
  Cancelled: {
    label: 'Đã hủy',
    labelEn: 'Cancelled',
    colorClass: 'text-[#7A3535] bg-[#F5E4E4]',
  },
};

export function getOrderStatusLabel(status: string, lang: Language = 'vi'): string {
  const meta = ORDER_STATUS_META[status];
  if (!meta) return status;
  return lang === 'en' ? meta.labelEn : meta.label;
}

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cod: 'Thanh toán khi nhận hàng (COD — Mô phỏng)',
  'bank-transfer-demo': 'Chuyển khoản ngân hàng (Mô phỏng)',
  'sandbox-demo': 'Thanh toán trực tuyến (Mô phỏng)',
};

export const PAYMENT_METHOD_LABELS_EN: Record<string, string> = {
  cod: 'Cash on delivery (COD — Simulated)',
  'bank-transfer-demo': 'Bank transfer (Simulated)',
  'sandbox-demo': 'Online payment (Simulated)',
};

export function getPaymentMethodLabel(method: string, lang: Language = 'vi'): string {
  if (lang === 'en') {
    return PAYMENT_METHOD_LABELS_EN[method] ?? PAYMENT_METHOD_LABELS[method] ?? method;
  }
  return PAYMENT_METHOD_LABELS[method] ?? method;
}
