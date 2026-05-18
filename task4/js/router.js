const routes = {
    "/": {
        path: "/pages/home.html",
        title: "Home"
    },
    "/form": {
        path: "/pages/form.html",
        title: "Form",
        script: () => import("./validation.js")
    },
    "/success": {
        path: "/pages/success.html",
        title: "Success"
    },
    "/user": {
        path: "/pages/user.html",
        title: "User"
    },
    "/404": {
        path: "/pages/404.html",
        title: "Not Found"
    }
};

const PageCache = new Map();

function showloader() {
    document.getElementById("app").innerHTML = "Loading...";
}

function hideloader() {}

export async function loadPage(path) {

    const route = routes[path] || routes["/404"];

    try {
        showloader();

        let html;

        if (PageCache.has(route.path)) {
            html = PageCache.get(route.path);
        } else {
            const res = await fetch(route.path);

            if (!res.ok) throw new Error("Page not found");

            html = await res.text();

            PageCache.set(route.path, html);
        }

        document.getElementById("app").innerHTML = html;
        document.title = route.title;

        if (route.script) {
            const module = await route.script();

            if (module.attachValidation) {
                module.attachValidation();
            }
        }

    } catch (err) {
        console.error(err);
        document.getElementById("app").innerHTML = "<h2>Error loading page</h2>";
    } finally {
        hideloader();
    }
}