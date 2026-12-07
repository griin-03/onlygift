import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlayCircle, Eye, Share2, Download, Copy, Check, Users, X } from 'lucide-react';
import SecurePreview from '../components/SecurePreview';
import { getCreateRoute } from '../utils/templateRoutes';
import SEO from '../components/SEO';
import InstructionModal from '../components/InstructionModal';

export const dummyTemplates = [
  {
    id: 'happy-woman-day',
    name: 'Ngày 8/3 Lãng Mạn',
    description: 'Hiệu ứng hạt morph tuyệt đẹp, kèm quả cầu ảnh 3D và lá thư bất ngờ. Quà tặng 8/3 hoàn hảo.',
    price: '39,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-25%',
    discountLabel: '8/3',
    image: '/images/happy-woman-day.png',
    videoUrl: null,
    baseCount: 1,
  },
  {
    id: 'valentinepro-copy',
    name: 'Sách Tình Yêu Pro',
    description: 'Cuốn sách tình yêu 3D với hiệu ứng lật trang độc đáo, cho phép bạn kể lại câu chuyện tình yêu qua từng bức ảnh và dòng thư.',
    price: '99,000đ',
    discountPrice: '39,000đ',
    discountPercent: '-60%',
    discountLabel: 'Mới!',
    image: '/images/valentinepro-copy.png',
    videoUrl: null,
    baseCount: 7,
  },
  {
    id: 'love-galaxy-pro',
    name: 'Vũ Trụ Tình Yêu',
    description: 'Hiệu ứng vũ trụ lung linh huyền ảo với lời nhắn gửi yêu thương bay trong không gian. Hỗ trợ tùy chỉnh chữ và nhạc nền.',
    price: '79,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-63%',
    discountLabel: 'Mới!',
    image: '/images/love-galaxy-pro.png',
    videoUrl: null,
    baseCount: 5,
  },
  {
    id: 'heart-code',
    name: 'Trái Tim Hiệu Ứng',
    description: 'Hiệu ứng trái tim rơi tuyệt đẹp. Món quà lãng mạn dành cho người ấy.',
    price: '49,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-40%',
    discountLabel: 'Mới!',
    image: '/images/heart-code.jpg',
    videoUrl: null,
    baseCount: 12,
  },
  {
    id: 'love-box-01',
    name: 'Hộp Quà Sinh Nhật 3D',
    description: 'Hộp quà sinh nhật độc đáo với hiệu ứng mở hộp bất ngờ, thiệp chúc mừng và bóng bay. Tùy chỉnh tên, ảnh và lời chúc dễ dàng.',
    price: '49,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-40%',
    discountLabel: 'Đồng giá 10 ngày!',
    image: '/images/thumb_1.jpg',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    baseCount: 34,
    lastUpdated: '12/12/2025 14:30'
  },
  {
    id: 'x-mas-tree',
    name: 'Cây Thông Noel 3D',
    description: 'Mẫu cây thông Noel 3D tuyệt đẹp với lời chúc bay lượn và nhạc nền giáng sinh sôi động. Món quà độc đáo mùa lễ hội.',
    price: '59,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-50%',
    discountLabel: 'Đồng giá 10 ngày!',
    image: '/images/x-mas-tree.jpg',
    videoUrl: null,
    baseCount: 15,
  },
  {
    id: 'gift-surprise-v2',
    name: 'Bông Hoa 8/3 Bất Ngờ',
    description: 'Món quà 8/3 với hiệu ứng bông hoa nở, màn hình khóa bằng mật khẩu đặc biệt và thư tình lãng mạn. Tùy chỉnh ảnh, nhạc và lời chúc.',
    price: '79,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-63%',
    discountLabel: 'Đồng giá 10 ngày!',
    image: '/images/gift-surprise-v2.png',
    videoUrl: null,
    baseCount: 8,
  },
  {
    id: 'love-gift-3d',
    name: 'Trái Tim 3D Tình Yêu',
    description: 'Trái tim 3D lãng mạn bay bổng, hiển thị ảnh kỉ niệm và lời chúc. Tùy chỉnh ảnh, nhạc và thông điệp dài.',
    price: '69,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-57%',
    discountLabel: 'Đồng giá 10 ngày!',
    image: '/images/love-gift-3d.png',
    videoUrl: null,
    baseCount: 5,
    lastUpdated: '03/08/2026 12:00'
  },
  {
    id: 'lucky-chance',
    name: 'Cỏ 4 Lá May Mắn',
    description: 'Trang trí cỏ 4 lá may mắn với lời chúc động viên bay lượn và nhạc nền nhẹ nhàng.',
    price: '49,000đ',
    discountPrice: '29,000đ',
    discountPercent: '-40%',
    discountLabel: 'Đồng giá 10 ngày!',
    image: '/images/thumb_2.jpg',
    videoUrl: null,
    baseCount: 7,
  },
  {
    id: 'merry-christmas',
    name: 'Thư Giáng Sinh',
    description: 'Bức thư gửi gắm yêu thương đêm Giáng Sinh với lời chúc ý nghĩa, kèm nhạc lãng mạn và hiệu ứng tuyết rơi tuyệt đẹp.',
    price: 'Miễn phí',
    discountPrice: null,
    discountPercent: null,
    discountLabel: 'Tặng bạn!',
    image: '/images/merry-christmas.jpg',
    videoUrl: null,
    baseCount: 15,
  },
  {
    id: 'christmas',
    name: 'Thiệp Giáng Sinh Động',
    description: 'Thiệp Giáng Sinh 3D có cây thông, hiệu ứng lung linh. Lời chúc hiện ra như phép màu.',
    price: 'Miễn phí',
    discountPrice: null,
    discountPercent: null,
    discountLabel: 'Tặng bạn!',
    image: '/images/thumb_3.jpg',
    videoUrl: null,
    baseCount: 10,
  }
];


