let boxEl;

const getBox = () => {
    if (boxEl) return boxEl;

    boxEl = document.createElement("div");

    boxEl.style.cssText = `
       position:fixed;
       top:20px;
       right:20px;
       display:flex;
       flex-direction:column;
       gap:8px;
       z-index:9999;
    `;

    document.body.appendChild(boxEl);
    return boxEl;
};

const show = (msg, color) => {
    const el = document.createElement("div");

    el.textContent = msg;

    el.style.cssText = `
       background:${color};
       color:#fff;
       padding:10px 14px;
       border-radius:6px;
       font-size:14px;
       transition:0.3s;
    `;

    getBox().appendChild(el);

    setTimeout(() => el.remove(), 2500);
};

export const alert = {
    success: (m) => show(m, "#22c55e"),
    error: (m) => show(m, "#ef4444"),
    info: (m) => show(m, "#3b8276")
};