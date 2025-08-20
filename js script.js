// بيانات مستويات VIP
const vipLevels = [];
vipLevels.push({ id: 1, name: "VIP 1", price: 5.00, dailyProfit: 1.10, referralBonus: 1.00, tasks: 5 });
const startPrice = 5.00;
const endPrice = 250.00;
const steps = 19;
const priceIncrement = (endPrice - startPrice) / steps;
for (let i = 2; i <= 20; i++) {
    let newPrice = startPrice + ((i - 1) * priceIncrement);
    vipLevels.push({ 
        id: i, name: `VIP ${i}`, price: parseFloat(newPrice.toFixed(2)), 
        dailyProfit: parseFloat((newPrice * 0.22).toFixed(2)),
        referralBonus: parseFloat((newPrice * 0.20).toFixed(2)),
        tasks: 5 + ((i-1) * 2) 
    });
}

// وظائف التطبيق الرئيسية
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

function showView(viewId, params = {}) {
    if (viewId === 'deposit-view' && params.vipId) {
        const plan = vipLevels.find(v => v.id === params.vipId);
        if(plan) {
            document.getElementById('deposit-title').textContent = `اشتراك في ${plan.name}`;
            document.getElementById('deposit-price').textContent = `$${plan.price.toFixed(2)}`;
        }
    }
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
    document.querySelectorAll('.nav-item').forEach(item => { 
        item.classList.toggle('active', item.dataset.view === viewId); 
    });
}

function initializeApp(user) {
    document.getElementById('app-balance').textContent = `$${user.balance.toFixed(2)}`;
    document.getElementById('profile-email').textContent = `البريد الإلكتروني: ${user.email}`;
    generateFullVIPList();
    showPage('app-container');
    showView('home-view');
}

function generateFullVIPList() {
    const container = document.getElementById('full-vip-list');
    container.innerHTML = vipLevels.map(vip => `
        <div class="list-item">
            <div>
                <div class="list-item-header" style="display:flex; justify-content:space-between; align-items:center;">
                    <h4>${vip.name}</h4>
                    <span class="price">$${vip.price.toFixed(2)}</span>
                </div>
                <div class="list-item-details">
                    <p>الربح اليومي: $${vip.dailyProfit.toFixed(2)}</p>
                    <p>دعوة صديق: $${vip.referralBonus.toFixed(2)}</p>
                    <p>عدد المهام: ${vip.tasks}</p>
                    <p>مدة الخطة: 3 شهور</p>
                </div>
                <button class="btn btn-gradient" onclick="showView('deposit-view', { vipId: ${vip.id} })">اشترك بالخطة الآن</button>
            </div>
        </div>
    `).join('');
}

function confirmPayment() {
    alert('سيتم التحقق خلال دقائق اذا كنت حولت المبلغ المطلوب.');
    showView('home-view');
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => alert('تم نسخ العنوان بنجاح!'));
}

// تهيئة التطبيق عند تحميل الصفحة
window.onload = () => {
    const loginPage = document.getElementById('login-page');
    loginPage.innerHTML = `
        <div class="auth-container">
            <div class="auth-card">
                <div class="login-logo-container"><h1>BKS Cincos</h1></div>
                <form id="login-form">
                    <input type="email" id="login-email" class="form-control" placeholder="البريد الإلكتروني" required>
                    <input type="password" class="form-control" placeholder="كلمة المرور" required>
                    <button type="submit" class="btn btn-gradient">دخول</button>
                </form>
            </div>
        </div>`;

    if (localStorage.getItem('isLoggedIn') === 'true') {
        const user = JSON.parse(localStorage.getItem('currentUser'));
        initializeApp(user);
    } else {
        showPage('login-page');
    }
    
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const user = { 
            email: document.getElementById('login-email').value,
            balance: 0.00
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('isLoggedIn', 'true');
        initializeApp(user);
    });
    
    // إضافة مستمعي الأحداث لأزرار التنقل
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => showView(item.dataset.view));
    });
};
