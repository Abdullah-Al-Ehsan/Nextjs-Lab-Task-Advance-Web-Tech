
import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:4000" });


export function unwrap<T>(body: T | { data: T }): T {
  if (body && typeof body === "object" && "data" in body) return body.data;
  return body as T;
}

export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message;
    if (message) return [message];
    return [error.message];
  }
  return ["Something went wrong"];
}