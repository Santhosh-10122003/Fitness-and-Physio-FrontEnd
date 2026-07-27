import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081";

export interface Therapist {
  id: string;
  firstName: string;
  qualification: string;
  specialization?: string;
  experience?: number;
 rating?: number;
  bio?: string;
  photo?: string;
  availableDays?: string[];
}

export interface AppointmentRequest {
  name: string;
  age: string;
  gender: string;
  mobile: string;
  email: string;
  service: string;
  therapistId: number;
  appointmentDate: string;
  appointmentTime: string;
  symptoms: string;
  notes: string;
}

export interface ContactUs{
  name:string,
  email:string,
  message:string
}





export async function registerWithEmail(name: string, email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await response.json(); // Read response body ONCE

  if (!response.ok) {
    throw new Error(data.message || "Unable to create account");
  }

  // Store JWT token (auto-login after registration)
  localStorage.setItem("authToken", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
}

export async function loginWithEmail(email: string, password: string) {
  const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json(); // Read response body ONCE

  if (!response.ok) {
    throw new Error(data.message || "Invalid email or password");
  }

  localStorage.setItem("authToken", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
}

export function logout() {
  localStorage.removeItem("authToken");
  localStorage.removeItem("user");
}

export function getAuthToken() {
  return localStorage.getItem("authToken");
}

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}



export async function therapistData(): Promise<Therapist[]> {
  const response = await axios.get<Therapist[]>(`${API_BASE_URL}/api/therapists`);
  return response.data;
}


export async function bookAppointment(data: AppointmentRequest) {
  const response = await axios.post(
    `${API_BASE_URL}/api/appointments`,
    data
  );

  console.log(response.data)

  return response.data;
}


export async function contactUs(data:ContactUs){
  const response = await axios.post(
    `${API_BASE_URL}/api/contactus`,
    data
  );

  return response.data
}