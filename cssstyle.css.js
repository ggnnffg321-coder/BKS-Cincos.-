:root {
    --primary-gradient: linear-gradient(90deg, #4F46E5, #A855F7);
    --secondary-color: #1E1B4B; 
    --accent-color: #EC4899; 
    --bg-color: #0F172A;
    --card-bg: #1E293B; 
    --text-color: #E2E8F0; 
    --text-muted: #94A3B8;
}

* { 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
    font-family: 'Tajawal', sans-serif; 
}

body { 
    background-color: var(--bg-color); 
    color: var(--text-color); 
}

.page { 
    display: none; 
    min-height: 100vh; 
    animation: fadeIn 0.4s ease; 
}
.page.active { 
    display: block; 
}

.auth-container {
    min-height: 100vh; 
    background: linear-gradient(135deg, var(--bg-color), var(--secondary-color));
    display: flex; 
    justify-content: center; 
    align-items: center; 
    padding: 20px;
}
.auth-card {
    background: var(--card-bg); 
    width: 100%; 
    max-width: 400px; 
    padding: 30px;
    border-radius: 15px; 
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
.login-logo-container { 
    text-align: center; 
    margin-bottom: 20px; 
}
.login-logo-container h1 { 
    font-size: 2.5rem; 
    animation: text-flicker 3s linear infinite; 
    background: var(--primary-gradient); 
    -webkit-background-clip: text; 
    color: transparent; 
}
.form-control { 
    width: 100%; 
    padding: 12px 15px; 
    background: var(--bg-color); 
    border: 1px solid #334155; 
    border-radius: 8px; 
    color: var(--text-color); 
    font-size: 1rem; 
    margin-bottom: 15px; 
}
.btn { 
    display: block; 
    width: 100%; 
    padding: 12px; 
    border-radius: 8px; 
    font-weight: 700; 
    font-size: 1.1rem; 
    text-align:center; 
    text-decoration: none; 
    transition: all 0.3s ease; 
    cursor: pointer; 
    border: none; 
}
.btn-gradient { 
    background: var(--primary-gradient); 
    color: white; 
}

#app-container { 
    padding-bottom: 80px; 
}
.view { 
    display: none; 
}
.view.active { 
    display: block; 
}

.view-header {
    display: flex; 
    align-items: center; 
    padding: 15px; 
    background-color: var(--card-bg); 
    border-bottom: 1px solid #334155; 
    position: sticky; 
    top: 0; 
    z-index: 10;
}
.back-btn { 
    background: none; 
    border: none; 
    color: var(--accent-color); 
    font-size: 1.5rem; 
    cursor: pointer; 
    margin-left: 15px; 
}
.view-header h2 { 
    flex-grow: 1; 
    text-align: center; 
    font-size: 1.2rem; 
}

.main-content { 
    padding: 20px; 
}

.list-item { 
    background: var(--card-bg); 
    padding: 15px; 
    border-radius: 10px; 
    margin-bottom: 15px; 
}
.list-item-header h4 { 
    font-size: 1.3rem; 
}
.list-item-header .price { 
    font-size: 1.3rem; 
    font-weight: 700; 
    color: #FFD700; 
}
.list-item-details { 
    display: grid; 
    grid-template-columns: repeat(2, 1fr); 
    gap: 10px; 
    margin: 15px 0; 
}
.list-item-details p { 
    background: var(--bg-color); 
    padding: 8px; 
    border-radius: 5px; 
    font-size: 0.9rem;
}

.bottom-nav { 
    position: fixed; 
    bottom: 0; 
    left: 0; 
    width: 100%; 
    background: var(--card-bg); 
    display: flex; 
    justify-content: space-around; 
    padding: 10px 0; 
    box-shadow: 0 -5px 20px rgba(0,0,0,0.3); 
}
.nav-item { 
    display: flex; 
    flex-direction: column; 
    align-items: center; 
    color: var(--text-muted, #94A3B8); 
    font-size: 0.8rem; 
    cursor: pointer; 
    transition: color 0.3s ease; 
    border: none; 
    background: none; 
}
.nav-item.active, .nav-item:hover { 
    color: var(--accent-color); 
}
.nav-item i { 
    font-size: 1.5rem; 
    margin-bottom: 5px; 
}

.payment-box { 
    background: var(--card-bg); 
    padding: 20px; 
    border-radius: 10px; 
}
.address-box { 
    background: var(--bg-color); 
    padding: 15px; 
    border-radius: 8px; 
    margin: 15px 0; 
    display: flex; 
    justify-content: space-between; 
    align-items: center; 
}
.address-box span { 
    word-break: break-all; 
}

@keyframes fadeIn { 
    from { opacity: 0; } 
    to { opacity: 1; } 
}
@keyframes text-flicker { 
    0%, 18%, 22%, 25%, 53%, 57%, 100% { 
        text-shadow: 0 0 4px #fff, 0 0 11px #fff, 0 0 19px #fff, 0 0 40px #A855F7, 0 0 80px #A855F7, 0 0 90px #A855F7, 0 0 100px #A855F7, 0 0 150px #A855F7; 
    } 
    20%, 24%, 55% { 
        text-shadow: none; 
    } 
}
