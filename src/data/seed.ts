import {
  BlogArticle,
  CampaignConfig,
  DiscountCode,
  Order,
  Product,
  ProductCategoryConfig,
  StoreState,
  ToyFinderConfig,
} from '../types';

export const ASSET_IMAGES = {
  hero: '/src/assets/images/hero_wooden_toys_1798638470013.jpg',
  mg026: '/src/assets/images/mg026_campaign_showcase_1798638470566.jpg',
  blocks: '/src/assets/images/toy_blocks_stacking_1798638471086.jpg',
  math: '/src/assets/images/toy_math_counting_1798638470693.jpg',
  sorter: '/src/assets/images/toy_sorting_puzzle_1798638472414.jpg',
  blog: '/src/assets/images/blog_learning_corner_1798638472528.jpg',
};

export const SEED_CATEGORIES: ProductCategoryConfig[] = [
  {
    id: 'blocks-construction',
    label: 'Xếp hình & lắp ráp',
    description: 'Các khối gỗ hình học giúp trẻ khám phá cấu trúc, thăng bằng và tư duy không gian.',
  },
  {
    id: 'sorting-puzzles',
    label: 'Ghép hình & phân loại',
    description: 'Trò chơi phân loại hình dạng, màu sắc và kích thước rèn luyện khả năng quan sát.',
  },
  {
    id: 'math-counting',
    label: 'Làm quen toán học',
    description: 'Bộ đếm vòng gỗ, bảng số và que tính trực quan hỗ trợ tư duy số học cơ bản.',
  },
  {
    id: 'logic-games',
    label: 'Tư duy logic',
    description: 'Bộ ghép hình thách thức nhẹ nhàng khuyến khích trẻ thử nghiệm và giải quyết vấn đề.',
  },
  {
    id: 'creative-open-ended',
    label: 'Sáng tạo mở',
    description: 'Đồ chơi gỗ không giới hạn quy tắc chơi, tạo không gian cho trí tưởng tượng tự nhiên.',
  },
];

export const SEED_TOY_FINDER_CONFIG: ToyFinderConfig = {
  ageRanges: [
    {
      id: '1-2',
      label: '1–2 tuổi',
      subtitle: 'Khám phá xúc giác, cầm nắm và phân loại cơ bản',
      minMonths: 12,
      maxMonths: 24,
    },
    {
      id: '2-3',
      label: '2–3 tuổi',
      subtitle: 'Nhận biết màu sắc, hình khối và phối hợp tay mắt',
      minMonths: 24,
      maxMonths: 36,
    },
    {
      id: '3-5',
      label: '3–5 tuổi',
      subtitle: 'Tư duy logic, xếp hình sáng tạo và làm quen con số',
      minMonths: 36,
      maxMonths: 60,
    },
    {
      id: '6-plus',
      label: 'Từ 6 tuổi trở lên',
      subtitle: 'Giải quyết vấn đề, cấu trúc không gian và chơi nhóm',
      minMonths: 72,
      maxMonths: null,
    },
  ],
  learningGoals: [
    {
      id: 'fine-motor',
      label: 'Vận động tinh',
      shortDesc: 'Rèn độ khéo léo của bàn tay và phối hợp tay – mắt.',
      description: 'Các thao tác cầm nắm, xếp chồng, xâu hạt và đặt khối vào rãnh.',
    },
    {
      id: 'logic',
      label: 'Tư duy logic',
      shortDesc: 'Quan sát quy luật, so sánh kích thước và suy luận.',
      description: 'Sắp xếp theo thứ tự, ghép cặp tương ứng và tìm quy luật trực quan.',
    },
    {
      id: 'problem-solving',
      label: 'Giải quyết vấn đề',
      shortDesc: 'Thử nghiệm nhiều cách ghép để hoàn thành thử thách.',
      description: 'Khuyến khích trẻ tự tìm lời giải khi gặp khối không khớp hoặc mất thăng bằng.',
    },
    {
      id: 'creativity',
      label: 'Sáng tạo',
      shortDesc: 'Tự do xây dựng mô hình và kể câu chuyện riêng.',
      description: 'Đồ chơi mở giúp trẻ phát huy trí tưởng tượng mà không bó buộc đáp án.',
    },
    {
      id: 'color-shape',
      label: 'Nhận biết màu sắc và hình khối',
      shortDesc: 'Phân biệt hình học cơ bản và các gam màu hài hòa.',
      description: 'Xây dựng vốn từ vựng trực quan về hình tròn, vuông, tam giác và màu sắc.',
    },
    {
      id: 'early-math',
      label: 'Làm quen với toán học',
      shortDesc: 'Tiếp cận số đếm, lượng và phép tính đơn giản.',
      description: 'Biểu diễn con số bằng vật thể gỗ cụ thể giúp trẻ dễ hình dung.',
    },
  ],
  playPreferences: [
    {
      id: 'stacking',
      label: 'Xếp hình',
      description: 'Xếp chồng khối cao, cân bằng các vòng hoặc vòm gỗ.',
    },
    {
      id: 'building',
      label: 'Lắp ráp',
      description: 'Tạo cấu trúc, nhà cửa, cầu đường hoặc mô hình 3D.',
    },
    {
      id: 'matching-sorting',
      label: 'Ghép và phân loại',
      description: 'Đặt đúng hình vào ô trống, phân nhóm theo màu và cỡ.',
    },
    {
      id: 'creative',
      label: 'Sáng tạo',
      description: 'Chơi tự do, kết hợp nhiều mảnh gỗ theo ý thích.',
    },
    {
      id: 'independent',
      label: 'Chơi độc lập',
      description: 'Trẻ có thể tự tập trung khám phá trong không gian yên tĩnh.',
    },
    {
      id: 'family',
      label: 'Tương tác cùng gia đình',
      description: 'Phù hợp để phụ huynh và trẻ cùng chơi, đặt câu hỏi gợi mở.',
    },
  ],
  budgetRanges: [
    {
      id: 'under-300',
      label: 'Dưới 300.000đ',
      min: 0,
      max: 300000,
    },
    {
      id: '300-500',
      label: '300.000–500.000đ',
      min: 300000,
      max: 500000,
    },
    {
      id: '500-1000',
      label: '500.000–1.000.000đ',
      min: 500000,
      max: 1000000,
    },
    {
      id: 'over-1000',
      label: 'Trên 1.000.000đ',
      min: 1000000,
      max: null,
    },
  ],
  weights: {
    learningGoals: 45,
    playPreferences: 30,
    budgetFit: 25,
  },
};

