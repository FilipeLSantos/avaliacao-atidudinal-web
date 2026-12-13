const IDS_COM_FOTO = new Set<string>([
  "a1b2c3d4-0001-4a1b-8c2d-000000000001",
  "a1b2c3d4-0002-4a1b-8c2d-000000000002",
  "a1b2c3d4-0003-4a1b-8c2d-000000000003",
  "a1b2c3d4-0004-4a1b-8c2d-000000000004",
  "a1b2c3d4-0005-4a1b-8c2d-000000000005",
  "a1b2c3d4-0006-4a1b-8c2d-000000000006",
  "a1b2c3d4-0007-4a1b-8c2d-000000000007",
  "a1b2c3d4-0008-4a1b-8c2d-000000000008",
  "a1b2c3d4-0009-4a1b-8c2d-000000000009",
  "a1b2c3d4-0010-4a1b-8c2d-000000000010",
  "a1b2c3d4-0011-4a1b-8c2d-000000000011",
  "a1b2c3d4-0012-4a1b-8c2d-000000000012",
  "a1b2c3d4-0013-4a1b-8c2d-000000000013",
  "a1b2c3d4-0014-4a1b-8c2d-000000000014",
  "a1b2c3d4-0015-4a1b-8c2d-000000000015",
]);

const LISTA_IDS_FALLBACK = Array.from(IDS_COM_FOTO);

function gerarHash(texto: string): number {
  let h = 0;
  for (let i = 0; i < texto.length; i += 1) {
    h = (h * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function obterAvatarEstudante(id: string, matricula: string): string {
  if (IDS_COM_FOTO.has(id)) {
    return `/images/students/${id}.jpg`;
  }

  const indice = gerarHash(id || matricula) % LISTA_IDS_FALLBACK.length;
  return `/images/students/${LISTA_IDS_FALLBACK[indice]}.jpg`;
}
