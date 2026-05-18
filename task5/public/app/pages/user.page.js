import { apiClient } from "../api/api.client.js";
import { loader } from "../components/loader.js";
import { modal } from "../components/modal.js";
import { alert } from "../components/alert.js";

export const userPage = () => {
    const container = document.createElement("div");

    container.innerHTML = `
        <h2>Users</h2>
        <div id="list">Loading....</div>
    `;

    const list = container.querySelector("#list");

    const loadUsers = async () => {
        try {
            loader.show();

            const res = await apiClient({
                url: "/users",
                method: "GET"
            });

            list.innerHTML = (res.data || [])
                .map(u => `<p>${u.name} - ${u.email}</p>`)
                .join("");

        } catch (err) {
            alert.error(err.message);
            list.innerHTML = "Failed to load users";
        } finally {
            loader.hide();
        }
    };

    loadUsers();

    return container;
};