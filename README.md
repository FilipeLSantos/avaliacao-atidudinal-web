# Avaliação Atitudinal

Sistema web de avaliação atitudinal de estudantes da educação básica, voltado ao acompanhamento de aspectos como responsabilidade, participação, respeito, autonomia, colaboração e convivência.

O sistema propõe uma avaliação qualitativa, sem notas numéricas, considerando quatro perfis: professor, coordenador, estudante e responsável. Neste marco, foram desenvolvidos a modelagem do sistema e uma interface de listagem de estudantes com dados fictícios.

## 📚 Documentação

| Recurso | Descrição | Link |
|---|---|---|
| 🎨 Figma | Design e prototipação | [Acessar](https://www.figma.com/design/ALdF0xTPsmtf9AkniZUB4j/Sem-t%C3%ADtulo?node-id=0-1&t=06Jl2IZAPQ612gOB-1) |
| 📐 UML | Diagrama de classes | [Acessar](public/uml.png) |
| 🗄️ DER | Diagrama entidade-relacionamento | [Acessar](public/der.png) |

## 🛠️ Tech Stack

[![My Skills](https://skillicons.dev/icons?i=nextjs,react,nodejs,ts,html,css,tailwind,figma)](https://skillicons.dev)

- **Front-end:** React e Next.js.
- **Linguagem:** TypeScript.
- **Estilização:** HTML, CSS e Tailwind CSS.
- **Ambiente de execução:** Node.js.
- **Modelagem:** Astah e Draw.io.
- **Prototipação:** Figma.

## 🚀 Como executar

### Requisitos

- Node.js 22 (recomendado).
- npm 10 (recomendado).

### Instalação

```bash
git clone https://github.com/FilipeLSantos/avaliacao-atidudinal-web.git
cd avaliacao-atidudinal-web
npm install
npm run dev
```

Acesse a listagem de estudantes em:

http://localhost:3000/lab/students

Para verificar possíveis erros de tipagem:

```bash
npx tsc --noEmit
```

## 📂 Estrutura do projeto

```text
avaliacao-atidudinal-web/
├── public/
│   ├── uml.png                 # Diagrama de classes
│   └── der.png                 # Modelo relacional
├── src/
│   ├── app/
│   │   ├── lab/
│   │   │   └── students/
│   │   │       └── page.tsx    # Listagem dos estudantes
│   │   ├── page.tsx            # Página inicial
│   │   ├── layout.tsx          # Estrutura das páginas
│   │   └── globals.css         # Estilização global
│   ├── components/
│   │   └── students/
│   │       └── student-card.tsx # Componente do estudante
│   ├── lib/
│   │   └── data/
│   │       ├── index.ts        # Funções de consulta
│   │       └── students.ts     # Dados fictícios
│   └── types/
│       └── domain.ts          # Tipos do domínio
├── package.json               # Dependências e comandos
├── tsconfig.json              # Configuração do TypeScript
└── README.md                  # Documentação
```

## 📋 Artefatos desenvolvidos

### 1. Diagrama de classes (UML)

O diagrama foi desenvolvido com base no protótipo do Marco 1, tendo o estudante como entidade central.

- A classe `TurmaDisciplina` identifica qual professor ministra determinada disciplina em uma turma.
- Um estudante pertence a uma turma e pode possuir vários responsáveis.
- A descrição da observação é opcional para facilitar registros rápidos.
- A autoavaliação foi definida como uma avaliação geral do estudante.
- As solicitações podem ser realizadas por estudantes ou responsáveis.
- Os alertas precoces são previstos como registros gerados automaticamente e acompanhados pela coordenação.

![Diagrama UML](public/uml.png)

### 2. Diagrama entidade-relacionamento (DER)

O DER foi desenvolvido a partir do UML, utilizando tipos de dados do PostgreSQL, identificadores UUID, chaves estrangeiras e timestamps.

A tabela `EstudanteResponsavel` representa o relacionamento muitos para muitos entre estudantes e responsáveis. Foram utilizadas restrições CHECK para limitar valores, UNIQUE para evitar duplicações e índices para auxiliar nas consultas.

A exclusão em cascata foi definida nos vínculos da tabela intermediária.

![Diagrama DER](public/der.png)

### 3. Tipos TypeScript

O arquivo `src/types/domain.ts` representa as entidades do domínio utilizando tipos TypeScript e uniões de literais para as enumerações.

Os identificadores e as datas são representados por strings. Também foi definido o tipo genérico `ActionResult<T>` para representar resultados de operações.

### 4. Dados mock

O arquivo `src/lib/data/students.ts` contém 15 estudantes fictícios, com UUIDs, datas ISO 8601 e os status ATIVO, INATIVO e TRANSFERIDO.

O array foi definido como readonly para evitar alterações indevidas nos dados originais.

### 5. Funções de consulta

O arquivo `src/lib/data/index.ts` contém duas funções assíncronas:

- `listStudents()`: retorna a lista de estudantes.
- `getStudent(id)`: retorna um estudante ou null caso não seja encontrado.

As funções simulam a latência de uma consulta ao banco de dados e retornam cópias dos registros.

### 6. Componente StudentCard

O componente recebe os dados do estudante por props e apresenta seu nome, matrícula e status.

Não realiza consultas internas nem gerencia estados próprios. Utiliza elementos HTML semânticos, atributos de acessibilidade e cores distintas para cada status.

### 7. Páginas de listagem, detalhes e estados especiais

A página `src/app/students/page.tsx` foi reescrita como Server Component assíncrono que consulta diretamente o Supabase via `listStudents()` no servidor e repassa os dados para o Client Component `StudentsListView`, responsável pela busca com debounce (300 ms), filtros por status e cards de resumo quantitativo.

A navegação completa sob `/students` conta com layout compartilhado (`src/app/students/layout.tsx`), página dinâmica de detalhes em `<dl>` (`src/app/students/[studentId]/page.tsx`) com botão de retorno no layout aninhado, estados automáticos de carregamento (`loading.tsx`) e erro (`error.tsx`), redirecionamento da raiz `/` para `/students` e página `404` personalizada (`src/app/not-found.tsx`).

### 8. Estilização e decisões de design

A interface foi estilizada seguindo Tailwind CSS v4 com abordagem CSS-first, sem cores literais ou valores mágicos espalhados no JSX:

- **Tokens de design (`src/app/globals.css`):** todas as cores semânticas, fontes (`Inter`, `Manrope` e `IBM Plex Mono` carregadas via `next/font/google`), espaçamentos e raios de borda são declarados como custom properties mapeadas em `@theme inline`.
- **Paleta e tema claro/escuro:**
  - *Tema claro:* fundo em linho quente (`#f4efe6`), cards em branco-creme (`#faf9f6`), verde pinho/folha (`#163a3a` e `#1e4d36`) para ações primárias e rodapé, e acentos semânticos por status (`Ativo` verde, `Transferido` âmbar e `Inativo` neutro).
  - *Tema escuro:* base preta e grafite (`#070809` e `#111214`) com texto claro (`#f4f6f5` e `#b8c0c6`) e destaques em verde esmeralda (`#2eb872` e `#4ade80`), preservando contraste WCAG AA nos dois temas.
  - A alternância usa o atributo `data-theme` no `<html>` gerenciado por `ThemeProvider` (`src/lib/theme/theme-provider.tsx`), com persistência em `localStorage`, script inline anti-FOUC no `<head>` (`suppressHydrationWarning`) e controle deslizante `Claro | Escuro` (`ThemeToggle`).
- **Componentes e acessibilidade:** utilitário `cn()` (`src/lib/utils/cn.ts`, combinando `clsx` e `tailwind-merge`), componentes com variantes tipadas via CVA (`Button`, `TextField` com `useId`, `aria-describedby`, `aria-invalid` e `role="alert"`, `StatusBadge` e `StudentAvatar`), ícones via `lucide-react`, cabeçalho flutuante com efeito Liquid Glass (`public/vendor/liquid-glass/`), logo próprio (`public/images/logo.svg`), rodapé institucional e indicador `focus-visible` em todos os elementos interativos.
- **Responsividade e breakpoints:** layout mobile-first validado em `375 px` (mobile — grade de 1 coluna nos cards, 2×2 nos resumos e filtros, cabeçalho compacto), `768 px` (`sm:`/`md:` — grade de 2 colunas nos cards e 4 resumos em linha) e `1280 px` (`lg:` — grade de 3 colunas na listagem e distribuição simétrica em 6 colunas na página de detalhes).
- **Deploy em produção (Vercel):** disponível em [https://avaliacao-atitudinal-web.vercel.app](https://avaliacao-atitudinal-web.vercel.app), conectado ao projeto Supabase remoto com as variáveis de ambiente `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` configuradas na Vercel (dados fictícios, sem RLS, apenas para fins didáticos).

## ⚠️ Observações e limitações

Neste marco, o banco de dados foi apenas modelado e a aplicação utiliza dados fictícios.

As funcionalidades de autenticação, cadastro, edição, exclusão, avaliações e geração automática de alertas não foram implementadas nesta etapa.

Os atributos do domínio e os valores das enumerações foram definidos em português para manter a consistência entre os artefatos.

## 👥 Equipe

Todos os participantes atuam de forma colaborativa.

| Integrante | GitHub |
|---|---|
| Stefano Lopes | [Tefo02](https://github.com/Tefo02) |
| RobertAquino | [RobertAquino](https://github.com/RobertAquino) |
| Iago-RR | [Iago-RR](https://github.com/Iago-RR) |
| Filipe Lopes dos Santos | [FilipeLSantos](https://github.com/FilipeLSantos) |

## 🤝 Contribuição

1. Clone o repositório.
2. Crie uma branch com `git checkout -b feature/NOME`.
3. Realize as alterações e faça o commit.
4. Envie a branch e abra um Pull Request.

## 📄 Licença

Este projeto está disponível sob a licença MIT.
