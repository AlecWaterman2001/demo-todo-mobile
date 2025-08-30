let BASE = null;
function getBase() {
if (BASE) return BASE;
try {
const Constants = require("expo-constants").default;
const env = Constants.expoConfig?.extra ?? {};
const override = process.env.API_BASE_URL || env.API_BASE_URL;
if (override) {
BASE = override.endsWith("/todos") ? override : `${override.replace(/\/+$, "")}/todos`;
return BASE;
}
const hostUri = Constants.expoConfig?.hostUri;
if (hostUri) {
const host = hostUri.split(":")[0];
BASE = `http://${host}:5000/todos`;
return BASE;
}
} catch {}
BASE = "http://127.0.0.1:5000/todos";
return BASE;
}


async function handle(res) {
if (!res.ok) {
const text = await res.text().catch(() => "");
throw new Error(`${res.status} ${text || res.statusText}`);
}
return res.json();
}


export async function fetchTodos() {
const res = await fetch(getBase());
return handle(res);
}


export async function addTodo(text) {
const res = await fetch(getBase(), {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ text })
});
return handle(res);
}


export async function toggleTodo(id) {
const res = await fetch(`${getBase()}/${id}`, { method: "PUT" });
return handle(res);
}


export async function deleteTodo(id) {
const res = await fetch(`${getBase()}/${id}`, { method: "DELETE" });
return handle(res);
}