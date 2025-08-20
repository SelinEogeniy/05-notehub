import axios, { AxiosInstance, AxiosResponse } from "axios";
import { Note, NoteTag } from "../types/note";

const BASE_URL = "https://notehub-public.goit.study/api/notes";
const token = import.meta.env.VITE_NOTEHUB_TOKEN as string;

const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
});

// ---- Інтерфейси HTTP (по ТЗ — у services)
export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[]; // ПІД ТВІЙ РЕСПОНЗ
  totalPages: number; // ПІД ТВІЙ РЕСПОНЗ
}

export interface CreateNoteParams {
  title: string;
  content: string;
  tag: NoteTag;
}

export type DeleteNoteResponse = Note;

// ---- Запити
export async function fetchNotes(
  params: FetchNotesParams
): Promise<FetchNotesResponse> {
  const res: AxiosResponse<FetchNotesResponse> = await api.get("", { params });
  return res.data;
}

export async function createNote(payload: CreateNoteParams): Promise<Note> {
  const res: AxiosResponse<Note> = await api.post("", payload);
  return res.data;
}

export async function deleteNote(id: string): Promise<DeleteNoteResponse> {
  const res: AxiosResponse<DeleteNoteResponse> = await api.delete(`/${id}`);
  return res.data;
}
