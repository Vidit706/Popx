export const USERS_KEY = 'px_users';
export const SESSION_KEY = 'px_session';

export const getUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
  catch { return []; }
};

export const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const addUser = (user) => {
  const users = getUsers();
  if (users.find(u => u.email === user.email)) {
    return { ok: false, message: 'User already exists' };
  }
  users.push(user);
  saveUsers(users);
  return { ok: true };
};

export const login = ({ email, password }) => {
  const users = getUsers();
  const found = users.find(u => u.email === email && u.password === password);
  if (!found) return { ok: false, message: 'Invalid credentials' };
  localStorage.setItem(SESSION_KEY, JSON.stringify(found));
  return { ok: true, user: found };
};

export const logout = () => localStorage.removeItem(SESSION_KEY);

export const getSession = () => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)) || null; }
  catch { return null; }
};
