import { homePage } from "./pages/home.page.js";
import { formPage } from "./pages/form.page.js";
import { userPage } from "./pages/user.page.js";
import { successPage } from "./pages/success.page.js";

const routes = {
    "/": homePage,
    "/user": userPage,
    "/form": formPage,
    "/success": successPage
};

export const router = () => {
    const app = document.getElementById("app");

    const path = location.hash.replace("#", "") || "/";

    const page = routes[path] || (() => {
        const el = document.createElement("h2");
        el.textContent = "404 page-not-found";
        return el;
    });

    app.innerHTML = "";
    app.appendChild(page());
};

window.addEventListener("hashchange", router);
window.addEventListener("load", router);