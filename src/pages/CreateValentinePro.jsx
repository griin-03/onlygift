import { useState, useContext, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { BookOpen, Music, ImagePlus, Plus, X, Trash2 } from 'lucide-react';
import SecurePreview from '../components/SecurePreview';
import SEO from '../components/SEO';

const MAX_PAGES = 10;

export default function CreateValentinePro() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, api, openAuthModal, startProgress, updateProgress, finishProgress, closeProgress } = useContext(AuthContext);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(() => {
    const saved = sessionStorage.getItem('pendingOrderData');
    if (saved) return JSON.parse(saved);
    return {
      recipientName: searchParams.get('recipientName') || '',
      topic: searchParams.get('topic') || 'Happy Valentine',
      message: searchParams.get('message') || '',
      musicUrl: searchParams.get('musicUrl') || ''
    };
  });

  const [pages, setPages] = useState([{ id: Date.now(), text: '', imageFile: null }]);
  const [musicFile, setMusicFile] = useState(null);
  const musicInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePageTextChange = (id, text) => {
    setPages(pages.map(p => p.id === id ? { ...p, text } : p));
  };

  const handlePageImageChange = (id, e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPages(pages.map(p => p.id === id ? { ...p, imageFile: file } : p));
    }
  };

  const addPage = () => {
    if (pages.length >= MAX_PAGES) {
      alert(`Tối đa ${MAX_PAGES} trang sách.`);
      return;
    }
    setPages([...pages, { id: Date.now(), text: '', imageFile: null }]);
  };

  const removePage = (id) => {
    if (pages.length <= 1) {
      alert('Sách phải có ít nhất 1 trang.');
      return;
    }
    setPages(pages.filter(p => p.id !== id));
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
      sessionStorage.setItem('pendingOrderTemplate', 'valentinepro-copy');
      alert('Bạn cần đăng nhập để tiếp tục. Thông tin đã được lưu tạm!');
      openAuthModal('login');
      return;
    }
    if (!formData.recipientName.trim()) { alert('Vui lòng nhập tên người nhận.'); return; }
    
    // Kiểm tra xem tất cả các trang đã có ảnh chưa
    const missingImages = pages.filter(p => !p.imageFile);
    if (missingImages.length > 0) {
      if (!window.confirm('Có một số trang chưa được thêm ảnh. Bạn có chắc chắn muốn tạo sách mà thiếu ảnh không?')) {
        return;
      }
    }

    startProgress('Đang tạo sách tình yêu...');
    try {
      sessionStorage.removeItem('pendingOrderData');
      sessionStorage.removeItem('pendingOrderTemplate');
      
      const submitData = new FormData();
      submitData.append('templateId', 'valentinepro-copy');
      submitData.append('receiverName', formData.recipientName);
      submitData.append('musicUrl', formData.musicUrl);
      
      const extraData = {
        intro: {
          recipientName: formData.recipientName,
          topic: formData.topic
        },
        book: {
          pages: pages.map((p, i) => ({
            pageNumber: i + 1,
            text: p.text
          }))
        },
        final: {
          enabled: true,
          wishes: formData.message.split('\n').filter(Boolean)
        }
      };
      
      submitData.append('message', JSON.stringify(extraData));
      
      pages.forEach(p => {
        if (p.imageFile) {
          submitData.append('images', p.imageFile);
        }
      });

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
        title="Tạo Sách Tình Yêu 3D - Quà Tặng Lãng Mạn"
        description="Tạo sách tình yêu 3D với hiệu ứng lật trang độc đáo, cho phép bạn kể lại câu chuyện tình yêu qua từng bức ảnh và dòng thư."
        keywords="sách tình yêu, quà tặng tình yêu, web tỏ tình, only gift, valentine"
        url="https://www.onlygift.online/tao-sach-tinh-yeu"
      />
      <div className="card" style={{ padding: '40px' }}>
        <button 
          onClick={() => navigate('/templates')} 
          style={{ background: 'none', border: 'none', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1rem', cursor: 'pointer', marginBottom: '20px', padding: 0 }}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Quay lại
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '8px' }}>
          <div style={{ background: 'linear-gradient(135deg, #f43f5e, #fb7185)', borderRadius: '14px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <BookOpen size={32} color="#fff" />
          </div>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '4px', letterSpacing: '-0.5px' }}>Sách Tình Yêu Pro</h1>
            <p className="text-light" style={{ fontSize: '1.05rem', margin: 0 }}>Kể câu chuyện của bạn qua từng trang sách lật 3D</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: '30px' }}>
          <div className="grid-2col-inputs" style={{ marginBottom: '20px' }}>
            <div className="input-group" style={{ margin: 0 }}>
              <label>Tên Người Nhận <span style={{ color: '#ff4d4f' }}>*</span></label>
              <input
                type="text"
                name="recipientName"
                className="input-field"
                value={formData.recipientName}
                onChange={handleChange}
                placeholder="VD: Vợ Yêu"
                required
              />
            </div>
            
            <div className="input-group" style={{ margin: 0 }}>
              <label>Chủ đề (Dòng chữ mở đầu)</label>
              <input
                type="text"
                name="topic"
                className="input-field"
                value={formData.topic}
                onChange={handleChange}
                placeholder="VD: Happy Valentine"
              />
            </div>
          </div>

          <div style={{ marginTop: '30px', marginBottom: '30px' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              Nội Dung Sách ({pages.length}/{MAX_PAGES})
              <button 
                type="button" 
                onClick={addPage}
                className="btn btn-outline" 
                style={{ padding: '6px 12px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '4px' }}
              >
                <Plus size={16} /> Thêm Trang
              </button>
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {pages.map((page, index) => (
                <div key={page.id} style={{ border: '1px solid var(--color-border)', borderRadius: '12px', padding: '20px', position: 'relative', background: 'var(--bg-glass)' }}>
                  <div style={{ position: 'absolute', top: '-10px', left: '20px', background: 'var(--color-primary)', color: 'white', padding: '2px 10px', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    Trang {index + 1}
                  </div>
                  {pages.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removePage(page.id)}
                      style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                  
                  <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
                    <div style={{ width: '120px', flexShrink: 0 }}>
                      <input 
                        type="file" 
                        accept="image/*" 
                        id={`page-img-${page.id}`}
                        style={{ display: 'none' }}
                        onChange={(e) => handlePageImageChange(page.id, e)}
                      />
                      <label 
                        htmlFor={`page-img-${page.id}`}
                        style={{ display: 'block', width: '100%', aspectRatio: '3/4', border: '2px dashed var(--color-border)', borderRadius: '8px', cursor: 'pointer', overflow: 'hidden', position: 'relative' }}
                      >
                        {page.imageFile ? (
                          <img src={URL.createObjectURL(page.imageFile)} alt={`Page ${index+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--color-text-light)', gap: '5px' }}>
                            <ImagePlus size={24} />
                            <span style={{ fontSize: '0.8rem', textAlign: 'center', padding: '0 5px' }}>Up ảnh</span>
                          </div>
                        )}
                      </label>
                    </div>
                    <div style={{ flex: 1 }}>
                      <textarea
                        className="input-field"
                        value={page.text}
                        onChange={(e) => handlePageTextChange(page.id, e.target.value)}
                        placeholder={`Nhập nội dung kỷ niệm cho trang ${index + 1}...`}
                        rows="5"
                        style={{ height: '100%' }}
                        required
                      ></textarea>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="input-group" style={{ marginBottom: '20px' }}>
            <label>Lời chúc cuối sách (Mỗi dòng sẽ bay ra riêng biệt)</label>
            <textarea
              name="message"
              className="input-field"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder={`Mãi bên nhau nhé 💕\nAnh yêu em nhiều 💓`}
            ></textarea>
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
                    id="music-upload-val"
                  />
                  <label htmlFor="music-upload-val" className="btn btn-outline" style={{ cursor: 'pointer', display: 'inline-block' }}>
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

          <button type="submit" disabled={isSubmitting} className="btn-cute-candy" style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}>
            {isSubmitting ? 'Đang Xử Lý...' : 'Tạo Sách Tình Yêu Ngay 📖'}
          </button>
        </form>
      </div>

      {user && formData.recipientName && (
        <SecurePreview 
          templateId="valentinepro-copy"
        />
      )}
    </div>
  );
}
