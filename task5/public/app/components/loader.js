let loaderEl;

const getLoader = () => {
    if (loaderEl) return loaderEl;

    loaderEl = document.createElement("div");
    loaderEl.innerHTML = "Loading.....";

    loaderEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 10px 16px;
        background: rgba(0,0,0,0.8);
        color: #fff;
        border-radius: 6px;
        font-size: 14px;
        display: none;
        z-index: 9999;
    `;

    document.body.appendChild(loaderEl);
    return loaderEl;
};

export const loader = {
    show: () => getLoader().style.display = "block",
    hide: () => getLoader().style.display = "none"
};