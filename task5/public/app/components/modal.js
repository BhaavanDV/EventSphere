let modalEl;

const getModal = () => {
    if (modalEl) return modalEl;

    modalEl = document.createElement("div");
    modalEl.innerHTML = "Modal";

    modalEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border-radius: 8px;
        display: none;
        z-index: 9999;
    `;

    document.body.appendChild(modalEl);
    return modalEl;
};

export const modal = {
    show: () => getModal().style.display = "block",
    hide: () => getModal().style.display = "none"
};