export default function Templates() {
  const navigate = useNavigate();
  const [instructionModal, setInstructionModal] = useState({ isOpen: false, templateName: '' });
  const [activePreview, setActivePreview] = useState(null);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
        const res = await fetch(`${apiUrl}/api/templates/stats`);
        const data = await res.json();
        if (data.success) {
          setStats(data.stats);
        }
      } catch (e) {
        console.error('Failed to fetch template stats', e);
      }
    };
    fetchStats();
  }, []);

  const getTemplateStats = (template) => {
    const realCount = stats[template.id] || 0;
    return (template.baseCount || 0) + realCount;
  };

  const handlePreview = (templateId) => {
    setActivePreview(templateId);
  };

  // Dùng getCreateRoute từ utils/templateRoutes.js — KHÔNG viết if/else thủ công ở đây
  const handleSelect = (templateId) => navigate(getCreateRoute(templateId));

  return (
    <div className="container" style={{ padding: '60px 24px', position: 'relative' }}>
      <SEO
        title="Mẫu Website Tỏ Tình & Code Trái Tim TikTok | Quà Tặng 3D"
        description="Kho mẫu website tỏ tình độc đáo: mã code trái tim tỏ tình IT trend TikTok, hộp quà sinh nhật 3D bất ngờ, vòng quay may mắn, thiệp Giáng Sinh lung linh. Tạo quà tặng bạn gái chỉ 5 phút!"
        keywords="mã code trái tim, code trái tim tiktok, web tỏ tình, tạo website quà tặng, quà tặng sinh nhật, quà tặng bạn gái, quà valentine, thiệp online, only gift, onlylovegift, love gift IT, trend tiktok"
        image="https://www.onlygift.online/og-banner.jpg"
        url="https://www.onlygift.online/templates"
      />
      <h1 className="text-center" style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Kho Mẫu Quà Tặng Tỏ Tình 3D</h1>
      <p className="text-center text-light" style={{ marginBottom: '50px' }}>Chọn một mẫu để bắt đầu tạo món quà bất ngờ cho người ấy.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
        {dummyTemplates.map(template => (
          <div key={template.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={template.image} 
                alt={template.name} 
                style={{ width: '100%', height: '200px', objectFit: 'cover' }} 
              />
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setInstructionModal({ isOpen: true, templateName: template.name });
                }}
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  right: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  color: 'var(--color-primary)',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.9rem',
                  fontWeight: '700',
                  boxShadow: 'var(--shadow-sm)',
                  cursor: 'pointer',
                  zIndex: 999
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>📚</span>
                Hướng dẫn
              </button>
            </div>
            
            <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>{template.name}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '5px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {template.discountPrice && (
                      <span style={{ textDecoration: 'line-through', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                        {template.price}
                      </span>
                    )}
                    <span style={{ fontWeight: 'bold', color: 'var(--color-primary)', background: 'var(--color-border)', padding: '4px 12px', borderRadius: 'var(--radius-full)' }}>
                      {template.discountPrice || template.price}
                    </span>
                  </div>
                  {template.discountPercent && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <span style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 'bold', background: '#ff4d4f', padding: '2px 6px', borderRadius: '4px' }}>
                        {template.discountPercent}
                      </span>
                      <span style={{ fontSize: '0.8rem', color: '#ff4d4f', fontWeight: 'bold' }}>
                        {template.discountLabel}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <p className="text-light" style={{ marginBottom: '15px', flex: 1 }}>{template.description}</p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#6b7280', marginBottom: '20px', padding: '10px', background: '#f9fafb', borderRadius: '8px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>🔄 {template.lastUpdated}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold', color: '#f59e0b' }}>🔥 {getTemplateStats(template)} lượt tạo</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button 
                  onClick={() => handlePreview(template.id)}
                  className="btn btn-outline" 
                  style={{ flex: 1, padding: '10px 0', fontSize: '0.95rem' }}
                >
                  <div>Xem Demo</div>
                  {template.id === 'gift-surprise-v2' && <div style={{fontSize: '0.75rem', marginTop: '2px', opacity: 0.8}}>(mã khoá 0803)</div>}
                </button>
                <button 
                  onClick={() => handleSelect(template.id)}
                  className="btn btn-primary" 
                  style={{ flex: 1, padding: '10px 0', fontSize: '0.95rem' }}
                >
                  Tạo Quà
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Instruction Modal */}
      <InstructionModal
        isOpen={instructionModal.isOpen}
        onClose={() => setInstructionModal({ isOpen: false, templateName: '' })}
        templateName={instructionModal.templateName}
      />

      {/* Preview Modal */}
      {activePreview && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setActivePreview(null)}
        >
          <div 
            style={{ width: '100%', maxWidth: '1000px', position: 'relative' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setActivePreview(null)}
              style={{
                position: 'absolute',
                top: '-40px',
                right: '0',
                background: 'transparent',
                border: 'none',
                color: 'white',
                cursor: 'pointer'
              }}
            >
              <X size={32} />
            </button>
            <div style={{ maxHeight: '90vh', overflowY: 'auto', borderRadius: '16px' }}>
              <SecurePreview templateId={activePreview} autoLoad={true} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
