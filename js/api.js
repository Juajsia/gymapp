import { API_URL } from "./config.js";

async function request(path, options = {}) {
    const res = await fetch(`${API_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...options,
    });

    if (!res.ok) {
        throw new Error(`Error ${res.status}`);
    }

    if (res.status === 204) return null;
    return res.json();
}

export const getMembers = async () => {
    return await request('members')
}

export const deleteMember = async (id) => {
    return await request(`members/${id}`, { method: "DELETE" })
}

export const createMember = async (member) => {
    return await request(`members`, { method: "POST", body: JSON.stringify(member) })
}
