import { useParams } from 'react-router-dom';

const legalContent = {
  privacy: {
    title: 'Chính sách bảo mật thông tin',
    content: `
      <h2>1. Mục đích và phạm vi thu thập</h2>
      <p>Việc thu thập dữ liệu chủ yếu trên website <strong>onlygift.online</strong> bao gồm: email, điện thoại, tên đăng nhập, mật khẩu đăng nhập, địa chỉ khách hàng. Đây là các thông tin mà chúng tôi cần khách hàng cung cấp bắt buộc khi đăng ký sử dụng dịch vụ và để liên hệ xác nhận khi khách hàng sử dụng dịch vụ nhằm đảm bảo quyền lợi cho người tiêu dùng.</p>
      
      <h2>2. Phạm vi sử dụng thông tin</h2>
      <p>Website sử dụng thông tin thành viên cung cấp để:</p>
      <ul>
          <li>Cung cấp các dịch vụ/sản phẩm đến khách hàng.</li>
          <li>Giao hàng theo địa chỉ mà khách hàng cung cấp.</li>
          <li>Gửi email tiếp thị, khuyến mại về hàng hóa do chúng tôi bán (nếu khách hàng đồng ý).</li>
          <li>Liên lạc và giải quyết với khách hàng trong những trường hợp đặc biệt.</li>
          <li>Không sử dụng thông tin cá nhân của khách hàng ngoài mục đích xác nhận và liên hệ có liên quan đến giao dịch tại website.</li>
      </ul>

      <h2>3. Thời gian lưu trữ thông tin</h2>
      <p>Dữ liệu cá nhân của thành viên sẽ được lưu trữ cho đến khi có yêu cầu hủy bỏ hoặc tự thành viên đăng nhập và thực hiện hủy bỏ. Còn lại trong mọi trường hợp thông tin cá nhân thành viên sẽ được bảo mật trên máy chủ của chúng tôi.</p>

      <h2>4. Những người hoặc tổ chức có thể tiếp cận thông tin</h2>
      <ul>
          <li>Ban quản trị website onlygift.online.</li>
          <li>Các đối tác giao hàng (chỉ cung cấp tên, số điện thoại và địa chỉ để giao hàng).</li>
          <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp.</li>
      </ul>

      <h2>5. Địa chỉ của đơn vị thu thập và quản lý thông tin</h2>
      <ul>
          <li><strong>Chủ sở hữu website:</strong> <strong>Lê Thanh Tùng</strong></li>
          <li><strong>MST/CCCD:</strong> [removed for public release]</li>
          <li><strong>Địa chỉ:</strong> [private address removed]</li>
          <li><strong>Điện thoại:</strong> 0000.000.000</li>
          <li><strong>Email:</strong> contact@example.com</li>
      </ul>

      <h2>6. Phương tiện và công cụ để người dùng tiếp cận và chỉnh sửa dữ liệu</h2>
      <p>Thành viên có quyền tự kiểm tra, cập nhật, điều chỉnh hoặc hủy bỏ thông tin cá nhân của mình bằng cách đăng nhập vào tài khoản và chỉnh sửa thông tin cá nhân hoặc yêu cầu chúng tôi thực hiện việc này.</p>

      <h2>7. Cơ chế tiếp nhận và giải quyết khiếu nại</h2>
      <p>Khi phát hiện thông tin cá nhân của mình bị sử dụng sai mục đích hoặc phạm vi, khách hàng gửi email khiếu nại đến <strong>contact@example.com</strong> hoặc gọi điện thoại tới số <strong>0000.000.000</strong>. Chúng tôi cam kết sẽ phản hồi ngay lập tức hoặc muộn nhất là trong vòng 24 giờ làm việc để cùng người dùng thống nhất phương án giải quyết.</p>
    `
  },
  guide: {
    title: 'Hướng dẫn mua hàng & Thanh toán',
    content: `
      <h2>1. Quy trình mua hàng</h2>
      <p>Khách hàng thực hiện các bước sau để đặt hàng và sử dụng dịch vụ trên <strong>onlygift.online</strong>:</p>
      <ul>
          <li><strong>Bước 1:</strong> Truy cập website và lựa chọn mẫu website quà tặng muốn tạo.</li>
          <li><strong>Bước 2:</strong> Điền các thông tin tùy chỉnh (lời chúc, hình ảnh, âm nhạc...) vào biểu mẫu.</li>
          <li><strong>Bước 3:</strong> Nhấn "Tạo ngay" và kiểm tra lại thông tin, giao diện xem trước (preview).</li>
          <li><strong>Bước 4:</strong> Thực hiện thanh toán chi phí theo hướng dẫn hiển thị trên màn hình.</li>
          <li><strong>Bước 5:</strong> Sau khi thanh toán thành công, hệ thống sẽ tự động cung cấp đường dẫn (link) website quà tặng để bạn sử dụng.</li>
      </ul>

      <h2>2. Hướng dẫn thanh toán</h2>
      <p>Chúng tôi hỗ trợ thanh toán qua mã VietQR. Tại bước thanh toán, quý khách vui lòng mở ứng dụng ngân hàng và quét mã QR hiển thị trên màn hình. Nội dung chuyển khoản và số tiền đã được điền tự động, quý khách không cần chỉnh sửa nội dung này để hệ thống tự động duyệt đơn hàng.</p>
      
      <h2>3. Quy trình hủy đơn hàng</h2>
      <p>Do đặc thù sản phẩm là dịch vụ nội dung số và được cung cấp ngay lập tức sau khi tạo thành công. Quý khách chỉ có thể hủy đơn hàng trong trường hợp <strong>chưa thực hiện thanh toán</strong>. Khi đã thanh toán và hệ thống cung cấp link, đơn hàng không thể hủy và không được hoàn tiền (trừ trường hợp lỗi kỹ thuật từ hệ thống của chúng tôi).</p>
    `
  },
  complaint: {
    title: 'Phương thức tiếp nhận và giải quyết khiếu nại',
    content: `
      <h2>1. Cơ chế tiếp nhận</h2>
      <p>Mọi khiếu nại, thắc mắc của khách hàng liên quan đến sản phẩm/dịch vụ trên website <strong>onlygift.online</strong> sẽ được tiếp nhận thông qua:</p>
      <ul>
          <li><strong>Hotline:</strong> 0000.000.000</li>
          <li><strong>Email:</strong> contact@example.com</li>
          <li><strong>Địa chỉ trực tiếp:</strong> [private address removed]</li>
      </ul>

      <h2>2. Quy trình xử lý khiếu nại</h2>
      <ul>
          <li><strong>Bước 1:</strong> Khách hàng gửi phản ánh, khiếu nại qua các kênh liên hệ trên.</li>
          <li><strong>Bước 2:</strong> Bộ phận Chăm sóc Khách hàng của chúng tôi sẽ tiếp nhận và phản hồi xác nhận trong vòng 24 giờ làm việc.</li>
          <li><strong>Bước 3:</strong> Chuyển thông tin cho các bộ phận liên quan để kiểm tra, xác minh và đưa ra phương án giải quyết. Thời gian xử lý không quá 3 ngày làm việc kể từ ngày tiếp nhận.</li>
          <li><strong>Bước 4:</strong> Thông báo kết quả giải quyết khiếu nại cho khách hàng và tiến hành các biện pháp khắc phục (đổi trả, hoàn tiền, đền bù...) nếu có lỗi thuộc về hệ thống của chúng tôi.</li>
      </ul>

      <h2>3. Cam kết giải quyết</h2>
      <p>Chúng tôi luôn đề cao quyền lợi của khách hàng và cam kết giải quyết mọi khiếu nại dựa trên tinh thần thiện chí, tôn trọng pháp luật và bảo vệ quyền lợi hợp pháp của người tiêu dùng.</p>
    `
  },
  pricing: {
    title: 'Chính sách giá',
    content: `
      <ul>
          <li>Tất cả giá bán sản phẩm được niêm yết trên website <strong>onlygift.online</strong> đều là giá bán cuối cùng (đã bao gồm thuế GTGT nếu có) và được tính bằng Việt Nam Đồng (VNĐ).</li>
          <li>Giá bán của sản phẩm có thể thay đổi tùy thời điểm và chương trình khuyến mãi kèm theo. Phí vận chuyển (nếu có) sẽ được tính riêng và hiển thị rõ ràng trong quá trình thanh toán trước khi khách hàng xác nhận đặt hàng.</li>
          <li>Chúng tôi cam kết cung cấp thông tin giá cả chính xác nhất. Trong trường hợp có sai sót về giá do lỗi hệ thống, chúng tôi sẽ liên hệ trực tiếp với khách hàng để thông báo và xác nhận lại đơn hàng với giá chính xác hoặc hủy đơn hàng nếu khách hàng không đồng ý.</li>
      </ul>
    `
  },
  payment: {
    title: 'Chính sách về thanh toán',
    content: `
      <p>Website <strong>onlygift.online</strong> cung cấp các phương thức thanh toán an toàn, linh hoạt để khách hàng lựa chọn:</p>
      
      <h2>1. Thanh toán trực tuyến qua mã VietQR tự động</h2>
      <p>Khách hàng thanh toán bằng cách quét mã QR ngân hàng được hiển thị trực tiếp trên trang thanh toán. Các thông tin về số tiền và nội dung chuyển khoản (Mã đơn hàng) sẽ được điền tự động. Hệ thống sẽ tự động xác nhận đơn hàng ngay khi nhận được thanh toán.</p>

      <h2>2. Thanh toán qua ví điện tử / Cổng thanh toán trực tuyến</h2>
      <p>Chúng tôi hỗ trợ thanh toán qua các ví điện tử hoặc cổng thanh toán trực tuyến được tích hợp trên website. Khách hàng thực hiện theo hướng dẫn trên màn hình thanh toán.</p>

      <h2>3. Thông tin tài khoản nhận thanh toán</h2>
      <ul>
          <li><strong>Tài khoản chính (Quét mã VietQR tự động):</strong>
              <ul>
                  <li><strong>Số tài khoản:</strong> DEMO_ONLY</li>
                  <li><strong>Tên tài khoản:</strong> LÊ THANH TÙNG</li>
                  <li><strong>Ngân hàng:</strong> Ngân hàng TMCP Phương Đông (OCB)</li>
              </ul>
          </li>
          <li><strong>Tài khoản dự phòng (Chuyển khoản thủ công):</strong>
              <ul>
                  <li><strong>Số tài khoản:</strong> DEMO_ONLY</li>
                  <li><strong>Tên tài khoản:</strong> LÊ THANH TÙNG</li>
                  <li><strong>Ngân hàng:</strong> Ngân hàng TMCP Kỹ thương Việt Nam (Techcombank)</li>
              </ul>
          </li>
      </ul>
      <p><em>Lưu ý: Vui lòng không thay đổi nội dung chuyển khoản để hệ thống có thể tự động ghi nhận đơn hàng của bạn.</em></p>
    `
  },
  terms: {
    title: 'Điều kiện và hạn chế trong việc cung cấp dịch vụ',
    content: `
      <h2>1. Điều kiện giao dịch chung</h2>
      <ul>
          <li>Khách hàng khi tham gia mua sắm trên <strong>onlygift.online</strong> cần phải là người từ đủ 15 tuổi trở lên, có đầy đủ năng lực hành vi dân sự.</li>
          <li>Các sản phẩm quà tặng, hàng hóa kinh doanh trên website là hàng hóa số và hợp pháp, không thuộc danh mục hàng hóa cấm kinh doanh theo quy định của pháp luật Việt Nam.</li>
      </ul>

      <h2>2. Đặc thù sản phẩm số</h2>
      <ul>
          <li>Sản phẩm trên onlygift.online là các sản phẩm kỹ thuật số (Mã nguồn, liên kết website quà tặng...). Sản phẩm sẽ được cấp phát hoặc truy cập trực tuyến ngay lập tức sau khi hoàn tất thanh toán.</li>
          <li>Khách hàng tự chịu trách nhiệm về các nội dung hình ảnh, lời chúc, văn bản được tải lên để tạo quà tặng. Chúng tôi nghiêm cấm mọi nội dung đồi trụy, vi phạm pháp luật hoặc vi phạm bản quyền.</li>
      </ul>

      <h2>3. Quyền từ chối phục vụ</h2>
      <p>Chúng tôi có quyền từ chối cung cấp dịch vụ, xóa hoặc hủy liên kết quà tặng đối với các trường hợp:</p>
      <ul>
          <li>Nội dung quà tặng chứa thông tin lừa đảo, độc hại, vi phạm pháp luật.</li>
          <li>Thông tin người dùng cung cấp có dấu hiệu lừa đảo.</li>
      </ul>
    `
  },
  'shipping-refund': {
    title: 'Chính sách giao hàng, đổi trả và hoàn tiền',
    content: `
      <h2>1. Chính sách giao hàng (Cung cấp sản phẩm số)</h2>
      <ul>
          <li><strong>Phương thức cung cấp:</strong> Đây là nền tảng cung cấp sản phẩm kỹ thuật số trực tuyến. Sản phẩm được "giao" bằng cách hiển thị trực tiếp liên kết (URL) trên website hoặc gửi qua email ngay lập tức (Real-time).</li>
          <li><strong>Thời gian giao:</strong> Ngay sau khi hệ thống ghi nhận thanh toán thành công.</li>
          <li><strong>Phí giao hàng:</strong> Miễn phí hoàn toàn do không sử dụng vận chuyển vật lý.</li>
      </ul>

      <h2>2. Chính sách đổi trả</h2>
      <ul>
          <li>Do bản chất sản phẩm kỹ thuật số có thể sao chép và sử dụng ngay, chúng tôi <strong>KHÔNG</strong> áp dụng chính sách đổi trả sản phẩm sau khi đã cấp phát liên kết thành công.</li>
      </ul>

      <h2>3. Chính sách hoàn tiền</h2>
      <ul>
          <li>Chúng tôi cam kết hoàn tiền 100% trong các trường hợp sau:</li>
          <ul>
              <li><strong>Lỗi hệ thống:</strong> Khách hàng đã thanh toán nhưng hệ thống không thể tạo sản phẩm/liên kết và không thể khắc phục trong 24 giờ.</li>
              <li><strong>Thanh toán trùng lặp:</strong> Khách hàng bị trừ tiền nhiều lần cho cùng một giao dịch.</li>
          </ul>
          <li><strong>Phương thức hoàn tiền:</strong> Chuyển khoản lại vào tài khoản ngân hàng của khách hàng.</li>
          <li><strong>Thời gian xử lý hoàn tiền:</strong> Trong vòng 3-5 ngày làm việc kể từ khi tiếp nhận và đối soát thông tin khiếu nại hợp lệ.</li>
      </ul>
    `
  }
};

export default function Legal() {
  const { pageId } = useParams();
  const page = legalContent[pageId] || legalContent.terms;

  return (
    <div className="container" style={{ padding: '60px 24px', maxWidth: '800px', minHeight: '60vh' }}>
      <div className="card" style={{ padding: '50px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '30px', borderBottom: '2px solid var(--color-border)', paddingBottom: '15px' }}>
          {page.title}
        </h1>
        <div 
          style={{ lineHeight: '1.8' }}
          dangerouslySetInnerHTML={{ __html: page.content }} 
        />
      </div>
    </div>
  );
}
