
 // DANH SACH SAN PHAM
let products = [
    {
        id: 1,
        name: "Laptop Pro 14",
        description: "Hiệu năng mạnh mẽ, thiết kế mỏng nhẹ.",
        price: 16990000,
        image: "https://content.etilize.com/650/1073425800.jpg"
    },
    {
        id: 2,
        name: "Smartphone Pro",
        description: "Camera 48 MP, màn hình sắc nét.",
        price: 21990000,
        image: "https://media.zid.store/e336073b-11c6-4972-8050-6b83f947a5c9/ac12db69-ca46-42fd-a0d4-3d92eec830a3.jpg"
    },
    {
        id: 3,
        name: "Tai nghe Wireless",
        description: "Âm thanh chất lượng, chống ồn tốt.",
        price: 2990000,
        image: "https://img.swipe.bg/phones/original/baseus-wireless-headphones-bass-30-max-a00070700211-00-over-ear-bluetooth-53-sound-isolation-foldable-moon-white.jpg"
    }
];

// GIO HANG
let cart = [];

// DINH DANG TIEN
function formatPrice(price) {
    return price.toLocaleString("vi-VN") + " đ";
}

// HIEN THI SAN PHAM
function displayProducts() {
    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(function(product) {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description}</p>

                <div class="price">
                    ${formatPrice(product.price)}
                </div>

                <button onclick="addToCart(${product.id})">
                    + Thêm vào giỏ
                </button>
            </div>
        `;
    });
}

// THEM SAN PHAM VAO GIO
function addToCart(id) {
    let product = products.find(function(item) {
        return item.id === id;
    });

    if (!product) {
        return;
    }

    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    displayCart();
}

// HIEN THI GIO HANG
function displayCart() {
    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {
        let money = item.price * item.quantity;

        total += money;

        cartItems.innerHTML += `
            <tr>
                <td>
                    <div class="cart-product">
                        <img src="${item.image}" alt="${item.name}">
                        <span>${item.name}</span>
                    </div>
                </td>

                <td>${formatPrice(item.price)}</td>

                <td>
                    <div class="quantity">
                        <button onclick="changeQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    </div>
                </td>

                <td>${formatPrice(money)}</td>

                <td>
                    <button onclick="removeItem(${item.id})">
                        Xóa
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalPrice").innerText =
        formatPrice(total);
}

// TANG GIAM SO LUONG
function changeQuantity(id, amount) {
    let item = cart.find(function(item) {
        return item.id === id;
    });

    if (item) {
        item.quantity += amount;

        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            displayCart();
        }
    }
}

// XOA MOT SAN PHAM
function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();
}

// XOA TOAN BO GIO HANG
function clearCart() {
    cart = [];

    displayCart();
}

// XU LY DAT HANG
document.getElementById("orderForm").addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;

    alert(
        "Đặt hàng thành công!\n" +
        "Khách hàng: " + fullname + "\n" +
        "Email: " + email + "\n" +
        "Số điện thoại: " + phone + "\n" +
        "Tổng tiền: " + document.getElementById("totalPrice").innerText
    );

    cart = [];

    displayCart();

    document.getElementById("orderForm").reset();
});

// CHAY CHUONG TRINH
displayProducts();
displayCart();
