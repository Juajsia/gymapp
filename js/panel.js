import { getMembers } from "./api.js";

let state = { status: 'idle', data: null, error: null };

function setState(status, value = null) {
    state = {
        status,
        data: status === 'data' ? value : null,
        error: status === 'error' ? value : null
    };

    render();
}

function render() {
    const container = document.querySelector('tbody');

    switch (state.status) {
        case 'loading':
            container.innerHTML = '<p>Cargando…</p>';
            break;
        case 'empty':
            container.innerHTML = '<p>No hay miembros.</p>';
            break;
        case 'error':
            container.innerHTML = '<p>Ocurrió un error al cargar.</p>';
            console.error(state.error);
            break;
        case 'data':
            container.innerHTML = state.data
                .map(member => `<tr class="border-b border-slate-100 last:border-0">
                            <td class="px-4 py-4 font-medium text-slate-800">${member.name}</td>
                            <td class="px-4 py-4 text-slate-600">${member.document}</td>
                            <td class="px-4 py-4 text-slate-600">${member.birthDate}</td>
                            <td class="px-4 py-4">
                                <span class="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                                    ${member.plan}
                                </span>
                            </td>
                            <td class="px-4 py-4">
                               <button
                                type="button"
                                class="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2">
                                Eliminar
                                </button>
                            </td>
                        </tr>`)
                .join('');
            break;
    }
}

async function loadMembers() {
    setState('loading');

    try {
        const members = await getMembers();
        setState(members.length === 0 ? 'empty' : 'data', members);
    } catch (err) {
        setState('error', err);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await loadMembers()
})