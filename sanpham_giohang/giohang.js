


// Tác giả: Võ Hoài Thông
// MSSV: B2306587


// Sản phẩm sẽ được lưu trong localStorage để tránh mất dữ liệu khi reset web
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Hiển thị danh sách giỏ hàng
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const totalAmount = document.getElementById('totalAmount');
    let total = 0;
    
    cartItems.innerHTML = '';
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        



        // Tạo cấu trúc HTML cho các sản phẩm
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="item-info">
                <h3>${item.name}</h3>
                <p>Giá: ${item.price.toLocaleString('vi-VN')}₫</p>
                <div class="quantity-control">
                    <button class="quantity-btn minus" data-index="${index}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn plus" data-index="${index}">+</button>
                </div>
            </div>
            <div class="item-total">
                <p>${itemTotal.toLocaleString('vi-VN')}₫</p>
                <button class="remove-btn" data-index="${index}">Xóa</button>
            </div>
        `;
        // Thêm sản phẩm vào cây DOM
        cartItems.appendChild(cartItem);
    });
    

    // Hiển thị giá tiền
    totalAmount.textContent = total.toLocaleString('vi-VN') + '₫';
    



    // Xóa sản phẩm
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            cart.splice(index, 1); // Xóa khỏi mảng
            saveCart(); // Lưu lại
            renderCart(); // Cập nhật lại giao diện
        });
    });


    // Tăng giảm số lượng
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const index = e.target.dataset.index;
            if(btn.classList.contains('plus')) {
                cart[index].quantity++;
            } else if(btn.classList.contains('minus') && cart[index].quantity > 1) {
                cart[index].quantity--;
            }
            saveCart(); // lưu lại
            renderCart(); // Cập nhật giao diện
        });
    });
}



// Hàm lưu giỏ hàng
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Giúp hiển thị giỏ hàng khi tải lại trang
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    

    // Thanh toán
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        alert('Tính năng thanh toán đang được phát triển!');
    });
});