export const SEED_PRODUCTS: Product[] = [
  {
    id: 'prod-mg026',
    sku: 'MG026',
    name: 'Bộ đồ chơi gỗ khám phá MG026',
    slug: 'mg026-san-pham-chu-luc',
    shortDescription:
      'Sản phẩm nổi bật của SD Wooden Toys, đồng hành cùng bé trong các hoạt động xếp hình, tư duy và sáng tạo mỗi ngày.',
    description:
      'MG026 là lựa chọn nổi bật dành cho gia đình đang tìm kiếm một bộ đồ chơi gỗ đa năng giúp trẻ tập trung và phát triển tư duy tự nhiên. Các thông số kỹ thuật chi tiết và hướng dẫn sử dụng đầy đủ đang được cửa hàng cập nhật theo lô sản phẩm mới nhất.',
    price: 490000,
    imageUrl: ASSET_IMAGES.mg026,
    galleryUrls: [ASSET_IMAGES.mg026, ASSET_IMAGES.hero, ASSET_IMAGES.blocks],
    svgVariant: 'mg026',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: 'Từ 3 tuổi trở lên',
    learningGoals: ['logic', 'problem-solving', 'creativity', 'color-shape'],
    playPreferences: ['building', 'stacking', 'independent', 'family'],
    categoryId: 'logic-games',
    materials: 'Gỗ tự nhiên (đang cập nhật thông số chi tiết)',
    dimensions: 'Đang cập nhật',
    pieceCount: 'Đang cập nhật',
    safetyInfo:
      'Khuyến nghị chơi đúng nhóm tuổi và có sự đồng hành quan sát của người lớn với trẻ nhỏ.',
    stock: 24,
    featured: true,
    active: true,
    isHeroSku: true,
    origin: 'demo',
    variants: [
      { id: 'v-mg026-std', label: 'Phiên bản tiêu chuẩn', priceDelta: 0, stock: 16 },
      { id: 'v-mg026-gift', label: 'Kèm hộp quà tặng', priceDelta: 60000, stock: 8 },
    ],
  },
  {
    id: 'prod-demo-01',
    sku: 'SD-DM01',
    name: 'Bộ khối gỗ xếp hình tự nhiên',
    slug: 'bo-khoi-go-xep-hinh-tu-nhien',
    shortDescription:
      'Bộ khối hình học tối giản giúp trẻ tự do xây dựng tháp, nhà và khám phá nguyên lý cân bằng.',
    description:
      'Bộ gồm nhiều khối trụ, lập phương, tam giác và vòm cong mang sắc gỗ ấm dịu mắt. Không giới hạn cách chơi cố định, trẻ có thể sáng tạo mô hình theo ý thích cá nhân hoặc chơi xây dựng cùng cha mẹ.',
    price: 380000,
    imageUrl: ASSET_IMAGES.blocks,
    galleryUrls: [ASSET_IMAGES.blocks, ASSET_IMAGES.hero],
    svgVariant: 'blocks',
    imageIsIllustrative: true,
    ageRanges: ['2-3', '3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '2–6+ tuổi',
    learningGoals: ['creativity', 'fine-motor', 'color-shape'],
    playPreferences: ['stacking', 'building', 'creative', 'family'],
    categoryId: 'blocks-construction',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '24 chi tiết',
    safetyInfo: 'Nên có sự quan sát của người lớn khi trẻ nhỏ chơi.',
    stock: 18,
    featured: true,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-02',
    sku: 'SD-DM02',
    name: 'Bảng gỗ đếm vòng & làm quen số',
    slug: 'bang-go-dem-vong-lam-quen-so',
    shortDescription:
      'Bảng gỗ trực quan kết hợp cọc xâu vòng và hạt trượt hỗ trợ trẻ nhận diện lượng và thứ tự con số.',
    description:
      'Giúp trẻ liên kết trực tiếp giữa ký hiệu chữ số và số lượng vòng gỗ tương ứng. Các gam màu nhẹ nhàng từ gỗ tự nhiên, xanh rêu và xám lá xô thơm tạo cảm giác dễ chịu khi tập trung.',
    price: 340000,
    imageUrl: ASSET_IMAGES.math,
    galleryUrls: [ASSET_IMAGES.math, ASSET_IMAGES.blog],
    svgVariant: 'math',
    imageIsIllustrative: true,
    ageRanges: ['2-3', '3-5'],
    ageMetadataVerified: true,
    ageLabel: '2–5 tuổi',
    learningGoals: ['early-math', 'fine-motor', 'logic', 'color-shape'],
    playPreferences: ['matching-sorting', 'independent', 'family'],
    categoryId: 'math-counting',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: 'Bảng gỗ và các vòng đếm',
    safetyInfo: 'Không phù hợp với trẻ dưới độ tuổi khuyến nghị do có chi tiết nhỏ.',
    stock: 15,
    featured: true,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-03',
    sku: 'SD-DM03',
    name: 'Hộp thả khối hình học cầm tay',
    slug: 'hop-tha-khoi-hinh-hoc-cam-tay',
    shortDescription:
      'Hộp gỗ có quai xách kết hợp các khối trụ, vuông, chữ nhật và tam giác rèn phối hợp tay mắt.',
    description:
      'Thiết kế cho giai đoạn đầu khám phá hình dạng cơ bản. Trẻ quan sát mặt rãnh trên nắp hộp và xoay khối sao cho khớp, đồng thời hình thành thói quen cất gọn đồ chơi vào hộp sau khi chơi xong.',
    price: 290000,
    imageUrl: ASSET_IMAGES.sorter,
    galleryUrls: [ASSET_IMAGES.sorter, ASSET_IMAGES.hero],
    svgVariant: 'sorter',
    imageIsIllustrative: true,
    ageRanges: ['1-2', '2-3'],
    ageMetadataVerified: true,
    ageLabel: '1–3 tuổi',
    learningGoals: ['fine-motor', 'color-shape', 'problem-solving'],
    playPreferences: ['matching-sorting', 'independent'],
    categoryId: 'sorting-puzzles',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '1 hộp gỗ + 8 khối hình',
    safetyInfo: 'Góc cạnh được thiết kế chú trọng độ an toàn khi trẻ cầm nắm.',
    stock: 20,
    featured: true,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-04',
    sku: 'SD-DM04',
    name: 'Bộ ghép hình Tangram gỗ bảy mảnh',
    slug: 'bo-ghep-hinh-tangram-go',
    shortDescription:
      'Bộ ghép hình học phẳng cổ điển giúp trẻ rèn luyện trí tưởng tượng không gian và logic.',
    description:
      'Bảy mảnh ghép gỗ cơ bản có thể tạo thành hàng chục hình dáng quen thuộc như con thuyền, ngôi nhà hay chữ số. Phù hợp cho giờ chơi yên tĩnh hoặc hoạt động tương tác giữa phụ huynh và trẻ.',
    price: 220000,
    imageUrl: ASSET_IMAGES.blog,
    svgVariant: 'tangram',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '3–6+ tuổi',
    learningGoals: ['logic', 'problem-solving', 'creativity', 'color-shape'],
    playPreferences: ['matching-sorting', 'creative', 'independent', 'family'],
    categoryId: 'logic-games',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '7 mảnh ghép + khay gỗ',
    safetyInfo: 'Nên chơi dưới sự quan sát của người lớn với trẻ dưới 3 tuổi.',
    stock: 30,
    featured: false,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-05',
    sku: 'SD-DM05',
    name: 'Cầu vồng gỗ xếp tầng màu trung tính',
    slug: 'cau-vong-go-xep-tang',
    shortDescription:
      'Các vòng cung gỗ lồng ghép mềm mại mang bảng màu đất, phù hợp cả xếp tầng lẫn trang trí góc chơi.',
    description:
      'Một món đồ chơi mở điển hình trong phong cách tối giản tự nhiên. Trẻ có thể xếp chồng từ lớn đến nhỏ, tạo thành đường hầm cho xe gỗ, hoặc kết hợp với các khối vuông khác để dựng mô hình sáng tạo.',
    price: 460000,
    svgVariant: 'arch',
    imageIsIllustrative: true,
    ageRanges: ['1-2', '2-3', '3-5'],
    ageMetadataVerified: true,
    ageLabel: '1–5 tuổi',
    learningGoals: ['creativity', 'fine-motor', 'color-shape'],
    playPreferences: ['stacking', 'creative', 'independent'],
    categoryId: 'creative-open-ended',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '6 vòng cung',
    safetyInfo: 'Kiểm tra định kỳ bề mặt gỗ và ngưng sử dụng nếu sản phẩm có dấu hiệu nứt vỡ.',
    stock: 11,
    featured: true,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-06',
    sku: 'SD-DM06',
    name: 'Bộ xâu hạt gỗ hình khối cơ bản',
    slug: 'bo-xau-hat-go-hinh-khoi',
    shortDescription:
      'Bộ hạt gỗ nhiều hình dạng kèm dây luồn có đầu gỗ cứng giúp rèn sự kiên nhẫn và khéo léo.',
    description:
      'Hoạt động xâu hạt đòi hỏi sự phối hợp nhịp nhàng giữa hai bàn tay và ánh mắt tập trung. Phụ huynh có thể gợi ý trẻ tạo chuỗi quy luật xen kẽ theo màu sắc hoặc hình khối để kết hợp làm quen với tư duy lặp.',
    price: 250000,
    svgVariant: 'beads',
    imageIsIllustrative: true,
    ageRanges: ['2-3', '3-5'],
    ageMetadataVerified: true,
    ageLabel: '2–5 tuổi',
    learningGoals: ['fine-motor', 'color-shape', 'logic'],
    playPreferences: ['matching-sorting', 'creative', 'independent'],
    categoryId: 'sorting-puzzles',
    materials: 'Gỗ tự nhiên và dây cotton',
    dimensions: 'Đang cập nhật',
    pieceCount: '18 hạt gỗ + 2 dây xâu',
    safetyInfo: 'Cần có sự giám sát của người lớn khi trẻ thao tác với dây.',
    stock: 22,
    featured: false,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-07',
    sku: 'SD-DM07',
    name: 'Bàn tính gỗ hạt trượt hai mặt',
    slug: 'ban-tinh-go-hat-truot',
    shortDescription:
      'Khung bàn tính gỗ gọn gàng hỗ trợ trẻ hình dung trực quan phép cộng trừ trong phạm vi cơ bản.',
    description:
      'Thay vì ghi nhớ máy móc, trẻ có thể gạt từng hàng hạt gỗ để tự kiểm chứng kết quả cộng trừ đơn giản. Thiết kế thanh gỗ trầm ấm phù hợp đặt tại góc học tập tại nhà.',
    price: 420000,
    svgVariant: 'abacus',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '3–6+ tuổi',
    learningGoals: ['early-math', 'logic', 'problem-solving'],
    playPreferences: ['independent', 'family'],
    categoryId: 'math-counting',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: 'Khung gỗ + 50 hạt trượt',
    safetyInfo: 'Khuyến nghị cho trẻ từ 3 tuổi trở lên.',
    stock: 9,
    featured: false,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-08',
    sku: 'SD-DM08',
    name: 'Tháp cân bằng khối đá gỗ nghệ thuật',
    slug: 'thap-can-bang-khoi-go',
    shortDescription:
      'Những khối gỗ vát cạnh đa diện thử thách khả năng giữ thăng bằng và sự tập trung nhẹ nhàng.',
    description:
      'Khác với khối vuông truyền thống, các mặt vát không đều buộc trẻ quan sát trọng tâm cẩn thận hơn trước khi đặt thêm khối mới. Có thể chơi cá nhân hoặc thay phiên từng người trong gia đình.',
    price: 540000,
    svgVariant: 'balance',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '3–6+ tuổi',
    learningGoals: ['problem-solving', 'fine-motor', 'creativity'],
    playPreferences: ['stacking', 'family', 'independent'],
    categoryId: 'creative-open-ended',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '12 khối đa diện',
    safetyInfo: 'Khuyến nghị cho trẻ từ 3 tuổi trở lên.',
    stock: 14,
    featured: true,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-09',
    sku: 'SD-DM09',
    name: 'Bộ lắp ráp kiến trúc gỗ sáng tạo (Hộp lớn)',
    slug: 'bo-lap-rap-kien-truc-go-hop-lon',
    shortDescription:
      'Bộ khối xây dựng mở rộng nhiều kích thước dành cho không gian chơi sáng tạo của gia đình.',
    description:
      'Gồm nhiều dạng khối cột, dầm, vòm và mái tam giác giúp trẻ mở rộng quy mô mô hình từ ngôi nhà đơn giản đến cả khu phố thu nhỏ. Thích hợp làm quà tặng sinh nhật hoặc cho hai bé cùng chơi.',
    price: 1120000,
    svgVariant: 'blocks',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '3–6+ tuổi',
    learningGoals: ['creativity', 'logic', 'problem-solving', 'early-math'],
    playPreferences: ['building', 'stacking', 'creative', 'family'],
    categoryId: 'blocks-construction',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '64 chi tiết',
    safetyInfo: 'Khuyến nghị bảo quản nơi khô ráo, tránh ẩm ướt.',
    stock: 6,
    featured: false,
    active: true,
    origin: 'demo',
  },
  {
    id: 'prod-demo-10',
    sku: 'SD-DM10',
    name: 'Đồng hồ gỗ học giờ & phân loại hình',
    slug: 'dong-ho-go-hoc-gio-phan-loai',
    shortDescription:
      'Mặt đồng hồ gỗ kết hợp các thẻ số rời giúp trẻ làm quen khái niệm thời gian và giờ sinh hoạt.',
    description:
      'Sản phẩm vừa đóng vai trò bảng phân loại hình khối đơn giản với trẻ nhỏ, vừa giúp trẻ lớn hơn thực hành đọc kim giờ và kim phút thông qua các mốc quen thuộc như giờ ăn, giờ chơi và giờ ngủ.',
    price: 270000,
    svgVariant: 'clock',
    imageIsIllustrative: true,
    ageRanges: ['3-5', '6-plus'],
    ageMetadataVerified: true,
    ageLabel: '3–6+ tuổi',
    learningGoals: ['early-math', 'color-shape', 'logic'],
    playPreferences: ['matching-sorting', 'family'],
    categoryId: 'math-counting',
    materials: 'Gỗ tự nhiên',
    dimensions: 'Đang cập nhật',
    pieceCount: '1 mặt đồng hồ + 12 khối số',
    safetyInfo: 'Khuyến nghị sử dụng dưới sự hướng dẫn của phụ huynh với trẻ nhỏ.',
    stock: 0,
    featured: false,
    active: true,
    origin: 'demo',
  },
];

export const SEED_BLOG_POSTS: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'huong-dan-lua-chon-do-choi-go-theo-do-tuoi',
    title: 'Hướng dẫn lựa chọn đồ chơi gỗ theo độ tuổi của bé',
    excerpt:
      'Mỗi giai đoạn từ 1 đến trên 6 tuổi đều có cách khám phá thế giới khác nhau. Dưới đây là gợi ý tổng quan giúp phụ huynh chọn lựa phù hợp hơn.',
    category: 'Hướng dẫn chọn đồ chơi',
    publishedAt: '2026-11-18T08:00:00Z',
    readTime: '4 phút đọc',
    authorLabel: 'Đội ngũ SD Wooden Toys',
    imageUrl: ASSET_IMAGES.hero,
    svgTheme: 'age-guide',
    imageIsIllustrative: true,
    relatedProductIds: ['prod-demo-03', 'prod-demo-01', 'prod-mg026'],
    published: true,
    views: 0,
    likes: 0,
    sections: [
      {
        heading: 'Giai đoạn 1–2 tuổi: Chạm, cầm nắm và phân loại cơ bản',
        paragraphs: [
          'Ở những năm đầu đời, trẻ thường khám phá đồ vật thông qua xúc giác và thao tác đơn giản như bỏ vào, lấy ra hoặc xếp vài khối lớn. Các hộp thả khối hình học cơ bản với chi tiết to bản, dễ cầm là gợi ý tham khảo thường gặp trong giai đoạn này.',
          'Phụ huynh nên chú ý hướng dẫn về độ tuổi khuyến nghị của nhà sản xuất, đồng thời luôn đồng hành quan sát khi trẻ chơi với các chi tiết rời.',
        ],
      },
      {
        heading: 'Giai đoạn 2–5 tuổi: Màu sắc, hình khối và trí tưởng tượng',
        paragraphs: [
          'Khi khả năng phối hợp tay và mắt linh hoạt hơn, trẻ bắt đầu hứng thú với việc xếp tháp cao, ghép hình theo rãnh, xâu hạt và làm quen với các con số qua vật đếm trực quan.',
          'Đây cũng là thời điểm thích hợp để giới thiệu các bộ đồ chơi mở như khối gỗ xếp hình hoặc cầu vồng gỗ, giúp trẻ tự tạo nên câu chuyện và mô hình của riêng mình.',
        ],
      },
      {
        heading: 'Giai đoạn từ 6 tuổi trở lên: Tư duy không gian và chơi cùng gia đình',
        paragraphs: [
          'Trẻ lớn hơn thường thích những thử thách cần kiên nhẫn như lắp ráp cấu trúc nhiều tầng, giải bộ ghép Tangram hay trò chơi giữ thăng bằng. Phụ huynh có thể biến giờ chơi thành khoảng thời gian trò chuyện tự nhiên giữa các thành viên.',
        ],
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'tim-hieu-cac-nhom-do-choi-giao-duc',
    title: 'Tìm hiểu các nhóm đồ chơi giáo dục phổ biến tại SD',
    excerpt:
      'Phân loại rõ ràng theo mục tiêu chơi và học giúp người mua quà và phụ huynh tiết kiệm thời gian khi tìm kiếm sản phẩm.',
    category: 'Kiến thức sản phẩm',
    publishedAt: '2026-11-24T08:00:00Z',
    readTime: '5 phút đọc',
    authorLabel: 'Đội ngũ SD Wooden Toys',
    imageUrl: ASSET_IMAGES.sorter,
    svgTheme: 'categories',
    imageIsIllustrative: true,
    relatedProductIds: ['prod-demo-02', 'prod-demo-04', 'prod-demo-05'],
    published: true,
    views: 0,
    likes: 0,
    sections: [
      {
        heading: 'Vì sao việc phân nhóm đồ chơi lại hữu ích?',
        paragraphs: [
          'Khi mua sắm trực tuyến, nhiều phụ huynh và người tặng quà gặp khó khăn trước hàng loạt mẫu mã nhưng thiếu thông tin rõ ràng về cách chơi. Việc sắp xếp danh mục theo mục tiêu học tập như vận động tinh, tư duy logic hay sáng tạo giúp việc tìm kiếm trực quan và có cơ sở hơn.',
        ],
      },
      {
        heading: 'Các nhóm đồ chơi chính tại SD Wooden Toys',
        paragraphs: [
          '1. Nhóm xếp hình & lắp ráp: Gồm các bộ khối gỗ cơ bản và bộ xây dựng mở rộng để trẻ thử nghiệm cấu trúc và thăng bằng.',
          '2. Nhóm ghép hình & phân loại: Gồm hộp thả khối, bộ xâu hạt và ghép hình phẳng giúp rèn luyện quan sát.',
          '3. Nhóm làm quen toán học: Gồm bảng đếm vòng, bàn tính và đồng hồ gỗ học giờ nhằm trực quan hóa các khái niệm số học.',
        ],
      },
      {
        heading: 'Kết hợp bộ công cụ SD Toy Finder',
        paragraphs: [
          'Nếu chưa chắc bé phù hợp với nhóm nào, phụ huynh có thể thử công cụ SD Toy Finder để lọc sản phẩm theo độ tuổi, mục tiêu mong muốn, sở thích chơi và ngân sách dự kiến.',
        ],
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'kham-pha-nhung-cach-hoc-thong-qua-vui-choi',
    title: 'Khám phá những cách học thông qua vui chơi tại nhà',
    excerpt:
      'Một vài gợi ý nhẹ nhàng để biến góc chơi tại nhà thành không gian khám phá ấm áp mà không tạo áp lực cho trẻ.',
    category: 'Góc học tập',
    publishedAt: '2026-12-01T08:00:00Z',
    readTime: '4 phút đọc',
    authorLabel: 'Đội ngũ SD Wooden Toys',
    imageUrl: ASSET_IMAGES.blog,
    svgTheme: 'play-learning',
    imageIsIllustrative: true,
    relatedProductIds: ['prod-demo-01', 'prod-demo-08', 'prod-demo-02'],
    published: true,
    views: 0,
    likes: 0,
    sections: [
      {
        heading: 'Bắt đầu từ sự quan sát và nhịp độ tự nhiên của trẻ',
        paragraphs: [
          'Học thông qua vui chơi không nhất thiết phải có giáo trình phức tạp. Đôi khi chỉ cần bày gọn 2–3 món đồ chơi trên khay gỗ thấp, trẻ sẽ tự chọn món thu hút sự tò mò của mình trong ngày hôm đó.',
        ],
      },
      {
        heading: 'Gợi ý những câu hỏi mở thay vì chỉ dẫn sẵn',
        paragraphs: [
          'Khi trẻ đang xếp khối, thay vì chỉ cách làm đúng ngay lập tức, người lớn có thể thử hỏi: "Con nghĩ đặt khối nào ở dưới sẽ vững hơn?" hoặc "Có cách nào khác để ghép hình này không?". Cách trò chuyện đó giữ cho giờ chơi luôn thoải mái và khuyến khích sự chủ động.',
        ],
      },
      {
        heading: 'Sắp xếp luân phiên để làm mới trải nghiệm',
        paragraphs: [
          'Việc cất bớt một số món và xoay vòng sau vài tuần giúp góc chơi gọn gàng hơn, đồng thời tạo lại sự hào hứng khi trẻ gặp lại những khối gỗ quen thuộc.',
        ],
      },
    ],
  },
  {
    id: 'blog-4',
    slug: 'huong-dan-ve-sinh-va-bao-quan-do-choi-go',
    title: 'Hướng dẫn vệ sinh và bảo quản đồ chơi gỗ bền đẹp',
    excerpt:
      'Các bước làm sạch và lưu trữ đơn giản giúp giữ bề mặt gỗ ổn định trong suốt quá trình sử dụng hàng ngày.',
    category: 'Bảo quản & sử dụng',
    publishedAt: '2026-12-06T08:00:00Z',
    readTime: '3 phút đọc',
    authorLabel: 'Đội ngũ SD Wooden Toys',
    imageUrl: ASSET_IMAGES.blocks,
    svgTheme: 'care',
    imageIsIllustrative: true,
    relatedProductIds: ['prod-demo-03', 'prod-demo-06', 'prod-demo-01'],
    published: true,
    views: 0,
    likes: 0,
    sections: [
      {
        heading: 'Làm sạch định kỳ bằng khăn ẩm mềm',
        paragraphs: [
          'Đồ chơi gỗ không nên ngâm trực tiếp trong nước lâu vì độ ẩm cao có thể làm gỗ trương nở hoặc ảnh hưởng đến bề mặt sơn. Phụ huynh có thể dùng khăn mềm vắt ráo nước sạch để lau nhẹ bề mặt, sau đó để khô tự nhiên ở nơi thoáng mát.',
        ],
      },
      {
        heading: 'Tránh ánh nắng gắt trực tiếp và nơi ẩm ướt',
        paragraphs: [
          'Nên cất đồ chơi trong hộp hoặc trên kệ khô ráo, tránh đặt gần nguồn nhiệt hoặc ánh nắng chiếu trực tiếp nhiều giờ. Kiểm tra định kỳ các chi tiết rời để loại bỏ hoặc tạm ngừng sử dụng những mảnh bị nứt vỡ.',
        ],
      },
      {
        heading: 'Lưu ý chung',
        paragraphs: [
          'Đây là hướng dẫn chăm sóc gỗ tham khảo chung. Khi sử dụng sản phẩm thực tế, vui lòng đọc kỹ hướng dẫn bảo quản đi kèm từ nhà sản xuất.',
        ],
      },
    ],
  },
  {
    id: 'blog-5',
    slug: 'gioi-thieu-mg026-va-chien-dich-marketing',
    title: 'Khám phá bộ đồ chơi gỗ MG026 — Lựa chọn nổi bật tại SD',
    excerpt:
      'Gợi ý cách đồng hành cùng bé khi chơi với bộ đồ chơi gỗ MG026 và những điểm đáng chú ý khi chọn mua.',
    category: 'Sản phẩm nổi bật',
    publishedAt: '2026-12-12T08:00:00Z',
    readTime: '4 phút đọc',
    authorLabel: 'Đội ngũ SD Wooden Toys',
    imageUrl: ASSET_IMAGES.mg026,
    svgTheme: 'mg026',
    imageIsIllustrative: true,
    relatedProductIds: ['prod-mg026', 'prod-demo-01', 'prod-demo-04'],
    published: true,
    views: 0,
    likes: 0,
    sections: [
      {
        heading: 'Vì sao MG026 được nhiều phụ huynh quan tâm?',
        paragraphs: [
          'Với định hướng chơi thông minh và khám phá tự nhiên, bộ đồ chơi gỗ MG026 được thiết kế để phù hợp với nhiều cách chơi khác nhau: từ tự chơi tập trung đến tương tác cùng gia đình.',
          'Sản phẩm khuyến khích trẻ quan sát, thử nghiệm và rèn luyện sự khéo léo một cách nhẹ nhàng mỗi ngày.',
        ],
      },
      {
        heading: 'Gợi ý cách chơi cùng bé tại nhà',
        paragraphs: [
          'Phụ huynh có thể bắt đầu bằng cách để bé tự do làm quen với từng chi tiết gỗ, sau đó đặt những câu hỏi mở như "Con muốn xây gì hôm nay?" hay "Làm thế nào để mô hình đứng vững hơn?" để khơi gợi trí tưởng tượng.',
        ],
      },
      {
        heading: 'Kiểm tra độ phù hợp với SD Toy Finder',
        paragraphs: [
          'Nếu bạn đang phân vân giữa MG026 và các mẫu khác trong cửa hàng, hãy mở công cụ SD Toy Finder để lọc theo độ tuổi, mục tiêu học tập, hình thức vui chơi và ngân sách dự kiến.',
        ],
      },
    ],
  },
];

export const SEED_CAMPAIGN: CampaignConfig = {
  sku: 'MG026',
  headline: 'MG026 — Điểm khởi đầu cho hành trình chơi có chủ đích',
  subheadline:
    'Lựa chọn nổi bật từ SD Wooden Toys giúp trẻ rèn tư duy logic, khả năng tập trung và thỏa sức sáng tạo qua những giờ chơi gỗ tự nhiên.',
  customerInsight:
    'Phụ huynh luôn muốn tìm một món đồ chơi gỗ vừa gần gũi, vừa giúp con chơi tập trung lâu hơn mỗi ngày mà không bị bối rối giữa quá nhiều lựa chọn thiếu thông tin.',
  bigIdea:
    'Chọn đúng đồ chơi bắt đầu từ hiểu đúng cách con chơi — rõ ràng thông tin và dễ chọn lựa cùng SD Toy Finder.',
  keyMessage:
    'Khám phá MG026 trong trải nghiệm mua sắm trực tuyến gọn gàng, thân thiện và thuận tiện tại SD Educational Toy Store.',
  offer: 'Nhập mã MG026DEMO giảm ngay 50.000đ cho đơn hàng từ 450.000đ.',
  period: 'Ưu đãi đặc biệt dành cho khách hàng mua sắm trực tuyến',
  targetAudience: 'Phụ huynh, người chăm sóc và người mua quà tặng cho trẻ từ 3 tuổi trở lên.',
  ctaLabel: 'Thêm vào giỏ hàng',
  seoTitle: 'MG026 — Sản phẩm nổi bật | SD Educational Toy Store',
  seoDescription:
    'Khám phá bộ đồ chơi gỗ giáo dục MG026 tại SD Educational Toy Store — đồng hành cùng trẻ trong hành trình học qua vui chơi.',
  keywords: [
    'MG026',
    'đồ chơi gỗ giáo dục',
    'SD Wooden Toys',
    'đồ chơi Montessori',
    'chọn đồ chơi theo độ tuổi',
    'SD Toy Finder',
    'quà tặng gỗ cho bé',
    'học qua vui chơi',
  ],
  customerProblem: [
    'Khó xác định món đồ chơi nào thật sự phù hợp với độ tuổi hiện tại của trẻ.',
    'Thiếu thông tin rõ ràng về mục tiêu học tập, hình thức chơi và cách bảo quản sản phẩm.',
    'Mất nhiều thời gian tìm kiếm giữa quá nhiều sản phẩm không được phân loại.',
    'Mong muốn quy trình mua sắm và chính sách đổi trả thuận tiện, minh bạch.',
  ],
  verifiedHighlights: [
    'Sản phẩm nổi bật mã SKU MG026 tại SD Wooden Toys.',
    'Phù hợp đa dạng mục tiêu: tư duy logic, giải quyết vấn đề và sáng tạo.',
    'Tích hợp gợi ý độ phù hợp trong công cụ SD Toy Finder.',
    'Hỗ trợ đặt mua nhanh chóng, theo dõi đơn hàng trực tiếp trong tài khoản.',
  ],
  faqs: [
    {
      question: 'Bộ đồ chơi gỗ MG026 phù hợp với trẻ mấy tuổi?',
      answer:
        'Sản phẩm được gợi ý cho trẻ từ 3 tuổi trở lên, phù hợp cho cả chơi độc lập lẫn chơi tương tác cùng gia đình.',
    },
    {
      question: 'Tôi có thể kiểm tra xem bé có hợp với MG026 không?',
      answer:
        'Bạn có thể sử dụng công cụ SD Toy Finder để chọn độ tuổi, mục tiêu học tập, sở thích chơi và ngân sách. Hệ thống sẽ gợi ý các lựa chọn phù hợp nhất và giải thích lý do.',
    },
    {
      question: 'Có ưu đãi gì khi mua MG026 hôm nay?',
      answer:
        'Bạn có thể áp dụng mã MG026DEMO (giảm 50.000đ cho đơn từ 450.000đ) hoặc mã SDCHAO10 (giảm 10% cho đơn từ 300.000đ) tại trang Giỏ hàng.',
    },
  ],
  publishedExternally: true,
};

export const SEED_DISCOUNTS: DiscountCode[] = [
  {
    id: 'disc-1',
    code: 'SDCHAO10',
    description: 'Ưu đãi chào mừng — Giảm 10% cho đơn hàng từ 300.000đ.',
    type: 'percent',
    value: 10,
    minOrderValue: 300000,
    active: true,
    expiryLabel: 'Đang áp dụng',
  },
  {
    id: 'disc-2',
    code: 'MG026DEMO',
    description: 'Ưu đãi sản phẩm MG026 — Giảm trực tiếp 50.000đ cho đơn từ 450.000đ.',
    type: 'fixed',
    value: 50000,
    minOrderValue: 450000,
    active: true,
    expiryLabel: 'Đang áp dụng',
  },
];

// Clearly marked academic demonstration order so Admin has initial populated structure
export const SEED_DEMO_ORDERS: Order[] = [
  {
    id: 'ord-demo-seed-1',
    orderNumber: 'SD-DEMO-001',
    customerId: 'cust-demo-seed',
    createdAt: '2026-12-20T09:30:00Z',
    customer: {
      fullName: 'Khách hàng mẫu (Minh họa)',
      phone: '0900000000',
      email: 'khach-mau@demo.local',
      address: 'Địa chỉ minh họa số 01',
      ward: 'Phường mẫu',
      district: 'Quận mẫu',
      city: 'Thành phố Hồ Chí Minh',
      note: 'Đơn hàng mẫu để minh họa giao diện quản lý — không phải doanh thu thực.',
    },
    items: [
      {
        productId: 'prod-mg026',
        sku: 'MG026',
        name: 'Sản phẩm chủ lực MG026 (Bản trình diễn)',
        variantLabel: 'Phiên bản tiêu chuẩn (Minh họa)',
        unitPrice: 490000,
        quantity: 1,
        lineTotal: 490000,
      },
    ],
    subtotal: 490000,
    discountAmount: 0,
    shippingMethod: 'standard',
    shippingFee: 30000,
    total: 520000,
    paymentMethod: 'cod',
    status: 'Pending',
    isDemoOrder: true,
  },
];

export const FAQ_ITEMS = [
  {
    category: 'Tài khoản & Mua sắm',
    question: 'Tôi có cần đăng nhập để xem sản phẩm và sử dụng SD Toy Finder không?',
    answer:
      'Không. Bạn có thể tự do xem danh mục, tìm kiếm, đọc bài viết tại Góc học tập và sử dụng công cụ SD Toy Finder mà không cần đăng nhập.',
  },
  {
    category: 'Tài khoản & Mua sắm',
    question: 'Vì sao tôi cần đăng nhập trước khi thêm vào giỏ hoặc mua hàng?',
    answer:
      'Việc đăng nhập giúp gắn giỏ hàng và đơn hàng đúng với tài khoản của bạn, đảm bảo lịch sử mua sắm riêng tư và giúp bạn theo dõi trạng thái đơn hàng thuận tiện hơn.',
  },
  {
    category: 'SD Toy Finder',
    question: 'SD Toy Finder gợi ý đồ chơi bằng cách nào?',
    answer:
      'SD Toy Finder lọc đúng các sản phẩm phù hợp với độ tuổi và ngân sách tối đa của bạn, sau đó xếp hạng theo mục tiêu học tập và hình thức vui chơi mà gia đình ưu tiên.',
  },
  {
    category: 'SD Toy Finder',
    question: 'Công cụ có thu thập thông tin cá nhân của trẻ em không?',
    answer:
      'Không. Hệ thống chỉ hỏi nhóm độ tuổi chung, mục tiêu học tập, hình thức vui chơi yêu thích và ngân sách dự kiến; hoàn toàn không thu thập tên trẻ, ngày sinh chính xác, hình ảnh hay trường học.',
  },
  {
    category: 'Vận chuyển & Đổi trả',
    question: 'Cửa hàng áp dụng phí vận chuyển như thế nào?',
    answer:
      'Giao hàng tiêu chuẩn miễn phí cho đơn hàng từ 600.000đ (30.000đ với đơn dưới 600.000đ). Giao hàng nhanh có phí 55.000đ.',
  },
  {
    category: 'Thanh toán',
    question: 'Tôi có thể chọn những phương thức thanh toán nào?',
    answer:
      'Bạn có thể lựa chọn Thanh toán khi nhận hàng (COD), Chuyển khoản ngân hàng hoặc Thanh toán trực tuyến. Xin lưu ý phiên bản hiện tại là trải nghiệm mua sắm mô phỏng nên chưa phát sinh giao dịch trừ tiền thật.',
  },
];

export function createInitialStoreState(): StoreState {
  return {
    products: SEED_PRODUCTS,
    categories: SEED_CATEGORIES,
    toyFinderConfig: SEED_TOY_FINDER_CONFIG,
    cart: [],
    orders: SEED_DEMO_ORDERS,
    blogPosts: SEED_BLOG_POSTS,
    campaign: SEED_CAMPAIGN,
    discounts: SEED_DISCOUNTS,
    subscribers: [],
    contactMessages: [],
    events: [],
    customerAccounts: [],
    currentCustomerId: null,
    customerProfile: null,
    adminLoggedIn: false,
    adminEmail: null,
    likedBlogIds: [],
    appliedDiscountCode: null,
  };
}
