import { useState, useContext, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Sparkles, Music, ImagePlus, UploadCloud, X, Lock } from 'lucide-react';
import SEO from '../components/SEO';

const MAX_SPHERE_IMAGES = 10;

export default function CreateHappyWomanDay() {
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
      morphText1: 'Chúc Mừng',
      morphText2: 'Ngày 8 Tháng 3',
      message: 'Chúc mừng ngày 8/3! Chúc bạn luôn xinh đẹp và hạnh phúc! ❤️',
      letterCaption: 'Mãi Yêu',
      enablePasscode: false,
      passcode: '0308',
      musicUrl: ''
    };
  });

  const [particleImage, setParticleImage] = useState(null);
  const [letterImage, setLetterImage] = useState(null);
  const [sphereImages, setSphereImages] = useState([]);
  const [musicFile, setMusicFile] = useState(null);

  const particleInputRef = useRef(null);
  const letterInputRef = useRef(null);
  const sphereInputRef = useRef(null);
  const musicInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSphereImagesChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      const remainingSlots = MAX_SPHERE_IMAGES - sphereImages.length;
      if (newFiles.length > remainingSlots) {
        alert(`Bạn chỉ có thể chọn thêm tối đa ${remainingSlots} ảnh cho khối cầu nữa.`);
      }
      const filesToAdd = newFiles.slice(0, remainingSlots);
      setSphereImages(prev => [...prev, ...filesToAdd]);
    }
  };

  const removeSphereImage = (indexToRemove) => {
    setSphereImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleMusicChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.size > 10 * 1024 * 1024) {
        alert('File nhạc quá lớn. Vui lòng chọn file nhỏ hơn 10MB.');
        return;
      }
      setMusicFile(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user) {
      sessionStorage.setItem('pendingOrderData', JSON.stringify(formData));
      openAuthModal('login');
      return;
    }
    
    setIsSubmitting(true);
    startProgress('Đang chuẩn bị dữ liệu...');
    try {
      const submitData = new FormData();
      submitData.append('templateId', 'happy-woman-day');
      submitData.append('price', '29000');
      submitData.append('receiverName', formData.receiverName);
      if (formData.senderName) submitData.append('senderName', formData.senderName);
      if (formData.message) submitData.append('message', formData.message);
      
      const extraData = {
        morphTexts: [formData.morphText1, formData.morphText2, formData.receiverName],
        letterText: formData.message,
        letterCaption: formData.letterCaption,
        enablePasscode: formData.enablePasscode,
        passcode: formData.passcode
      };
      submitData.append('extraData', JSON.stringify(extraData));

      if (particleImage) submitData.append('images', particleImage);
      if (letterImage) submitData.append('images', letterImage);
      sphereImages.forEach((img) => submitData.append('images', img));

      if (musicFile) {
        submitData.append('music', musicFile);
      } else if (formData.musicUrl) {
        submitData.append('musicUrl', formData.musicUrl);
      }

      updateProgress(40, 'Đang tải lên dữ liệu. Vui lòng không đóng trang...');

      const res = await api.post('/orders', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const data = res.data;

      if (data.success) {
        sessionStorage.removeItem('pendingOrderData');
        updateProgress(90, 'Thành công! Đang chuyển hướng...');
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
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '860px' }}>
      <SEO title="Tạo Quà 8/3 Hạnh Phúc - OnlyLoveGift" />
      
      <div className="card" style={{ padding: '40px' }}>
        <button 
          onClick={() => navigate('/templates')} 
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1rem', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Quay lại
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
          <div style={{ background: 'linear-gradient(135deg, #f472b6, #c084fc)', borderRadius: '14px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={32} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '4px', letterSpacing: '-0.5px' }}>Tạo Quà 8/3 Lãng Mạn</h1>
            <p className="text-light" style={{ fontSize: '1.05rem', margin: 0 }}>Món quà 3D tinh tế và độc đáo</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          <div className="input-group">
            <label>Tên Người Nhận <span style={{ color: '#ff4d4f' }}>*</span></label>
            <input
              type="text"
              name="receiverName"
              className="input-field"
              value={formData.receiverName}
              onChange={handleChange}
              placeholder="VD: Bé Vợ Yêu"
              maxLength={50}
              required
            />
          </div>
          
          <div className="input-group">
            <label>Tên Người Gửi (không bắt buộc)</label>
            <input
              type="text"
              name="senderName"
              className="input-field"
              value={formData.senderName}
              onChange={handleChange}
              placeholder="VD: Anh Yêu"
              maxLength={50}
            />
          </div>

          <div className="input-group">
            <label>Dòng chữ bay 1</label>
            <input
              type="text"
              name="morphText1"
              className="input-field"
              value={formData.morphText1}
              onChange={handleChange}
              placeholder="VD: Chúc Mừng"
              maxLength={15}
              required
            />
          </div>

          <div className="input-group">
            <label>Dòng chữ bay 2</label>
            <input
              type="text"
              name="morphText2"
              className="input-field"
              value={formData.morphText2}
              onChange={handleChange}
              placeholder="VD: Ngày 8/3"
              maxLength={15}
              required
            />
          </div>

          <div className="input-group">
            <label>Ảnh Hiệu Ứng Hạt Bay</label>
            <div style={{ background: 'var(--color-surface)', border: '1px dashed var(--color-border)', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              {particleImage ? (
                <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                  <img src={URL.createObjectURL(particleImage)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Hạt bay" />
                  <button type="button" onClick={() => setParticleImage(null)} style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,0,0,0.8)', color: 'white', border: 'none', borderRadius: '50%', padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div onClick={() => particleInputRef.current?.click()} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-text-light)' }}>
                  <UploadCloud size={32} color="var(--color-primary)" />
                  <span>Tải lên 1 ảnh ngang hoặc vuông</span>
                </div>
              )}
              <input type="file" accept="image/*" style={{ display: 'none' }} ref={particleInputRef} onChange={(e) => { if(e.target.files[0]) setParticleImage(e.target.files[0]); }} />
            </div>
          </div>

          <div className="input-group">
            <label>Ảnh Trong Lá Thư</label>
            <div style={{ background: 'var(--color-surface)', border: '1px dashed var(--color-border)', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              {letterImage ? (
                <div style={{ position: 'relative', width: '200px', height: '250px', margin: '0 auto', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--color-border)' }}>
                  <img src={URL.createObjectURL(letterImage)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Lá thư" />
                  <button type="button" onClick={() => setLetterImage(null)} style={{ position: 'absolute', top: '8px', right: '8px', background: 'rgba(255,0,0,0.8)', color: 'white', border: 'none', borderRadius: '50%', padding: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <div onClick={() => letterInputRef.current?.click()} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--color-text-light)' }}>
                  <UploadCloud size={32} color="var(--color-primary)" />
                  <span>Tải lên 1 ảnh dọc</span>
                </div>
              )}
              <input type="file" accept="image/*" style={{ display: 'none' }} ref={letterInputRef} onChange={(e) => { if(e.target.files[0]) setLetterImage(e.target.files[0]); }} />
            </div>
          </div>

          <div className="input-group">
            <label style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span>Ảnh Trên Quả Cầu 3D ({sphereImages.length}/{MAX_SPHERE_IMAGES})</span>
            </label>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))', gap: '10px', marginBottom: '14px', padding: '15px', borderRadius: '12px', background: 'var(--color-surface)', border: '1px dashed var(--color-border)' }}>
              {sphereImages.map((img, idx) => (
                <div key={idx} style={{ position: 'relative', aspectRatio: '1', borderRadius: '10px', overflow: 'hidden', border: '2px solid var(--color-primary)' }}>
                  <img src={URL.createObjectURL(img)} alt={'sphere-' + idx} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: '2px', left: '4px', background: 'rgba(0,0,0,0.55)', color: '#fff', fontSize: '10px', fontWeight: 'bold', borderRadius: '4px', padding: '1px 4px' }}>{idx + 1}</div>
                  <button type="button" onClick={() => removeSphereImage(idx)}
                    style={{ position: 'absolute', top: '3px', right: '3px', background: 'rgba(0,0,0,0.65)', color: 'white', border: 'none', borderRadius: '50%', width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                    <X size={12} />
                  </button>
                </div>
              ))}
              {sphereImages.length < MAX_SPHERE_IMAGES && (
                <div onClick={() => sphereInputRef.current?.click()}
                  style={{ aspectRatio: '1', borderRadius: '10px', border: '2px dashed var(--color-border)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--color-text-light)', gap: '4px', transition: 'all 0.2s' }}>
                  <ImagePlus size={22} />
                  <span style={{ fontSize: '10px', fontWeight: 600 }}>Thêm ảnh</span>
                </div>
              )}
            </div>
            <input type="file" accept="image/*" multiple ref={sphereInputRef} style={{ display: 'none' }} onChange={handleSphereImagesChange} />
          </div>

          <div className="input-group">
            <label>Lời chúc trong thư</label>
            <textarea
              name="message"
              className="input-field"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Viết lời chúc yêu thương..."
            ></textarea>
          </div>

          <div className="input-group">
            <label>Chú thích ảnh lá thư</label>
            <input
              type="text"
              name="letterCaption"
              className="input-field"
              value={formData.letterCaption}
              onChange={handleChange}
              placeholder="VD: Mãi yêu"
              maxLength={20}
            />
          </div>

          <div className="input-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Music size={18} /> Nhạc Nền (Tùy chọn)
            </label>
            <div style={{ background: 'var(--bg-glass)', border: '1px dashed var(--color-border)', borderRadius: '12px', padding: '20px', textAlign: 'center' }}>
              {musicFile ? (
                <div>
                  <p style={{ fontWeight: '500', color: 'var(--color-primary)', marginBottom: '10px' }}>{musicFile.name}</p>
                  <button type="button" onClick={() => setMusicFile(null)} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    Xóa bài hát
                  </button>
                </div>
              ) : (
                <div>
                  <input
                    type="file"
                    accept="audio/*"
                    ref={musicInputRef}
                    onChange={handleMusicChange}
                    style={{ display: 'none' }}
                  />
                  <button type="button" onClick={() => musicInputRef.current?.click()} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    Tải nhạc lên (MP3)
                  </button>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginTop: '10px' }}>
                    Nếu không tải lên, hệ thống sẽ sử dụng nhạc mặc định của mẫu.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '30px', padding: '20px', borderRadius: '12px', background: 'rgba(255, 105, 180, 0.05)', border: '1px solid rgba(255, 105, 180, 0.2)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontWeight: '500', color: 'var(--color-primary-dark)' }}>
              <input type="checkbox" name="enablePasscode" checked={formData.enablePasscode} onChange={handleChange} style={{ width: '18px', height: '18px', accentColor: 'var(--color-primary)' }} />
              <Lock size={18} /> Cài đặt mật mã bảo vệ 4 số
            </label>
            {formData.enablePasscode && (
              <div style={{ marginTop: '15px' }}>
                <input type="text" name="passcode" value={formData.passcode} onChange={handleChange} className="input-field" placeholder="VD: 0308" maxLength={4} pattern="\d{4}" style={{ fontSize: '1.2rem', letterSpacing: '8px', textAlign: 'center', width: '100%' }} />
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-light)', marginTop: '8px', textAlign: 'center' }}>Người nhận cần nhập đúng mã này để mở hộp quà.</p>
              </div>
            )}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: '10px' }}>
            {isSubmitting ? 'Đang xử lý...' : 'Thanh Toán & Tạo Quà (29.000đ)'}
          </button>
        </form>
      </div>
    </div>
  );
}
