export const load = <T>(key: string, fallback: T): T => {
try {
const raw = localStorage.getItem(key);
return raw ? JSON.parse(raw) as T : fallback;
} catch (e) {
console.error('load error', e);
return fallback;
}
};


export const save = (key: string, data: any) => {
try {
localStorage.setItem(key, JSON.stringify(data));
} catch (e) {
console.error('save error', e);
}
};