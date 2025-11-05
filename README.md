# Estagia: Plataforma de Vagas e Qualificação Profissional

**Projeto Full-Stack desenvolvido para a disciplina de Fundamentos da Computação.**

O "Estagia" é uma plataforma web moderna projetada para resolver dois problemas centrais para estudantes e recém-formados: a dificuldade em encontrar vagas de estágio e primeiro emprego, e a necessidade de encontrar cursos de qualificação relevantes.

O projeto funciona como um **agregador de vagas**, consumindo dados de APIs externas e centralizando-os em uma interface limpa, rápida e focada no usuário. Além disso, oferece uma seção de "Capacita+" para indicar cursos e certificações gratuitas.

## Autores

* Gabriel Bandeira Borges
* João Felipe Fernandes Pimentel 
* João Victor Gomes Cendon 
* Renato Fernandes Pimentel 

## Funcionalidades Principais

* **Arquitetura Desacoplada (Headless):** O Back-end (API) é totalmente separado do Front-end (Cliente).
* **Agregador de Vagas:** Scripts de *pipeline* que buscam e salvam vagas de múltiplas fontes de API (Adzuna, Jobicy).
* **Autenticação Completa:** Sistema de Cadastro e Login seguro utilizando JSON Web Tokens (JWT).
* **Funcionalidades de Usuário:**
    * Salvar vagas favoritas.
    * Visualizar uma página pessoal apenas com as vagas salvas.
    * Remover vagas salvas (com atualização da interface em tempo real).
* **Pesquisa Dinâmica:** Endpoint de API (`/api/vagas/?search=...`) que permite ao front-end filtrar o banco de dados por `titulo` e `descricao`.
* **Manutenção de Dados:** Um comando de gerenciamento customizado (`remove_vagas`) para limpar automaticamente o banco de dados de vagas com mais de 30 dias.
* **Qualificação:** Seção "Capacita+" com um *endpoint* dedicado (`/api/cursos/`) para listar cursos de parceiros.
* **Gerenciamento de Estado (Front-end):** A interface reage ao estado de autenticação do usuário (ex: `Navbar` muda de "Entrar" para "Sair") e gerencia os dados da API com `useState` e `useEffect`.

## Arquitetura do Projeto

O projeto é dividido em duas partes principais: `back-end` e `front-end`.

### 1. Fluxo de Interação do Usuário (API RESTful)

Este fluxo descreve como o usuário interage com o sistema. O front-end (React) consome a API (Django) como um cliente.

1.  **Front-end (React)** faz um `POST` para `/api/token/` com `username` e `password`.
2.  **Back-end (Django)** verifica as credenciais e retorna um **Token de Acesso (Access Token)**.
3.  **Front-end** guarda este token no `localStorage` do navegador.
4.  Para acessar uma página protegida (ex: `/api/vagas/salvas/`), o **Front-end** envia o token no cabeçalho `Authorization: Bearer <token>`.
5.  **Back-end** valida o token e retorna os dados *apenas* daquele usuário.

### 2. Fluxo de Ingestão de Dados (Agregador)

Este fluxo descreve como o banco de dados é populado "por trás dos panos", usando comandos de gerenciamento do Django.

1.  **APIs Externas** (Adzuna, Jobicy) expõem dados de vagas.
2.  Um **Comando de Gestão** (ex: `fetch_adzuna.py`) é executado no terminal.
3.  O comando usa a biblioteca `requests` para buscar os dados da API externa.
4.  O script "traduz" os dados (ex: `jobTitle` vira `titulo`) e usa `Vaga.objects.get_or_create()` para salvar a vaga no Banco de Dados local, evitando duplicatas.
5.  O usuário, ao pesquisar no **Front-end (React)**, acessa este banco de dados local, tornando a pesquisa instantânea.

## Stack de Tecnologias

| Área | Tecnologia | Propósito |
| :--- | :--- | :--- |
| **Back-end** | **Python** / **Django** | Estrutura principal, ORM e lógica de negócios. |
| | **Django REST Framework** | Kit de ferramentas para construir a API (Serializers, Views, etc.). |
| | **Simple JWT** | Para autenticação e geração de JSON Web Tokens (JWT). |
| | **django-cors-headers** | Para permitir que o front-end (em `localhost:8080`) acesse o back-end (em `http://127.0.0.1:8000/`). |
| | **python-dotenv** | Para gerenciar chaves de API e segredos (`.env`) de forma segura. |
| | **requests** | Para consumir as APIs de vagas externas. |
| **Front-end** | **React** | Biblioteca principal para construir a interface de usuário. |
| | **TypeScript** | Para adicionar tipagem estática ao JavaScript. |
| | **Vite** | Ferramenta de *build* e servidor de desenvolvimento de alta performance. |
| | **TailwindCSS** | Framework de CSS *utility-first* para o design. |
| | **React Router DOM** | Para gerenciar as rotas/páginas do front-end (ex: `/auth`, `/search`). |
| **Banco de Dados** | **SQLite3** | Banco de dados padrão do Django, utilizado para desenvolvimento. |
| **APIs Externas**| **Adzuna** | Fonte de dados de vagas (requer `apiKey`). |
| | **Jobicy** | Fonte de dados de vagas (pública, sem autenticação). |

---
# Documentação da API (Endpoints Criados)
Todos os *endpoints* estão prefixados com `/api/`.

| Método | Endpoint | Protegido? | Descrição |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/cadastro/` | Não | Cria um novo usuário. Espera `nome_completo`, `email`, `password` e `habilidades`. |
| `POST` | `/api/token/` | Não | Faz login. Espera `username` (que é o email) e `password`. Retorna os tokens `access` e `refresh`. |
| `POST` | `/api/token/refresh/` | Não | Obtém um novo token `access` usando um token `refresh` válido. |
| `GET` | `/api/cursos/` | Não | Retorna a lista de todos os cursos da seção "Capacita+". |
| `GET` | `/api/vagas/` | Não | Retorna a lista de todas as vagas no banco de dados. |
| `GET` | `/api/vagas/?search=...` | Não | Filtra as vagas por `titulo` ou `descricao` contendo o termo de pesquisa. |
| `GET` | `/api/vagas/salvas/` | **Sim** | Retorna *apenas* as vagas que o usuário autenticado salvou. |
| `POST` | `/api/vagas/<id>/salvar/` | **Sim** | Adiciona a vaga (pelo `id`) à lista de salvos do usuário. |
| `DELETE` | `/api/vagas/<id>/remover/` | **Sim** | Remove a vaga (pelo `id`) da lista de salvos do usuário. |