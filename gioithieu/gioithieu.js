// Điều hướng cho thiết bị di động
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

document.addEventListener('DOMContentLoaded', () => {
    // 1. Lấy phần tử dấu mờ
    const follower = document.querySelector('.mouse-follower');
    
    // Nếu không tìm thấy phần tử, dừng lại
    if (!follower) return;

    // 2. Lắng nghe sự kiện di chuyển chuột
    document.addEventListener('mousemove', (e) => {
        // e.clientX và e.clientY là tọa độ chuột trên màn hình
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        // 3. Cập nhật vị trí bằng CSS 'transform'

        // Chúng ta trừ đi 50% kích thước (15px nếu là 30px) để căn giữa phần tử
        // Nếu không căn giữa, dấu mờ sẽ bị lệch sang góc trên bên trái của con trỏ
        
        // Sử dụng requestAnimationFrame để đảm bảo chuyển động mượt mà nhất có thể
        requestAnimationFrame(() => {
            follower.style.transform = `translate(${mouseX - 15}px, ${mouseY - 15}px)`;
            
            // Nếu bạn dùng kích thước khác 30px, hãy thay đổi số 15 tương ứng (ví dụ: kích thước/2)
        });
    });
});
    burger.addEventListener('click', () => {
      nav.classList.toggle('active');
    });

    // Đóng menu di động khi click ra ngoài
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && !burger.contains(e.target)) {
        nav.classList.remove('active');
      }
    });

    // Hỗ trợ điều hướng bằng bàn phím
    burger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nav.classList.toggle('active');
      }
    });

    // Mở/đóng submenu trên thiết bị di động
    const submenuLinks = document.querySelectorAll(".sub-menu-item > a");
    submenuLinks.forEach(link => {
      link.addEventListener("click", function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const parent = this.parentElement;
          parent.classList.toggle("open");
        }
      });
    });

    // Kiểm tra và gửi form liên hệ
    function handleSubmit(event) {
      event.preventDefault();
      
      const tel = document.getElementById('tel').value.trim();
      const email = document.getElementById('email').value.trim();
      // Định dạng: bắt đầu bằng 0, có thể có dấu cách, 10 số
      const phoneRegex = /^0\d{3}\s?\d{3}\s?\d{3}$/;

      if (!phoneRegex.test(tel.replace(/\s/g, ''))) {
          showErrorPopup();
          return false;
      }

      // Kiểm tra định dạng email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
          showEmailErrorPopup();
          return false;
      }

      // Nếu hợp lệ, hiện popup thành công
      showSuccessPopup();
      // Có thể reset form nếu muốn: event.target.reset();
      return false;
    }

    document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('form'); 
    if (contactForm) {
        contactForm.addEventListener('submit', handleSubmit);
    }
    });

    function showSuccessPopup() {
      document.getElementById('success-popup').style.display = 'block';
    }
    function closePopup() {
      document.getElementById('success-popup').style.display = 'none';
    }

    function showErrorPopup() {
      document.getElementById('error-popup').style.display = 'block';
    }
    function closeErrorPopup() {
      document.getElementById('error-popup').style.display = 'none';
    }

    function showEmailErrorPopup() {
      document.getElementById('email-error-popup').style.display = 'block';
    }
    function closeEmailErrorPopup() {
      document.getElementById('email-error-popup').style.display = 'none';
    }

    // Cuộn mượt đến anchor khi click vào link
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });


    