// app.js - minimal vanilla front-end for your Student Management API

// API base (adjust port if you changed server port)
const api = '/api/students';

// simple helper: $('id') -> element by id
const $ = (id) => document.getElementById(id);

// render students into the table body
async function refresh() {
    try {
        const res = await fetch(api);
        if (!res.ok) throw new Error('Failed to fetch students');
        const students = await res.json();

        const tbody = document.querySelector('#students-table tbody');
        tbody.innerHTML = '';

        students.forEach(s => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${s.id ?? ''}</td>
                <td>${escapeHtml(s.name ?? '')}</td>
                <td>${escapeHtml(s.email ?? '')}</td>
                <td>${escapeHtml(s.course ?? '')}</td>
                <td>
                  <button data-action="edit" data-id="${s.id}">Edit</button>
                  <button data-action="delete" data-id="${s.id}">Delete</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        alert('Failed to load students');
    }
}

// helper to avoid XSS when injecting text
function escapeHtml(text) {
    return String(text)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

// handle form save (create or update)
async function saveStudent(event) {
    event.preventDefault(); // important
    try {
        const id = $('student-id').value.trim();
        const payload = {
            name: $('name').value.trim(),
            email: $('email').value.trim(),
            course: $('course').value.trim()
        };

        const method = id ? 'PUT' : 'POST';
        const url = id ? `${api}/${id}` : api;

        const res = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!res.ok) {
            const text = await res.text().catch(() => null);
            throw new Error(`save failed: ${res.status} ${res.statusText} ${text ?? ''}`);
        }

        $('student-form').reset();
        $('student-id').value = '';
        await refresh();
    } catch (e) {
        console.error(e);
        alert('Save failed — check server logs (and browser console).');
    }
}

function onTableClick(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === 'edit') return editStudent(id);
    if (action === 'delete') return deleteStudent(id);
}

async function editStudent(id) {
    try {
        const res = await fetch(`${api}/${id}`);
        if (!res.ok) throw new Error('not found');
        const s = await res.json();
        $('student-id').value = s.id ?? '';
        $('name').value = s.name ?? '';
        $('email').value = s.email ?? '';
        $('course').value = s.course ?? '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
        console.error(e);
        alert('Failed to load student');
    }
}

async function deleteStudent(id) {
    if (!confirm('Delete this student?')) return;
    try {
        const res = await fetch(`${api}/${id}`, { method: 'DELETE' });
        if (!res.ok) throw new Error('delete failed');
        await refresh();
    } catch (e) {
        console.error(e);
        alert('Delete failed');
    }
}

// bind events on page load
window.addEventListener('load', () => {
    // make sure required DOM exists
    if (!document.querySelector('#students-table')) return console.warn('No #students-table found');

    refresh();
    const refreshBtn = $('refresh');
    if (refreshBtn) refreshBtn.addEventListener('click', refresh);

    const tbody = document.querySelector('#students-table tbody');
    if (tbody) tbody.addEventListener('click', onTableClick);

    const form = $('student-form');
    if (form) form.addEventListener('submit', saveStudent);

    const cancel = $('cancel-btn');
    if (cancel) cancel.addEventListener('click', () => { form.reset(); $('student-id').value = ''; });
});
