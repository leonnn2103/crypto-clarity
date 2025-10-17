import axios from 'axios';
import { API_BASE } from '../config';
import { auth } from '../lib/firebase';

export async function apiClient() {
  const token = await auth.currentUser?.getIdToken();
  return axios.create({
    baseURL: API_BASE,
    headers: token ? { Authorization: Bearer  } : {},
  });
}
