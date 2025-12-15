const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

async function request(path, options = {}) {
	const url = `${API_URL}${path}`;
	const opts = {
		...options,
		headers: { "Content-Type": "application/json", ...(options.headers || {}) },
	};

	const res = await fetch(url, opts);
	const body = await res.json().catch(() => null);

	return { ok: res.ok, status: res.status, body };
}

export async function apiLogin(email, password) {
	return request("/api/auth/login", {
		method: "POST",
		body: JSON.stringify({ correo: email, contrasena: password }),
	});
}

export async function apiRegister(name, email, password) {
	return request("/api/auth/register", {
		method: "POST",
		body: JSON.stringify({ nombre: name, correo: email, contrasena: password }),
	});
}

export async function apiVerify(token) {
	return request("/api/auth/verify", {
		method: "POST",
		body: JSON.stringify({ token }),
	});
}

export function setToken(token) {
	if (token) localStorage.setItem("vetasoft_token", token);
}

export function getToken() {
	return localStorage.getItem("vetasoft_token");
}

export function removeToken() {
	localStorage.removeItem("vetasoft_token");
}

export function authHeader() {
	const t = getToken();
	return t ? { Authorization: `Bearer ${t}` } : {};
}

// Recursos adicionales
export async function fetchAnimales(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/animales${qs ? `?${qs}` : ""}`, {
		method: "GET",
		headers: authHeader(),
	});
}

export async function createAnimal(payload) {
	return request(`/api/animales`, {
		method: "POST",
		headers: authHeader(),
		body: JSON.stringify(payload),
	});
}

export async function updateAnimal(id, payload) {
	return request(`/api/animales/${id}`, {
		method: "PUT",
		headers: authHeader(),
		body: JSON.stringify(payload),
	});
}

export async function deleteAnimal(id) {
	return request(`/api/animales/${id}`, {
		method: "DELETE",
		headers: authHeader(),
	});
}

export async function fetchCitas(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/citas${qs ? `?${qs}` : ""}`, {
		method: "GET",
		headers: authHeader(),
	});
}

export async function createCita(payload) {
	return request(`/api/citas`, { method: "POST", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function updateCita(id, payload) {
	return request(`/api/citas/${id}`, { method: "PUT", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function deleteCita(id) {
	return request(`/api/citas/${id}`, { method: "DELETE", headers: authHeader() });
}

export async function fetchDonaciones(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/donaciones${qs ? `?${qs}` : ""}`, {
		method: "GET",
		headers: authHeader(),
	});
}

export async function createDonacion(payload) {
	return request(`/api/donaciones`, { method: "POST", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function updateDonacion(id, payload) {
	return request(`/api/donaciones/${id}`, { method: "PUT", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function deleteDonacion(id) {
	return request(`/api/donaciones/${id}`, { method: "DELETE", headers: authHeader() });
}

export async function fetchHistorialMedico(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/historial-medico${qs ? `?${qs}` : ""}`, {
		method: "GET",
		headers: authHeader(),
	});
}

export async function createHistorial(payload) {
	return request(`/api/historial-medico`, { method: "POST", headers: authHeader(), body: JSON.stringify(payload) });
}

// Campañas / fines de donación
export async function fetchCampanas(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/campanas${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

// Solicitudes de adopción
export async function fetchSolicitudes(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/solicitudes-adopcion${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function createSolicitud(payload) {
	return request(`/api/solicitudes-adopcion`, { method: "POST", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function updateSolicitud(id, payload) {
	return request(`/api/solicitudes-adopcion/${id}`, { method: "PUT", headers: authHeader(), body: JSON.stringify(payload) });
}

export async function deleteSolicitud(id) {
	return request(`/api/solicitudes-adopcion/${id}`, { method: "DELETE", headers: authHeader() });
}

// Catálogos adicionales
export async function fetchEstadosAdopcion(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/catalogos/estados-adopcion${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

// Catálogos y auxiliares
export async function fetchClientes(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/clientes${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function fetchEspecies(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/especies${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function fetchRazas(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/razas${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function fetchVeterinarios(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/veterinarios${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function fetchEstadoCitas(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/catalogos/estado-citas${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export async function fetchTipoConsulta(params = {}) {
	const qs = new URLSearchParams(params).toString();
	return request(`/api/catalogos/tipo-consulta${qs ? `?${qs}` : ""}`, { method: "GET", headers: authHeader() });
}

export default {
	apiLogin,
	apiRegister,
	apiVerify,
	setToken,
	getToken,
	removeToken,
	authHeader,
	fetchAnimales,
	createAnimal,
	updateAnimal,
	deleteAnimal,
	fetchCitas,
	createCita,
	updateCita,
	deleteCita,
	fetchDonaciones,
	createDonacion,
	updateDonacion,
	deleteDonacion,
	fetchHistorialMedico,
	createHistorial,
	fetchClientes,
	fetchEspecies,
	fetchRazas,
	fetchVeterinarios,
	fetchEstadoCitas,
	fetchTipoConsulta,
};
