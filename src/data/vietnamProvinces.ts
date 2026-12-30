export interface VietnamProvince {
  name: string;
  shortName: string;
  type: 'city' | 'province';
  typeLabel: 'TP trực thuộc TW' | 'Tỉnh';
}

/**
 * Strip Vietnamese diacritics for accent-insensitive search (handles đ/Đ).
 */
export function normalizeVietnamese(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Complete, official list of Vietnam's 34 provincial-level administrative units
 * under National Assembly Resolution No. 202/2025/QH15 (effective July 1, 2025):
 * 6 centrally governed cities and 28 provinces.
 */
const RAW_VIETNAM_PROVINCES: VietnamProvince[] = [
  // 6 Centrally Governed Cities (Thành phố trực thuộc Trung ương)
  { name: 'Thành phố Cần Thơ', shortName: 'Cần Thơ', type: 'city', typeLabel: 'TP trực thuộc TW' },
  { name: 'Thành phố Đà Nẵng', shortName: 'Đà Nẵng', type: 'city', typeLabel: 'TP trực thuộc TW' },
  { name: 'Thành phố Hà Nội', shortName: 'Hà Nội', type: 'city', typeLabel: 'TP trực thuộc TW' },
  { name: 'Thành phố Hải Phòng', shortName: 'Hải Phòng', type: 'city', typeLabel: 'TP trực thuộc TW' },
  { name: 'Thành phố Hồ Chí Minh', shortName: 'Hồ Chí Minh', type: 'city', typeLabel: 'TP trực thuộc TW' },
  { name: 'Thành phố Huế', shortName: 'Huế', type: 'city', typeLabel: 'TP trực thuộc TW' },

  // 28 Provinces (Tỉnh)
  { name: 'Tỉnh An Giang', shortName: 'An Giang', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Bắc Ninh', shortName: 'Bắc Ninh', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Cà Mau', shortName: 'Cà Mau', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Cao Bằng', shortName: 'Cao Bằng', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Đắk Lắk', shortName: 'Đắk Lắk', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Điện Biên', shortName: 'Điện Biên', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Đồng Nai', shortName: 'Đồng Nai', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Đồng Tháp', shortName: 'Đồng Tháp', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Gia Lai', shortName: 'Gia Lai', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Hà Tĩnh', shortName: 'Hà Tĩnh', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Hưng Yên', shortName: 'Hưng Yên', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Khánh Hòa', shortName: 'Khánh Hòa', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Lai Châu', shortName: 'Lai Châu', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Lạng Sơn', shortName: 'Lạng Sơn', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Lào Cai', shortName: 'Lào Cai', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Lâm Đồng', shortName: 'Lâm Đồng', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Nghệ An', shortName: 'Nghệ An', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Ninh Bình', shortName: 'Ninh Bình', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Phú Thọ', shortName: 'Phú Thọ', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Quảng Ngãi', shortName: 'Quảng Ngãi', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Quảng Ninh', shortName: 'Quảng Ninh', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Quảng Trị', shortName: 'Quảng Trị', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Sơn La', shortName: 'Sơn La', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Tây Ninh', shortName: 'Tây Ninh', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Thái Nguyên', shortName: 'Thái Nguyên', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Thanh Hóa', shortName: 'Thanh Hóa', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Tuyên Quang', shortName: 'Tuyên Quang', type: 'province', typeLabel: 'Tỉnh' },
  { name: 'Tỉnh Vĩnh Long', shortName: 'Vĩnh Long', type: 'province', typeLabel: 'Tỉnh' },
];

/**
 * Sorted alphabetically by Vietnamese locale using the primary place name.
 */
export const VIETNAM_PROVINCES: VietnamProvince[] = [...RAW_VIETNAM_PROVINCES].sort((a, b) =>
  a.shortName.localeCompare(b.shortName, 'vi')
);

const PROVINCE_NAME_SET = new Set(VIETNAM_PROVINCES.map((p) => p.name));

const LEGACY_ALIAS_MAP: Record<string, string> = {
  'tp ho chi minh': 'Thành phố Hồ Chí Minh',
  'tp hcm': 'Thành phố Hồ Chí Minh',
  'hcm': 'Thành phố Hồ Chí Minh',
  'sai gon': 'Thành phố Hồ Chí Minh',
  'ha noi': 'Thành phố Hà Nội',
  'tp ha noi': 'Thành phố Hà Nội',
  'da nang': 'Thành phố Đà Nẵng',
  'tp da nang': 'Thành phố Đà Nẵng',
  'can tho': 'Thành phố Cần Thơ',
  'tp can tho': 'Thành phố Cần Thơ',
  'hai phong': 'Thành phố Hải Phòng',
  'tp hai phong': 'Thành phố Hải Phòng',
  'thua thien hue': 'Thành phố Huế',
  'hue': 'Thành phố Huế',
  'binh duong': 'Thành phố Hồ Chí Minh',
  'ba ria vung tau': 'Thành phố Hồ Chí Minh',
  'hai duong': 'Thành phố Hải Phòng',
  'quang nam': 'Thành phố Đà Nẵng',
  'soc trang': 'Thành phố Cần Thơ',
  'hau giang': 'Thành phố Cần Thơ',
  'kien giang': 'Tỉnh An Giang',
  'bac giang': 'Tỉnh Bắc Ninh',
  'bac lieu': 'Tỉnh Cà Mau',
  'phu yen': 'Tỉnh Đắk Lắk',
  'binh phuoc': 'Tỉnh Đồng Nai',
  'tien giang': 'Tỉnh Đồng Tháp',
  'binh dinh': 'Tỉnh Gia Lai',
  'thai binh': 'Tỉnh Hưng Yên',
  'ninh thuan': 'Tỉnh Khánh Hòa',
  'yen bai': 'Tỉnh Lào Cai',
  'dak nong': 'Tỉnh Lâm Đồng',
  'binh thuan': 'Tỉnh Lâm Đồng',
  'ha nam': 'Tỉnh Ninh Bình',
  'nam dinh': 'Tỉnh Ninh Bình',
  'vinh phuc': 'Tỉnh Phú Thọ',
  'hoa binh': 'Tỉnh Phú Thọ',
  'kon tum': 'Tỉnh Quảng Ngãi',
  'quang binh': 'Tỉnh Quảng Trị',
  'long an': 'Tỉnh Tây Ninh',
  'bac kan': 'Tỉnh Thái Nguyên',
  'ha giang': 'Tỉnh Tuyên Quang',
  'ben tre': 'Tỉnh Vĩnh Long',
  'tra vinh': 'Tỉnh Vĩnh Long',
};

export function isValidProvince(value: string): boolean {
  return PROVINCE_NAME_SET.has(value.trim());
}

/**
 * Normalizes legacy or shorthand province/city names to their current official name.
 * Returns empty string for unknown/generic placeholders like "Tỉnh / thành khác".
 */
export function normalizeLegacyProvince(value: string | undefined | null): string {
  if (!value) return '';
  const trimmed = value.trim();
  if (PROVINCE_NAME_SET.has(trimmed)) return trimmed;

  const norm = normalizeVietnamese(trimmed);
  if (!norm || norm === 'tinh thanh khac' || norm === 'chon tinh thanh pho') return '';

  if (LEGACY_ALIAS_MAP[norm]) return LEGACY_ALIAS_MAP[norm];

  const match = VIETNAM_PROVINCES.find(
    (p) =>
      normalizeVietnamese(p.name) === norm ||
      normalizeVietnamese(p.shortName) === norm
  );
  return match ? match.name : '';
}

export function searchVietnamProvinces(query: string): VietnamProvince[] {
  const normQuery = normalizeVietnamese(query);
  if (!normQuery) return VIETNAM_PROVINCES;

  return VIETNAM_PROVINCES.filter((p) => {
    const fullNorm = normalizeVietnamese(p.name);
    const shortNorm = normalizeVietnamese(p.shortName);
    const typeNorm = normalizeVietnamese(p.typeLabel);
    return (
      fullNorm.includes(normQuery) ||
      shortNorm.includes(normQuery) ||
      typeNorm.includes(normQuery)
    );
  });
}
