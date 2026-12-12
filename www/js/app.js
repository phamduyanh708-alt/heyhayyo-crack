class HeyHayYoApp {
    constructor() {
        this.mods = {
            coin: false,
            vip: false,
            antiban: true,
            ads: false
        };
        this.giftcodes = [
            { name: "HeyHayYo VIP Pass", code: "HHY-VIP-2024-FREE", desc: "Mở khóa trọn đời tài khoản" },
            { name: "Xu Vô Cực Hack", code: "HHY-COIN-999K-OK", desc: "Tặng ngay 999,999 xu vào ví" },
            { name: "Bypass Antiban Key", code: "HHY-BYPASS-SECURE", desc: "Chống quét IP vĩnh viễn" },
            { name: "Sticker Pack Unlock", code: "HHY-STICKER-FULL", desc: "Mở kho sticker độc quyền" },
            { name: "SpeedHack Multiplier", code: "HHY-SPEED-X5-MAX", desc: "Tăng tốc độ xử lý app" }
        ];
        this.init();
    }

    init() {
        this.renderCodes(this.giftcodes);
        this.logTerminal("HeyHayYo Crack Hub đã khởi tạo thành công.");
    }

    switchTab(tabId, el) {
        document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));

        document.getElementById(`tab-${tabId}`).classList.add('active');
        el.classList.add('active');
    }

    toggleMod(modName, status) {
        this.mods[modName] = status;
        const nameMap = {
            coin: 'Vô Cực Xu',
            vip: 'VIP Trọn Đời',
            antiban: 'Anti-Ban Bypass',
            ads: 'Chặn Quảng Cáo'
        };
        this.logTerminal(`Mod [${nameMap[modName]}] đã đổi trạng thái: ${status ? 'BẬT (ON)' : 'TẮT (OFF)'}`);
        this.showToast(`${nameMap[modName]} -> ${status ? 'Đã kích hoạt' : 'Đã tắt'}`);
    }

    runCrackSequence() {
        const btn = document.querySelector('.btn-primary');
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ĐANG PATCH HỆ THỐNG...`;

        let steps = [
            "Đang kết nối đến máy chủ HeyHayYo (Port 443)...",
            "Bỏ qua lớp xác thực bảo mật SSL Pinning...",
            "Tiêm (Inject) mã độc quyền Bypass VIP...",
            "Bơm 999,999 xu vào database thành công!",
            "Kích hoạt Anti-Ban ẩn danh thành công. HOÀN TẤT!"
        ];

        let i = 0;
        const interval = setInterval(() => {
            if (i < steps.length) {
                this.logTerminal(steps[i]);
                i++;
            } else {
                clearInterval(interval);
                btn.disabled = false;
                btn.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> TIẾN HÀNH CRACK NGAY`;
                this.showToast("🎉 Crack thành công 100%! Hãy tận hưởng VIP.");
            }
        }, 800);
    }

    logTerminal(text) {
        const term = document.getElementById('terminal-log');
        const time = new Date().toLocaleTimeString();
        term.innerHTML += `<br>[${time}] ${text}`;
        term.scrollTop = term.scrollHeight;
    }

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color:var(--accent)"></i> ${message}`;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    renderCodes(list) {
        const container = document.getElementById('code-list-container');
        if (list.length === 0) {
            container.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:20px;">Không tìm thấy giftcode phù hợp!</p>`;
            return;
        }
        container.innerHTML = list.map(item => `
            <div class="code-item">
                <div class="code-info">
                    <h5>${item.name}</h5>
                    <code>${item.code}</code>
                    <p style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${item.desc}</p>
                </div>
                <button class="btn-copy" onclick="app.copyCode('${item.code}')"><i class="fa-solid fa-copy"></i> Sao chép</button>
            </div>
        `).join('');
    }

    filterCodes(query) {
        const q = query.toLowerCase();
        const filtered = this.giftcodes.filter(item => 
            item.name.toLowerCase().includes(q) || item.code.toLowerCase().includes(q)
        );
        this.renderCodes(filtered);
    }

    copyCode(code) {
        navigator.clipboard.writeText(code).then(() => {
            this.showToast(`Đã sao chép giftcode: ${code}`);
        }).catch(() => {
            this.showToast(`Đã lưu mã: ${code}`);
        });
    }

    openSettings() {
        this.showToast("HeyHayYo Crack Hub v3.0 - By AI Bro");
    }

    clearCache() {
        this.showToast("Đã dọn dẹp cache & reset cấu hình hack!");
        this.logTerminal("Cache cleared. Reset to default state.");
    }

    exportConfig() {
        this.showToast("Đã xuất file config.json thành công!");
        this.logTerminal("Config exported to internal storage.");
    }

    closeModal() {
        document.getElementById('modal-overlay').style.display = 'none';
    }
}

class MiniGames {
    openLuckyWheel() {
        const modal = document.getElementById('modal-overlay');
        const body = document.getElementById('modal-body');
        modal.style.display = 'flex';
        body.innerHTML = `
            <h3 style="margin-bottom:10px;"><i class="fa-solid fa-dharmachakra" style="color:#f59e0b"></i> Vòng Quay May Mắn</h3>
            <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:15px;">Quay để nhận Code VIP độc quyền!</p>
            <div class="wheel-container">
                <div class="wheel-pointer"></div>
                <div class="wheel-circle" id="wheel"></div>
            </div>
            <button class="btn-primary" style="margin-top:15px;" onclick="games.spinWheel()">QUAY NGAY</button>
        `;
    }

    spinWheel() {
        const wheel = document.getElementById('wheel');
        const randomDeg = Math.floor(1440 + Math.random() * 1080);
        wheel.style.transform = `rotate(${randomDeg}deg)`;
        setTimeout(() => {
            app.showToast("🎁 Chúc mừng bro trúng Giftcode: HHY-VIP-2024-FREE!");
        }, 3000);
    }

    openClicker() {
        const modal = document.getElementById('modal-overlay');
        const body = document.getElementById('modal-body');
        modal.style.display = 'flex';
        window.clickCount = window.clickCount || 0;
        body.innerHTML = `
            <h3 style="margin-bottom:10px;"><i class="fa-solid fa-hand-pointer" style="color:#3b82f6"></i> HeyHayYo Clicker</h3>
            <div class="clicker-box">
                <div class="clicker-score" id="click-score">${window.clickCount}</div>
                <button class="btn-clicker" onclick="games.addClick()"><i class="fa-solid fa-bolt"></i></button>
            </div>
            <p style="font-size:0.8rem; color:var(--text-muted);">Click càng nhanh xu càng nhiều!</p>
        `;
    }

    addClick() {
        window.clickCount = (window.clickCount || 0) + 1;
        const scoreEl = document.getElementById('click-score');
        if (scoreEl) scoreEl.innerText = window.clickCount;
    }

    openMemoryGame() {
        const modal = document.getElementById('modal-overlay');
        const body = document.getElementById('modal-body');
        modal.style.display = 'flex';
        body.innerHTML = `
            <h3 style="margin-bottom:10px;"><i class="fa-solid fa-brain" style="color:#ec4899"></i> Lật Thẻ Trí Nhớ</h3>
            <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:15px;">Tính năng đang cập nhật phiên bản mới!</p>
            <div style="padding:30px; background:var(--bg-color); border-radius:12px; font-size:0.9rem;">
                🚀 Coming Soon trong bản cập nhật tới!
            </div>
        `;
    }
}

const app = new HeyHayYoApp();
const games = new MiniGames();
