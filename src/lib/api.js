const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const fetchEvents = async () => {
  const res = await fetch(`${API_BASE}/events`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil daftar event');
  return res.json();
};

export const fetchEventById = async (id) => {
  const res = await fetch(`${API_BASE}/events/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil detail event');
  return res.json();
};

export const createEventApi = async (eventData) => {
  const res = await fetch(`${API_BASE}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal membuat event');
  return data;
};

export const updateEventApi = async (id, eventData) => {
  const res = await fetch(`${API_BASE}/events/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal memperbarui event');
  return data;
};

export const deleteEventApi = async (id) => {
  const res = await fetch(`${API_BASE}/events/${id}`, {
    method: 'DELETE'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal menghapus event');
  return data;
};

export const registerVisitorApi = async (registrationData) => {
  const res = await fetch(`${API_BASE}/visitors/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registrationData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal melakukan pendaftaran');
  return data;
};

export const fetchVisitors = async ({ eventId = '', search = '', status = '' } = {}) => {
  const query = new URLSearchParams();
  if (eventId) query.append('eventId', eventId);
  if (search) query.append('search', search);
  if (status) query.append('status', status);

  const res = await fetch(`${API_BASE}/visitors?${query.toString()}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil data visitor');
  return res.json();
};

export const fetchTicketByCode = async (code) => {
  const res = await fetch(`${API_BASE}/visitors/ticket/${code}`, { cache: 'no-store' });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal mengambil data tiket');
  return data;
};

export const processCheckInApi = async (ticketCode) => {
  const res = await fetch(`${API_BASE}/checkin`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ticketCode })
  });
  const data = await res.json();
  return data; // Returns { success, message, reason, data }
};

export const fetchDashboardStats = async () => {
  const res = await fetch(`${API_BASE}/visitors/stats`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Gagal mengambil statistik dashboard');
  return res.json();
};

export const deleteVisitorApi = async (id) => {
  const res = await fetch(`${API_BASE}/visitors/${id}`, {
    method: 'DELETE'
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Gagal menghapus data visitor');
  return data;
};

export const getExportUrl = (eventId = '', format = 'xlsx') => {
  return `${API_BASE}/visitors/export?eventId=${eventId}&format=${format}`;
};
