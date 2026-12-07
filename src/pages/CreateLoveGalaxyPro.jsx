import { useState, useContext, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, Music, ImagePlus, UploadCloud, X, CheckCircle2 } from 'lucide-react';
import SecurePreview from '../components/SecurePreview';
import SEO from '../components/SEO';

const MAX_IMAGES = 20;

export default function CreateLoveGalaxyPro() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, api, openAuthModal, startProgress, updateProgress, finishProgress, closeProgress } = useContext(AuthContext);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(() => {
    const saved = sessionStorage.getItem('pendingOrderData');
    if (saved) return JSON.parse(saved);
    return {
      senderName: searchParams.get('senderName') || '',
      receiverName: searchParams.get('receiverName') || '',
      message: searchParams.get('message') || '',
      musicUrl: searchParams.get('musicUrl') || ''
    };
  });

  const [images, setImages] = useState([]);
  const [musicFile, setMusicFile] = useState(null);
  const imageInputRef = useRef(null);
  const musicInputRef = useRef(null);

  const processFiles = (files) => {
    const allowed = MAX_IMAGES - images.length;
    if (files.length === 0) return;
    if (allowed <= 0) { alert(`Bạn đã tải đủ ${MAX_IMAGES} ảnh rồi.`); return; }
    const toAdd = files.slice(0, allowed);
    if (files.length > allowed) alert(`Chỉ thêm được ${allowed} ảnh nữa. Các ảnh thừa đã bị bỏ qua.`);
    setImages(prev => [...prev, ...toAdd]);
    if (imageInputRef.current) imageInputRef.current.value = '';
  };

  const handleImagesChange = (e) => {
    processFiles(Array.from(e.target.files || []));
  };

  const removeImage = (idx) => setImages(prev => prev.filter((_, i) => i !== idx));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMusicChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('audio/')) { alert('Vui lòng chọn file nhạc định dạng âm thanh.'); return; }
    if (file.size > 10 * 1024 * 1024) { alert('File nhạc tối đa 10MB.'); return; }
    setMusicFile(file);
  };

  const removeMusicFile = () => {
    setMusicFile(null);
    setFormData(f => ({ ...f, musicUrl: '' }));
    if (musicInputRef.current) musicInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      sessionStorage.setItem('pendingOrderData', JSON.stringify(formData));
      sessionStorage.setItem('pendingOrderTemplate', 'love-galaxy-pro');
      alert('Bạn cần đăng nhập để tiếp tục. Thông tin đã được lưu tạm!');
      openAuthModal('login');
      return;
    }
    if (!formData.receiverName.trim()) { alert('Vui lòng nhập tên người nhận quà.'); return; }

    startProgress('Đang tạo vũ trụ tình yêu...');
    try {
      sessionStorage.removeItem('pendingOrderData');
      sessionStorage.removeItem('pendingOrderTemplate');
      const submitData = new FormData();
      submitData.append('templateId', 'love-galaxy-pro');
      submitData.append('senderName', formData.senderName);
      submitData.append('receiverName', formData.receiverName);
      submitData.append('message', formData.message);
      submitData.append('musicUrl', formData.musicUrl);
      
      images.forEach(img => submitData.append('images', img));
      if (musicFile) submitData.append('musicFile', musicFile);

      const response = await api.post('/orders', submitData, { 
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          updateProgress(percentCompleted, percentCompleted === 100 ? 'Đang xử lý dữ liệu...' : `Đang tải lên... ${percentCompleted}%`);
        }
      });
      const data = response.data;
      if (data.success) {
        finishProgress('Tuyệt vời! Đang chuyển hướng sang thanh toán...');
        setTimeout(() => {
          closeProgress();
          navigate('/checkout?orderCode=' + data.order.orderCode);
        }, 1000);
      } else {
        closeProgress();
        alert('Có lỗi xảy ra khi tạo đơn hàng.');
      }
    } catch (error) {
      console.error(error);
      closeProgress();
      if (error.response?.status === 401) {
        alert('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.');
        openAuthModal('login');
      } else {
        alert('Không thể kết nối đến máy chủ.');
      }
    }
  };

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '860px' }}>
      <SEO
        title="Tạo Vũ Trụ Tình Yêu Pro - Quà Tặng Lãng Mạn"
        description="Tạo hiệu ứng vũ trụ tình yêu độc đáo, món quà online lãng mạn dành tặng người ấy với tên và lời nhắn của riêng bạn."
        keywords="quà tặng tình yêu, vũ trụ tình yêu, hiệu ứng vũ trụ, web tỏ tình, món quà online, only gift, onlylovegift"
        url="https://www.onlygift.online/tao-vu-tru-tinh-yeu"
      />
      <div className="card" style={{ padding: '40px' }}>
        <button 
          onClick={() => navigate('/templates')} 
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1rem', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Quay lại
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
          <div style={{ background: 'linear-gradient(135deg, #a855f7, #6366f1)', borderRadius: '14px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={32} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '4px', letterSpacing: '-0.5px' }}>Tạo Vũ Trụ Tình Yêu</h1>
            <p className="text-light" style={{ fontSize: '1.05rem', margin: 0 }}>Cá nhân hoá món quà không gian lãng mạn</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          <div className="input-group" style={{ marginBottom: '20px' }}>
            <label>Tên Người Nhận <span style={{ color: '#ff4d4f' }}>*</span></label>
            <input
              type="text"
              name="receiverName"
              className="input-field"
              value={formData.receiverName}
              onChange={handleChange}
              placeholder="VD: Bé Vợ Yêu"
              required
            />
          </div>
          
          <div className="input-group" style={{ marginBottom: '20px' }}>
            <label>Tên Người Gửi (không bắt buộc)</label>
            <input
              type="text"
              name="senderName"
              className="input-field"
              value={formData.senderName}
              onChange={handleChange}
              placeholder="VD: Chồng của em"
            />
          </div>

          <div className="input-group" style={{ marginBottom: '20px' }}>
            <label>Lời nhắn (Mỗi dòng sẽ xuất hiện lần lượt)</label>
            <textarea
              name="message"
              className="input-field"
              value={formData.message}
              onChange={handleChange}
              rows="6"
              placeholder={`Anh rất hạnh phúc\nVì có em trong đời\nYêu em nhiều lắm`}
            ></textarea>
          </div>

          <div className="input-group" style={{ marginBottom: '30px' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Ảnh Kỷ Niệm (Gallery) ({images.length}/{MAX_IMAGES})</span>
              {images.length === MAX_IMAGES && (
                <span style={{ color: '#22c55e', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={14} /> Đủ ảnh!
                </span>
              )}
            </label>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))', gap: '10px', marginBottom: '14px', padding: '15px', borderRadius: '12px', border: '2px dashed transparent', transition: 'all 0.2s', background: 'rgba(255,255,255,0.05)' }}>
              {images.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', aspectRatio: '1', borderRadius: '10px', overflow: 'hidden', border: '2px solid var(--color-primary)' }}>
                  <img src={URL.createObjectURL(img)} alt={'anh-' + (idx + 1)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: '2px', left: '4px', background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: '10px', fontWeight: 'bold', borderRadius: '4px', padding: '1px 4px' }}>{idx + 1}</div>
                  <button type="button" onClick={() => removeImage(idx)}
                    style={{ position: 'absolute', top: '3px', right: '3px', background: 'rgba(0,0,0,0.65)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                    <X size={12} />
                  </button>
                </div>
              ))}
              {images.length < MAX_IMAGES && (
                <div onClick={() => user ? imageInputRef.current?.click() : alert('Vui lòng đăng nhập để tải ảnh lên')}
                  style={{ aspectRatio: '1', borderRadius: '10px', border: '2px dashed var(--color-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: user ? 'pointer' : 'not-allowed', backgroundColor: 'var(--color-surface)', color: 'var(--color-text-light)', gap: '4px', transition: 'all 0.2s' }}>
                  <ImagePlus size={22} />
                  <span style={{ fontSize: '10px', fontWeight: 600 }}>Thêm ảnh</span>
                </div>
              )}
            </div>

            <input type="file" accept="image/*" multiple ref={imageInputRef} style={{ display: 'none' }} onChange={handleImagesChange} />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" onClick={() => user ? imageInputRef.current?.click() : alert('Vui lòng đăng nhập')}
                className="btn btn-outline" style={{ fontSize: '0.9rem', padding: '8px 18px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <UploadCloud size={16} /> Chọn nhiều ảnh
              </button>
              {images.length > 0 && (
                <button type="button" onClick={() => setImages([])}
                  style={{ fontSize: '0.85rem', padding: '8px 14px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: 'var(--radius)', cursor: 'pointer' }}>
                  Xoá tất cả ảnh
                </button>
              )}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--color-text-light)', marginTop: '8px', fontStyle: 'italic' }}>
              * Tối đa {MAX_IMAGES} ảnh. Nếu không tải ảnh, hệ thống dùng ảnh mẫu mặc định.
            </p>
          </div>

          <div className="input-group" style={{ marginBottom: '30px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Music size={18} /> Nhạc Nền (Tùy chọn)
            </label>
            <div style={{ background: 'var(--bg-glass)', border: '1px dashed var(--color-border)', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              {musicFile ? (
                <div>
                  <p style={{ fontWeight: '500', color: 'var(--color-primary)', marginBottom: '10px' }}>{musicFile.name}</p>
                  <button type="button" onClick={removeMusicFile} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    Xóa bài hát
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={handleMusicChange}
                    ref={musicInputRef}
                    style={{ display: 'none' }}
                    id="music-upload-lg"
                  />
                  <label htmlFor="music-upload-lg" className="btn btn-outline" style={{ cursor: 'pointer', display: 'inline-block' }}>
                    🎵 Chọn file nhạc MP3
                  </label>
                  <p className="text-light" style={{ fontSize: '0.85rem', marginTop: '10px' }}>
                    Hoặc dán Link YouTube/TikTok (nếu có hỗ trợ):
                  </p>
                  <input
                    type="url"
                    name="musicUrl"
                    className="input-field"
                    value={formData.musicUrl}
                    onChange={handleChange}
                    placeholder="https://..."
                    style={{ marginTop: '10px', textAlign: 'center' }}
                  />
                </div>
              )}
            </div>
          </div>

          <div style={{ padding: '20px', background: 'rgba(52,211,153,0.05)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: '12px', marginBottom: '30px' }}>
            <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-text)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '1.2rem' }}>💡</span> Điền xong thông tin, bạn hãy tạo ngay để xem thành quả nhé!
            </p>
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-cute-candy" style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}>
            {isSubmitting ? 'Đang Xử Lý...' : 'Tạo Vũ Trụ Tình Yêu Ngay 🚀'}
          </button>
        </form>
      </div>

      {user && formData.receiverName && (
        <SecurePreview 
          templateId="love-galaxy-pro"
          previewData={{
            senderName: formData.senderName,
            receiverName: formData.receiverName,
            message: formData.message,
            musicUrl: formData.musicUrl
          }}
        />
      )}
    </div>
  );
}
