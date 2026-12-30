import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Box,
  Compass,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Plus,
  RotateCcw,
  Settings,
  ShoppingCart,
  Tag,
  Trash2,
  Users,
  X,
  Download,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import {
  formatDateTimeVN,
  formatDateVN,
  formatVND,
  generateId,
  ORDER_STATUS_META,
  slugify,
} from '../lib/format';
import { Link, useRouter } from '../lib/router';
import {
  AgeRangeId,
  BlogArticle,
  DiscountCode,
  LearningGoalId,
  OrderStatus,
  PlayPreferenceId,
  Product,
  ProductCategoryId,
} from '../types';

type AdminTab =
  | 'overview'
  | 'products'
  | 'categories'
  | 'orders'
  | 'customers'
  | 'blog'
  | 'campaigns'
  | 'discounts'
  | 'toy-finder'
  | 'analytics'
  | 'settings';

const STATUS_OPTIONS: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const AdminDashboardPage: React.FC = () => {
  const {
    state,
    adminSignOut,
    upsertProduct,
    deleteProduct,
    toggleProductActive,
    updateOrderStatus,
    upsertCategory,
    upsertBlogPost,
    deleteBlogPost,
    updateCampaign,
    upsertDiscount,
    deleteDiscount,
    updateToyFinderConfig,
    resetDemoData,
    exportStateJson,
    pushToast,
  } = useStore();
  const { navigate } = useRouter();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Orders filter
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'all'>('all');

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  // Blog editor state
  const [editingPost, setEditingPost] = useState<BlogArticle | null>(null);
  // Category add
  const [newCatLabel, setNewCatLabel] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  // Discount form
  const [newDiscount, setNewDiscount] = useState({
    code: '',
    description: '',
    type: 'percent' as 'percent' | 'fixed',
    value: 10,
    minOrderValue: 300000,
  });
  // Campaign draft
  const [campaignDraft, setCampaignDraft] = useState(state.campaign);
  const [keywordsText, setKeywordsText] = useState(state.campaign.keywords.join(', '));
  // Toy Finder weights draft
  const [weightsDraft, setWeightsDraft] = useState(state.toyFinderConfig.weights);

  // Real calculated metrics from local state
  const totalOrderValue = useMemo(
    () =>
      state.orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((acc, o) => acc + o.total, 0),
    [state.orders]
  );
  const totalInventory = useMemo(
    () => state.products.reduce((acc, p) => acc + p.stock, 0),
    [state.products]
  );
  const totalBlogViews = useMemo(
    () => state.blogPosts.reduce((acc, b) => acc + b.views, 0),
    [state.blogPosts]
  );
  const toyFinderStarts = state.events.filter((e) => e.type === 'toy_finder_start').length;
  const toyFinderCompletes = state.events.filter((e) => e.type === 'toy_finder_complete').length;
  const mg026Views = state.events.filter((e) => e.type === 'mg026_view').length;
  const addToCartEvents = state.events.filter((e) => e.type === 'add_to_cart').length;
  const checkoutStarts = state.events.filter((e) => e.type === 'checkout_start').length;
  const orderCompletes = state.events.filter((e) => e.type === 'order_complete').length;

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return state.orders.filter((o) => {
      if (orderStatusFilter !== 'all' && o.status !== orderStatusFilter) return false;
      if (!q) return true;
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.fullName.toLowerCase().includes(q) ||
        o.customer.phone.includes(q) ||
        o.customer.email.toLowerCase().includes(q)
      );
    });
  }, [state.orders, orderSearch, orderStatusFilter]);

  const handleLogout = () => {
    adminSignOut();
    navigate('/');
  };

  const handleStartNewProduct = () => {
    setEditingProduct({
      id: generateId('prod'),
      sku: `SD-${Math.floor(100 + Math.random() * 900)}`,
      name: '',
      slug: '',
      shortDescription: '',
      description: '',
      price: 350000,
      svgVariant: 'blocks',
      imageIsIllustrative: true,
      ageRanges: ['3-5'],
      ageMetadataVerified: true,
      ageLabel: '3–5 tuổi (minh họa)',
      learningGoals: ['logic'],
      playPreferences: ['stacking'],
      categoryId: 'blocks-construction',
      materials: 'Gỗ tự nhiên minh họa (chờ xác nhận)',
      dimensions: 'Chờ cập nhật',
      safetyInfo: 'Dữ liệu minh họa học thuật.',
      stock: 10,
      featured: false,
      active: true,
      origin: 'demo',
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;
    upsertProduct({
      ...editingProduct,
      slug: editingProduct.slug.trim() || slugify(editingProduct.name),
    });
    setEditingProduct(null);
  };

  const handleStartNewBlog = () => {
    setEditingPost({
      id: generateId('blog'),
      slug: '',
      title: '',
      excerpt: '',
      category: 'Góc học tập',
      publishedAt: new Date().toISOString(),
      readTime: '3 phút đọc',
      authorLabel: 'Ban nội dung đồ án SD',
      svgTheme: 'play-learning',
      imageIsIllustrative: true,
      sections: [{ heading: 'Nội dung chính', paragraphs: [''] }],
      relatedProductIds: [],
      published: true,
      views: 0,
      likes: 0,
    });
  };

  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !editingPost.title.trim()) return;
    upsertBlogPost({
      ...editingPost,
      slug: editingPost.slug.trim() || slugify(editingPost.title),
    });
    setEditingPost(null);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatLabel.trim()) return;
    upsertCategory({
      id: slugify(newCatLabel) as ProductCategoryId,
      label: newCatLabel.trim(),
      description: newCatDesc.trim() || 'Danh mục minh họa.',
    });
    setNewCatLabel('');
    setNewCatDesc('');
  };

  const handleAddDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiscount.code.trim()) return;
    upsertDiscount({
      id: generateId('disc'),
      code: newDiscount.code.trim().toUpperCase(),
      description: newDiscount.description.trim() || 'Mã giảm giá minh họa.',
      type: newDiscount.type,
      value: Number(newDiscount.value) || 0,
      minOrderValue: Number(newDiscount.minOrderValue) || 0,
      active: true,
      expiryLabel: 'Áp dụng trong bản demo',
    });
    setNewDiscount({ code: '', description: '', type: 'percent', value: 10, minOrderValue: 300000 });
  };

  const handleSaveCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    const keywords = keywordsText
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean)
      .slice(0, 10);
    updateCampaign({ ...campaignDraft, keywords });
  };

  const handleSaveWeights = (e: React.FormEvent) => {
    e.preventDefault();
    updateToyFinderConfig({
      ...state.toyFinderConfig,
      weights: {
        learningGoals: Math.max(0, Number(weightsDraft.learningGoals) || 0),
        playPreferences: Math.max(0, Number(weightsDraft.playPreferences) || 0),
        budgetFit: Math.max(0, Number(weightsDraft.budgetFit) || 0),
      },
    });
  };

  const handleExportJson = () => {
    const dataStr = exportStateJson();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sd-demo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Đã xuất tệp sao lưu JSON dữ liệu minh họa.', 'success');
  };

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Tổng quan', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'products', label: 'Sản phẩm', icon: <Box className="w-4 h-4" /> },
    { id: 'categories', label: 'Danh mục', icon: <FolderKanban className="w-4 h-4" /> },
    { id: 'orders', label: 'Đơn hàng', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'customers', label: 'Khách hàng & Tin', icon: <Users className="w-4 h-4" /> },
    { id: 'blog', label: 'Bài viết Blog', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'campaigns', label: 'Chiến dịch MG026', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'discounts', label: 'Mã giảm giá', icon: <Tag className="w-4 h-4" /> },
    { id: 'toy-finder', label: 'SD Toy Finder', icon: <Compass className="w-4 h-4" /> },
    { id: 'analytics', label: 'Phân tích', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Cài đặt', icon: <Settings className="w-4 h-4" /> },
  ];

  const activeTabLabel = navItems.find((n) => n.id === tab)?.label ?? 'Tổng quan';

  return (
    <div className="min-h-screen bg-[#FAF5EE] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#343B32] text-[#F5EBDD] flex flex-col transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-[68px] px-5 border-b border-[#495246] flex items-center justify-between">
          <Link to="/" className="shrink-0">
            <BrandLogo variant="light" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[#C9D3C2]"
            aria-label="Đóng menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[14px] font-medium transition-colors ${
                tab === item.id
                  ? 'bg-[#496B4A] text-white'
                  : 'text-[#D7E0D1] hover:bg-[#424B3F] hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-3 border-t border-[#495246] space-y-1">
          <Link
            to="/"
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-[13px] text-[#D7E0D1] hover:bg-[#424B3F]"
          >
            <span>← Xem cửa hàng</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-lg text-[13px] text-[#F2CFC2] hover:bg-[#424B3F]"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng xuất demo</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-[68px] bg-white border-b border-[#E5DACB] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#F5EBDD]"
              aria-label="Mở menu quản trị"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="truncate">
              <p className="text-[12px] text-[#5C6459]">Admin Demo (localStorage)</p>
              <h1
                className="text-[18px] font-extrabold text-[#343B32] leading-tight truncate"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {activeTabLabel}
              </h1>
            </div>
          </div>

          <div className="text-[12px] text-[#5C6459] hidden sm:block truncate">
            {state.adminEmail ?? 'Phiên mô phỏng học thuật'}
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 flex-1 space-y-6">
          {/* Disclaimer bar */}
          <div className="bg-[#F6EBDD] border border-[#E2CCA9] rounded-xl px-4 py-2.5 text-[12px] text-[#5A4227]">
            Môi trường quản trị mô phỏng (Stage A): dữ liệu chỉ lưu cục bộ trên trình duyệt hiện
            tại và không đồng bộ sang thiết bị khác. Giá trị đơn hàng là số liệu minh họa, không
            phải doanh thu thực.
          </div>

          {/* 1. OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[
                  { label: 'Tổng sản phẩm', value: state.products.length, note: `${state.products.filter((p) => p.active).length} đang hiển thị` },
                  { label: 'Tổng đơn hàng (Demo)', value: state.orders.length, note: 'Đơn đặt qua checkout' },
                  { label: 'Giá trị đơn minh họa', value: formatVND(totalOrderValue), note: 'Không phải doanh thu thật' },
                  { label: 'Tổng tồn kho (Demo)', value: totalInventory, note: 'Cập nhật khi đặt hàng' },
                  { label: 'Đăng ký bản tin', value: state.subscribers.length, note: 'Lưu trên trình duyệt này' },
                  { label: 'Lượt xem Blog', value: totalBlogViews, note: `${state.blogPosts.length} bài viết` },
                  { label: 'Lượt mở Toy Finder', value: toyFinderStarts, note: `${toyFinderCompletes} lần hoàn tất` },
                  { label: 'Lượt xem MG026', value: mg026Views, note: 'Trang chiến dịch /campaign/mg026' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white border border-[#E5DACB] rounded-xl p-5 sd-card"
                  >
                    <p className="text-[12px] font-medium text-[#5C6459]">{stat.label}</p>
                    <p
                      className="mt-1.5 text-[24px] font-extrabold text-[#343B32] tabular-nums"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[#7A7E75]">{stat.note}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden sd-shadow-sm">
                <div className="px-5 py-4 border-b border-[#F0E6D8] flex items-center justify-between">
                  <h2
                    className="text-[16px] font-bold text-[#343B32]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    Đơn hàng gần đây (Minh họa)
                  </h2>
                  <button
                    type="button"
                    onClick={() => setTab('orders')}
                    className="text-[13px] font-semibold text-[#496B4A] hover:underline"
                  >
                    Xem tất cả
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[13px]">
                    <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                      <tr>
                        <th className="px-5 py-3 font-semibold">Mã đơn</th>
                        <th className="px-5 py-3 font-semibold">Khách hàng</th>
                        <th className="px-5 py-3 font-semibold text-right">Tổng tiền</th>
                        <th className="px-5 py-3 font-semibold">Trạng thái</th>
                        <th className="px-5 py-3 font-semibold">Thời gian</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0E6D8]">
                      {state.orders.slice(0, 5).map((order) => {
                        const meta = ORDER_STATUS_META[order.status];
                        return (
                          <tr key={order.id} className="hover:bg-[#FAF5EE]/60">
                            <td className="px-5 py-3 font-semibold tabular-nums">
                              {order.orderNumber}
                            </td>
                            <td className="px-5 py-3">{order.customer.fullName}</td>
                            <td className="px-5 py-3 text-right tabular-nums font-medium">
                              {formatVND(order.total)}
                            </td>
                            <td className="px-5 py-3">
                              <span className={`px-2 py-0.5 rounded text-[12px] font-medium ${meta?.colorClass ?? ''}`}>
                                {meta?.label ?? order.status}
                              </span>
                            </td>
                            <td className="px-5 py-3 text-[#5C6459] tabular-nums">
                              {formatDateTimeVN(order.createdAt)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTS */}
          {tab === 'products' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[14px] text-[#5C6459]">
                  Mọi thay đổi sản phẩm sẽ cập nhật ngay ra cửa hàng và SD Toy Finder.
                </p>
                <button
                  type="button"
                  onClick={handleStartNewProduct}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold hover:bg-[#3A563B]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Thêm sản phẩm</span>
                </button>
              </div>

              {editingProduct && (
                <form
                  onSubmit={handleSaveProduct}
                  className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2
                      className="text-[18px] font-bold text-[#343B32]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      Chỉnh sửa / Thêm sản phẩm
                    </h2>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="text-[#5C6459]"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-[13px]">
                    <div>
                      <label className="block font-medium mb-1">Mã SKU *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.sku}
                        onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-medium mb-1">Tên sản phẩm *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Giá (VND)</label>
                      <input
                        type="number"
                        min={0}
                        value={editingProduct.price}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Tồn kho</label>
                      <input
                        type="number"
                        min={0}
                        value={editingProduct.stock}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, stock: Number(e.target.value) })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Danh mục</label>
                      <select
                        value={editingProduct.categoryId}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            categoryId: e.target.value as ProductCategoryId,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] bg-white"
                      >
                        {state.categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block font-medium mb-1">Mô tả ngắn</label>
                      <input
                        type="text"
                        value={editingProduct.shortDescription}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            shortDescription: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block font-medium mb-1">Đường dẫn ảnh (tùy chọn)</label>
                      <input
                        type="text"
                        value={editingProduct.imageUrl ?? ''}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            imageUrl: e.target.value.trim() || undefined,
                          })
                        }
                        placeholder="/src/assets/images/..."
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3 space-y-2">
                      <p className="font-medium">Nhóm độ tuổi (Toy Finder)</p>
                      <div className="flex flex-wrap gap-2">
                        {state.toyFinderConfig.ageRanges.map((age) => {
                          const active = editingProduct.ageRanges.includes(age.id);
                          return (
                            <button
                              key={age.id}
                              type="button"
                              onClick={() =>
                                setEditingProduct({
                                  ...editingProduct,
                                  ageRanges: active
                                    ? editingProduct.ageRanges.filter((x) => x !== age.id)
                                    : [...editingProduct.ageRanges, age.id as AgeRangeId],
                                })
                              }
                              className={`px-3 py-1 rounded-lg border text-[12px] ${
                                active
                                  ? 'bg-[#496B4A] text-white border-[#496B4A]'
                                  : 'bg-[#FAF5EE] border-[#D8CCB9]'
                              }`}
                            >
                              {age.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3 space-y-2">
                      <p className="font-medium">Mục tiêu học tập (Toy Finder)</p>
                      <div className="flex flex-wrap gap-2">
                        {state.toyFinderConfig.learningGoals.map((g) => {
                          const active = editingProduct.learningGoals.includes(g.id);
                          return (
                            <button
                              key={g.id}
                              type="button"
                              onClick={() =>
                                setEditingProduct({
                                  ...editingProduct,
                                  learningGoals: active
                                    ? editingProduct.learningGoals.filter((x) => x !== g.id)
                                    : [...editingProduct.learningGoals, g.id as LearningGoalId],
                                })
                              }
                              className={`px-3 py-1 rounded-lg border text-[12px] ${
                                active
                                  ? 'bg-[#496B4A] text-white border-[#496B4A]'
                                  : 'bg-[#FAF5EE] border-[#D8CCB9]'
                              }`}
                            >
                              {g.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3 space-y-2">
                      <p className="font-medium">Hình thức chơi (Toy Finder)</p>
                      <div className="flex flex-wrap gap-2">
                        {state.toyFinderConfig.playPreferences.map((p) => {
                          const active = editingProduct.playPreferences.includes(p.id);
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() =>
                                setEditingProduct({
                                  ...editingProduct,
                                  playPreferences: active
                                    ? editingProduct.playPreferences.filter((x) => x !== p.id)
                                    : [...editingProduct.playPreferences, p.id as PlayPreferenceId],
                                })
                              }
                              className={`px-3 py-1 rounded-lg border text-[12px] ${
                                active
                                  ? 'bg-[#496B4A] text-white border-[#496B4A]'
                                  : 'bg-[#FAF5EE] border-[#D8CCB9]'
                              }`}
                            >
                              {p.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold"
                    >
                      Lưu sản phẩm
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-5 py-2.5 rounded-xl border border-[#D8CCB9] text-[13px]"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-x-auto">
                <table className="w-full text-[13px]">
                  <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">SKU</th>
                      <th className="px-4 py-3 font-semibold">Tên sản phẩm</th>
                      <th className="px-4 py-3 font-semibold text-right">Giá</th>
                      <th className="px-4 py-3 font-semibold text-right">Kho</th>
                      <th className="px-4 py-3 font-semibold">Trạng thái</th>
                      <th className="px-4 py-3 font-semibold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E6D8]">
                    {state.products.map((p) => (
                      <tr key={p.id} className="hover:bg-[#FAF5EE]/60">
                        <td className="px-4 py-3 font-semibold tabular-nums">{p.sku}</td>
                        <td className="px-4 py-3">
                          <p className="font-medium text-[#343B32]">{p.name}</p>
                          <p className="text-[11px] text-[#5C6459]">{p.ageLabel}</p>
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatVND(p.price)}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{p.stock}</td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => toggleProductActive(p.id)}
                            className={`px-2.5 py-0.5 rounded text-[12px] font-medium ${
                              p.active
                                ? 'bg-[#E8EDE4] text-[#3A563B]'
                                : 'bg-[#ECE6DD] text-[#7A7268]'
                            }`}
                          >
                            {p.active ? 'Đang bán' : 'Đang ẩn'}
                          </button>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(p)}
                            className="text-[#496B4A] font-medium hover:underline"
                          >
                            Sửa
                          </button>
                          {!p.isHeroSku && (
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              className="text-[#8F4A4A] hover:underline"
                            >
                              Xóa
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. CATEGORIES */}
          {tab === 'categories' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCategory}
                className="bg-white border border-[#E5DACB] rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
              >
                <div className="md:col-span-4">
                  <label className="block text-[12px] font-medium mb-1">Tên danh mục mới</label>
                  <input
                    type="text"
                    required
                    value={newCatLabel}
                    onChange={(e) => setNewCatLabel(e.target.value)}
                    placeholder="Ví dụ: Đồ chơi vận động"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] text-[13px]"
                  />
                </div>
                <div className="md:col-span-6">
                  <label className="block text-[12px] font-medium mb-1">Mô tả ngắn</label>
                  <input
                    type="text"
                    value={newCatDesc}
                    onChange={(e) => setNewCatDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] text-[13px]"
                  />
                </div>
                <button
                  type="submit"
                  className="md:col-span-2 px-4 py-2 rounded-lg bg-[#496B4A] text-white text-[13px] font-semibold"
                >
                  Thêm
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {state.categories.map((cat) => {
                  const count = state.products.filter((p) => p.categoryId === cat.id).length;
                  return (
                    <div key={cat.id} className="bg-white border border-[#E5DACB] rounded-xl p-5">
                      <div className="flex justify-between items-baseline">
                        <h3 className="font-bold text-[#343B32]">{cat.label}</h3>
                        <span className="text-[12px] text-[#5C6459] tabular-nums">{count} SP</span>
                      </div>
                      <p className="mt-1.5 text-[13px] text-[#5C6459]">{cat.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. ORDERS */}
          {tab === 'orders' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <input
                  type="search"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Tìm mã đơn, tên khách, SĐT..."
                  className="flex-1 min-w-[220px] max-w-md px-4 py-2 rounded-xl bg-white border border-[#E5DACB] text-[13px]"
                />
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value as OrderStatus | 'all')}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#E5DACB] text-[13px]"
                >
                  <option value="all">Tất cả trạng thái</option>
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {ORDER_STATUS_META[s]?.label ?? s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-x-auto sd-shadow-sm">
                <table className="w-full text-[13px]">
                  <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Mã đơn</th>
                      <th className="px-4 py-3 font-semibold">Khách hàng & Địa chỉ</th>
                      <th className="px-4 py-3 font-semibold">Sản phẩm</th>
                      <th className="px-4 py-3 font-semibold text-right">Tổng tiền</th>
                      <th className="px-4 py-3 font-semibold">Cập nhật trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E6D8]">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-[#FAF5EE]/60">
                        <td className="px-4 py-3 font-semibold tabular-nums align-top">
                          {order.orderNumber}
                          <div className="text-[11px] font-normal text-[#5C6459]">
                            {formatDateTimeVN(order.createdAt)}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top">
                          <div className="font-medium text-[#343B32]">{order.customer.fullName}</div>
                          <div className="text-[11px] text-[#5C6459]">{order.customer.phone}</div>
                          <div className="text-[11px] text-[#5C6459] mt-0.5 max-w-xs">
                            {[
                              order.customer.address,
                              order.customer.ward,
                              order.customer.district,
                              order.customer.city,
                            ]
                              .filter(Boolean)
                              .join(', ')}
                          </div>
                        </td>
                        <td className="px-4 py-3 align-top text-[#4C5449]">
                          {order.items.map((i) => `${i.sku} ×${i.quantity}`).join(', ')}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums font-semibold align-top">
                          {formatVND(order.total)}
                        </td>
                        <td className="px-4 py-3 align-top">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            className="px-2.5 py-1.5 rounded-lg border border-[#D8CCB9] bg-white text-[12px] font-medium"
                          >
                            {STATUS_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {ORDER_STATUS_META[s]?.label ?? s}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. CUSTOMERS & NEWSLETTER */}
          {tab === 'customers' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden sd-shadow-sm">
                <div className="px-5 py-4 border-b border-[#F0E6D8]">
                  <h2 className="font-bold text-[15px]">
                    Tài khoản khách hàng đã đăng ký ({state.customerAccounts.length})
                  </h2>
                </div>
                {state.customerAccounts.length === 0 ? (
                  <p className="p-5 text-[13px] text-[#5C6459]">
                    Chưa có khách hàng nào đăng ký tài khoản.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-[13px]">
                      <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                        <tr>
                          <th className="px-5 py-2.5 font-semibold">Họ tên</th>
                          <th className="px-5 py-2.5 font-semibold">Email / SĐT</th>
                          <th className="px-5 py-2.5 font-semibold">Tỉnh / Thành phố</th>
                          <th className="px-5 py-2.5 font-semibold">Địa chỉ mặc định</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0E6D8]">
                        {state.customerAccounts.map((acc) => (
                          <tr key={acc.id} className="hover:bg-[#FAF5EE]/60">
                            <td className="px-5 py-3 font-medium text-[#343B32]">{acc.fullName}</td>
                            <td className="px-5 py-3 text-[#5C6459]">
                              <div>{acc.email}</div>
                              <div className="text-[11px]">{acc.phone}</div>
                            </td>
                            <td className="px-5 py-3 text-[#343B32]">{acc.city}</td>
                            <td className="px-5 py-3 text-[#5C6459]">
                              {acc.address || 'Chưa cập nhật'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden sd-shadow-sm">
                <div className="px-5 py-4 border-b border-[#F0E6D8]">
                  <h2 className="font-bold text-[15px]">
                    Đăng ký bản tin ({state.subscribers.length})
                  </h2>
                </div>
                {state.subscribers.length === 0 ? (
                  <p className="p-5 text-[13px] text-[#5C6459]">
                    Chưa có email nào đăng ký nhận bản tin trong phiên trình duyệt này.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F0E6D8] text-[13px]">
                    {state.subscribers.map((s) => (
                      <li key={s.id} className="px-5 py-3 flex justify-between gap-3">
                        <span className="font-medium">{s.email}</span>
                        <span className="text-[#5C6459] tabular-nums">
                          {formatDateVN(s.createdAt)} · {s.source}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-[#F0E6D8]">
                  <h2 className="font-bold text-[15px]">
                    Tin nhắn liên hệ ({state.contactMessages.length})
                  </h2>
                </div>
                {state.contactMessages.length === 0 ? (
                  <p className="p-5 text-[13px] text-[#5C6459]">
                    Chưa có tin nhắn liên hệ minh họa nào được gửi.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#F0E6D8] text-[13px]">
                    {state.contactMessages.map((m) => (
                      <li key={m.id} className="px-5 py-3 space-y-1">
                        <div className="flex justify-between">
                          <span className="font-semibold">{m.name}</span>
                          <span className="text-[#5C6459] tabular-nums">
                            {formatDateVN(m.createdAt)}
                          </span>
                        </div>
                        <p className="text-[#5C6459]">{m.email} · {m.topic}</p>
                        <p className="text-[#343B32]">{m.message}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              </div>
            </div>
          )}

          {/* 6. BLOG */}
          {tab === 'blog' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <p className="text-[14px] text-[#5C6459]">
                  Quản lý bài viết Góc học tập (yêu cầu học phần: tối thiểu 5 bài có nội dung & hình
                  ảnh).
                </p>
                <button
                  type="button"
                  onClick={handleStartNewBlog}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tạo bài viết</span>
                </button>
              </div>

              {editingPost && (
                <form
                  onSubmit={handleSaveBlog}
                  className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-4 text-[13px]"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block font-medium mb-1">Tiêu đề *</label>
                      <input
                        type="text"
                        required
                        value={editingPost.title}
                        onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Danh mục</label>
                      <input
                        type="text"
                        value={editingPost.category}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, category: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div>
                      <label className="block font-medium mb-1">Ảnh đại diện (tùy chọn)</label>
                      <input
                        type="text"
                        value={editingPost.imageUrl ?? ''}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            imageUrl: e.target.value.trim() || undefined,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-medium mb-1">Tóm tắt</label>
                      <textarea
                        rows={2}
                        value={editingPost.excerpt}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, excerpt: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-medium mb-1">Nội dung đoạn đầu</label>
                      <textarea
                        rows={4}
                        value={editingPost.sections[0]?.paragraphs.join('\n\n') ?? ''}
                        onChange={(e) =>
                          setEditingPost({
                            ...editingPost,
                            sections: [
                              {
                                heading: editingPost.sections[0]?.heading ?? 'Nội dung chính',
                                paragraphs: e.target.value.split('\n\n'),
                              },
                              ...editingPost.sections.slice(1),
                            ],
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                      />
                    </div>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingPost.published}
                        onChange={(e) =>
                          setEditingPost({ ...editingPost, published: e.target.checked })
                        }
                        className="accent-[#496B4A]"
                      />
                      <span>Xuất bản bài viết</span>
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-[#496B4A] text-white font-semibold"
                    >
                      Lưu bài viết
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingPost(null)}
                      className="px-5 py-2 rounded-xl border border-[#D8CCB9]"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-x-auto">
                <table className="w-full text-[13px]">
                  <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Tiêu đề</th>
                      <th className="px-4 py-3 font-semibold">Danh mục</th>
                      <th className="px-4 py-3 font-semibold text-right">Xem</th>
                      <th className="px-4 py-3 font-semibold text-right">Thích</th>
                      <th className="px-4 py-3 font-semibold">Trạng thái</th>
                      <th className="px-4 py-3 font-semibold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E6D8]">
                    {state.blogPosts.map((b) => (
                      <tr key={b.id}>
                        <td className="px-4 py-3 font-medium">{b.title}</td>
                        <td className="px-4 py-3 text-[#5C6459]">{b.category}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{b.views}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{b.likes}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[12px] font-medium ${
                              b.published
                                ? 'bg-[#E8EDE4] text-[#3A563B]'
                                : 'bg-[#ECE6DD] text-[#7A7268]'
                            }`}
                          >
                            {b.published ? 'Đã đăng' : 'Bản nháp'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingPost(b)}
                            className="text-[#496B4A] hover:underline"
                          >
                            Sửa
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteBlogPost(b.id)}
                            className="text-[#8F4A4A] hover:underline"
                          >
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. CAMPAIGNS */}
          {tab === 'campaigns' && (
            <form
              onSubmit={handleSaveCampaign}
              className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-4 max-w-4xl text-[13px]"
            >
              <div className="flex items-center justify-between gap-4">
                <h2
                  className="text-[18px] font-bold text-[#343B32]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Chỉnh sửa chiến dịch MG026
                </h2>
                <Link
                  to="/campaign/mg026"
                  className="text-[#496B4A] font-semibold hover:underline"
                >
                  Xem trang chiến dịch →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Tiêu đề chính</label>
                  <input
                    type="text"
                    value={campaignDraft.headline}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, headline: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Customer Insight</label>
                  <textarea
                    rows={2}
                    value={campaignDraft.customerInsight}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, customerInsight: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Big Idea</label>
                  <input
                    type="text"
                    value={campaignDraft.bigIdea}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, bigIdea: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">Key Message</label>
                  <input
                    type="text"
                    value={campaignDraft.keyMessage}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, keyMessage: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Ưu đãi</label>
                  <input
                    type="text"
                    value={campaignDraft.offer}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, offer: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">Thời gian</label>
                  <input
                    type="text"
                    value={campaignDraft.period}
                    onChange={(e) =>
                      setCampaignDraft({ ...campaignDraft, period: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-medium mb-1">
                    Từ khóa SEO (tối đa 10, ngăn cách bằng dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={keywordsText}
                    onChange={(e) => setKeywordsText(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9]"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#496B4A] text-white font-semibold"
              >
                Lưu nội dung chiến dịch
              </button>
            </form>
          )}

          {/* 8. DISCOUNTS */}
          {tab === 'discounts' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddDiscount}
                className="bg-white border border-[#E5DACB] rounded-xl p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end text-[13px]"
              >
                <div className="md:col-span-2">
                  <label className="block font-medium mb-1">Mã</label>
                  <input
                    type="text"
                    required
                    value={newDiscount.code}
                    onChange={(e) => setNewDiscount({ ...newDiscount, code: e.target.value })}
                    placeholder="SD2027"
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] uppercase"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block font-medium mb-1">Loại</label>
                  <select
                    value={newDiscount.type}
                    onChange={(e) =>
                      setNewDiscount({
                        ...newDiscount,
                        type: e.target.value as 'percent' | 'fixed',
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] bg-white"
                  >
                    <option value="percent">%</option>
                    <option value="fixed">VND</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block font-medium mb-1">Mức giảm</label>
                  <input
                    type="number"
                    min={1}
                    value={newDiscount.value}
                    onChange={(e) =>
                      setNewDiscount({ ...newDiscount, value: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                  />
                </div>
                <div className="md:col-span-3">
                  <label className="block font-medium mb-1">Đơn tối thiểu (VND)</label>
                  <input
                    type="number"
                    min={0}
                    value={newDiscount.minOrderValue}
                    onChange={(e) =>
                      setNewDiscount({ ...newDiscount, minOrderValue: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                  />
                </div>
                <button
                  type="submit"
                  className="md:col-span-3 px-4 py-2 rounded-lg bg-[#496B4A] text-white font-semibold"
                >
                  Thêm mã giảm giá
                </button>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.discounts.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white border border-[#E5DACB] rounded-xl p-5 flex justify-between gap-4"
                  >
                    <div>
                      <p className="font-extrabold text-[17px] text-[#496B4A]">{d.code}</p>
                      <p className="text-[13px] text-[#4C5449] mt-1">
                        Giảm {d.type === 'percent' ? `${d.value}%` : formatVND(d.value)} · Tối
                        thiểu {formatVND(d.minOrderValue)}
                      </p>
                      <p className="text-[12px] text-[#5C6459] mt-0.5">{d.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteDiscount(d.id)}
                      className="text-[#8F4A4A] p-1 self-start"
                      aria-label={`Xóa mã ${d.code}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 9. TOY FINDER CONFIG */}
          {tab === 'toy-finder' && (
            <form
              onSubmit={handleSaveWeights}
              className="bg-white border border-[#E5DACB] rounded-2xl p-6 max-w-2xl space-y-5 text-[14px]"
            >
              <div>
                <h2
                  className="text-[18px] font-bold text-[#343B32]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Trọng số thuật toán SD Toy Finder
                </h2>
                <p className="text-[13px] text-[#5C6459] mt-1">
                  Bộ lọc độ tuổi và ngân sách tối đa luôn được áp dụng cứng. Các trọng số dưới đây
                  dùng để xếp hạng tối đa 3 sản phẩm đủ điều kiện.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[13px] font-medium mb-1">
                    Mục tiêu học tập (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={weightsDraft.learningGoals}
                    onChange={(e) =>
                      setWeightsDraft({ ...weightsDraft, learningGoals: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Hình thức chơi (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={weightsDraft.playPreferences}
                    onChange={(e) =>
                      setWeightsDraft({
                        ...weightsDraft,
                        playPreferences: Number(e.target.value),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Khớp ngân sách (%)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={weightsDraft.budgetFit}
                    onChange={(e) =>
                      setWeightsDraft({ ...weightsDraft, budgetFit: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#D8CCB9] tabular-nums"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold"
              >
                Lưu trọng số mới
              </button>
            </form>
          )}

          {/* 10. ANALYTICS */}
          {tab === 'analytics' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#E5DACB] rounded-xl overflow-x-auto">
                <div className="px-5 py-4 border-b border-[#F0E6D8]">
                  <h2 className="font-bold text-[16px]">
                    Đối chiếu KPI mục tiêu và dữ liệu ghi nhận thực tế (trình duyệt hiện tại)
                  </h2>
                </div>
                <table className="w-full text-[13px]">
                  <thead className="bg-[#FAF5EE] text-[#5C6459] text-left">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Chỉ số</th>
                      <th className="px-5 py-3 font-semibold text-right">Mục tiêu đề xuất (Demo)</th>
                      <th className="px-5 py-3 font-semibold text-right">Ghi nhận thực tế</th>
                      <th className="px-5 py-3 font-semibold">Ghi chú nguồn dữ liệu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E6D8] tabular-nums">
                    <tr>
                      <td className="px-5 py-3 font-medium">Lượt xem trang chiến dịch MG026</td>
                      <td className="px-5 py-3 text-right">5 (học phần)</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">{mg026Views}</td>
                      <td className="px-5 py-3 text-[#5C6459]">Sự kiện mg026_view thực</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Lượt xem bài viết Blog</td>
                      <td className="px-5 py-3 text-right">5 (học phần)</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">
                        {totalBlogViews}
                      </td>
                      <td className="px-5 py-3 text-[#5C6459]">Cộng dồn lượt mở bài</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Lượt bắt đầu / hoàn tất Toy Finder</td>
                      <td className="px-5 py-3 text-right">Theo dõi sử dụng</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">
                        {toyFinderStarts} / {toyFinderCompletes}
                      </td>
                      <td className="px-5 py-3 text-[#5C6459]">Sự kiện trực tiếp</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Thêm vào giỏ hàng</td>
                      <td className="px-5 py-3 text-right">Theo dõi chuyển đổi</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">
                        {addToCartEvents}
                      </td>
                      <td className="px-5 py-3 text-[#5C6459]">Sự kiện add_to_cart</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Bắt đầu thanh toán / Hoàn tất đơn</td>
                      <td className="px-5 py-3 text-right">Theo dõi phễu</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">
                        {checkoutStarts} / {orderCompletes}
                      </td>
                      <td className="px-5 py-3 text-[#5C6459]">Đơn hàng minh họa</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 font-medium">Đăng ký bản tin</td>
                      <td className="px-5 py-3 text-right">5 (học phần)</td>
                      <td className="px-5 py-3 text-right font-bold text-[#496B4A]">
                        {state.subscribers.length}
                      </td>
                      <td className="px-5 py-3 text-[#5C6459]">Chống trùng email</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 11. SETTINGS */}
          {tab === 'settings' && (
            <div className="max-w-2xl space-y-5">
              <div className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-3">
                <h2 className="font-bold text-[17px]">Sao lưu dữ liệu minh họa (JSON)</h2>
                <p className="text-[13px] text-[#5C6459]">
                  Xuất toàn bộ sản phẩm, đơn hàng, bài viết, mã giảm giá và sự kiện phân tích hiện
                  có trên trình duyệt để nộp kèm báo cáo hoặc nhập sang Stage B (Supabase).
                </p>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải xuống bản sao lưu JSON</span>
                </button>
              </div>

              <div className="bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-3">
                <h2 className="font-bold text-[17px]">Khôi phục dữ liệu mặc định</h2>
                <p className="text-[13px] text-[#5C6459]">
                  Đặt lại giỏ hàng, sản phẩm, đơn hàng và sự kiện về trạng thái hạt giống ban đầu.
                </p>
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#8F4A4A] text-[#8F4A4A] text-[13px] font-semibold hover:bg-[#F5E4E4]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Khôi phục dữ liệu trình diễn</span>
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
