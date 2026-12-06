import type { StatusEstudante, Student } from "@/types/domain";
import type { Tables } from "@/types/database.types";
import { createClient } from "@/lib/supabase/server";

type EstudanteRow = Tables<"estudante">;

function mapRowToStudent(row: EstudanteRow): Student {
  return {
    id: row.id,
    nome: row.nome,
    matricula: row.matricula,
    dataNascimento: row.data_nascimento,
    status: row.status_estudante as StatusEstudante,
    turmaId: row.turma_id,
    criadoEm: row.criado_em,
    atualizadoEm: row.atualiza_em,
  };
}

export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("estudante")
    .select("*")
    .order("nome", { ascending: true });

  if (error) {
    throw new Error(`Erro ao listar estudantes: ${error.message}`);
  }

  return (data ?? []).map(mapRowToStudent);
}

export async function getStudent(id: string): Promise<Student | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("estudante")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw new Error(`Erro ao buscar estudante: ${error.message}`);
  }

  return data ? mapRowToStudent(data) : null;
}