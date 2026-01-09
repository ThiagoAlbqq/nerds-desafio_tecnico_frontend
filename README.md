# 🚀 Desafio Técnico NERDS 2026 - Gestão de Membros

## 🛠️ Tecnologias Utilizadas

* **Vue.js 3 (Composition API):** Framework principal utilizado para a construção da interface reativa e componentes.
* **Vite:** Ferramenta de build de próxima geração para um desenvolvimento rápido e otimizado.
* **Tailwind CSS v4:** Framework CSS utilitário para estilização rápida, responsiva e suporte nativo a temas.
* **JavaScript (ES6+):** Lógica de manipulação de estado e validações.

## ✨ Funcionalidades Principais

* **Cadastro com Validação em Tempo Real:**
* **Nome:** Campo obrigatório.
* **Matrícula:** Validação estritamente numérica (máximo 6 dígitos).
* **E-mail:** Validação de formato institucional.

* **Listagem Reativa:** Atualização instantânea da lista ao cadastrar novos membros sem necessidade de *refresh*.
* **Busca Inteligente:** Filtro dinâmico por nome ou matrícula que reage a cada tecla digitada.
* **Modo Escuro (Dark Mode):** Alternância de tema com persistência automática no `localStorage`.
* **Design Responsivo:** Layout adaptável para dispositivos móveis, tablets e desktops (Grid & Flexbox).

## 📂 Estrutura do Projeto

Para garantir a escalabilidade e organização (Clean Code), o projeto foi dividido em:

* `src/components/`: Componentes visuais isolados (`MemberForm.vue` e `MemberList.vue`).
* `src/composables/`: Lógica de negócio e estado global extraídos para funções reutilizáveis (`useMembers.js` e `useTheme.js`).
* `src/App.vue`: Orquestrador principal do layout responsivo.

## 🚀 Como Executar o Projeto

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

1. **Clone o repositório:**
```bash
git clone https://github.com/ThiagoAlbqq/nerds-desafio_tecnico_frontend.git
cd nerds-frontend

```


2. **Instale as dependências:**
```bash
npm install

```


3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev

```


4. **Acesse a aplicação:**
Abra o navegador no endereço indicado pelo terminal (geralmente `http://localhost:5173`).