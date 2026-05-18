const BASE_URL = "/api";

const VALID_METHODS = new Set([
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE"
]);

const INVALID_PATTERNS = /(\.\.|<|>|\{|\}|\||\\)/;

const jsonHeaders = {
    "Content-Type": "application/json"
};

const normalize = (url = "") => {
    return `${BASE_URL}/${url.replace(/^\/+/, "")}`;
};

const validateEndpoint = (url) => {
    if (!url || typeof url !== "string" || INVALID_PATTERNS.test(url)) {
        throw new Error("Invalid API endpoint");
    }
};

const validateMethod = (method) => {
    const m = method.toUpperCase();

    if (!VALID_METHODS.has(m)) {
        throw new Error(`Invalid method: ${m}`);
    }

    return m;
};

export async function apiClient({
    url,
    method = "GET",
    data,
    headers = {}
}) {
    validateEndpoint(url);

    const res = await fetch(normalize(url), {
        method: validateMethod(method),
        headers: {
            ...jsonHeaders,
            ...headers
        },
        body: data && method !== "GET"
            ? JSON.stringify(data)
            : undefined
    });

    const result = await res.json().catch(() => null);

    if (!res.ok) {
        throw {
            status: res.status,
            message: result?.message || `API_ERROR: ${res.status}`
        };
    }

    return {
        ok: true,
        status: res.status,
        data: result?.data ?? result
    };
}