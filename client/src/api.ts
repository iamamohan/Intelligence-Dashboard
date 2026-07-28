import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API = axios.create({ baseURL: `${API_URL}/api` });

export const createConversation = async (data: { client_name: string, transcript: string }) => {
  const res = await API.post('/conversations', data);
  return res.data;
};

export const uploadConversation = async (formData: FormData) => {
  const res = await API.post('/conversations/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
};

export const analyzeConversation = async (id: string) => {
  const res = await API.post(`/conversations/${id}/analyze`);
  return res.data;
};

export const getReport = async (id: string) => {
  const res = await API.get(`/reports/${id}`);
  return res.data;
};

export const updateFinding = async (reportId: string, findingKey: string, payload: any) => {
  const res = await API.patch(`/reports/${reportId}/findings/${findingKey}`, payload);
  return res.data;
};
