import React, { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { Link, useRouter } from '../lib/router';

export const AdminLoginPage: React.FC = () => {
  const { adminSignIn } = useStore();
  const { navigate } = useRouter();
  const [email, setEmail] = useState('nhom-du-an@sd-demo.local');
  const [displayNameError, setDisplayNameError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setDisplayNameError('Vui lòng nhập email hợp lệ để mở phiên quản trị mô phỏng.');
      return;
    }
    adminSignIn(email.trim());
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#F5EBDD] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#E5DACB] rounded-2xl p-7 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center gap-3">
          <BrandLogo variant="dark" />
          <h1
            className="text-[22px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Đăng nhập Quản trị (Mô phỏng)
          </h1>
        </div>

        <div className="bg-[#FAF5EE] border border-[#E2CCA9] rounded-xl p-3.5 flex items-start gap-2.5 text-[12px] text-[#5A4227]">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#A67B4F]" />
          <p className="leading-relaxed">
            Môi trường quản trị mô phỏng trên trình duyệt (Stage A). Chưa sử dụng xác thực máy chủ
            Supabase Auth nên không yêu cầu mật khẩu thật và không được coi là bảo mật cấp sản
            xuất.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
              Email thành viên nhóm (Minh họa)
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
            />
          </div>
          {displayNameError && (
            <p className="text-[12px] text-[#8F4A4A]">{displayNameError}</p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B] transition-colors"
          >
            Vào bảng điều khiển Admin Demo
          </button>
        </form>

        <div className="text-center text-[13px]">
          <Link to="/" className="text-[#496B4A] hover:underline">
            ← Quay lại cửa hàng
          </Link>
        </div>
      </div>
    </div>
  );
};
