import api, { setAuthToken } from './api';

const register = (payload) => api.post('/auth/register', payload);
const login = (payload) => api.post('/auth/login', payload);
const me = () => api.get('/auth/me');
const setToken = (token) => setAuthToken(token);

export default { register, login, me, setToken };
