import type { Student } from "@/types/domain";
import { MOCK_STUDENTS } from "./students";

function delay (ms: number): Promise<void> {
  return new Promise((resolve => setTimeout((resolve, ms));
} 

export async function listStudents(): Promise<Student[]> {
  await delay(700);
  return MOCK_STUDENTS.map((student) => ({ ...student }));
}

export async function getStudent(id: string): Promise<Student | null> {
  await delay(550);
  const found = MOCK_STUDENTS.find((student) => student.id === id);
  return found ? { ...found } : null;
}
