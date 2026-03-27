# 🗄️ Estrutura do Banco de Dados — FinTrack API

Este documento descreve a modelagem de dados utilizada no sistema, incluindo:

- Banco relacional (PostgreSQL)
- Estrutura de logs (MongoDB)
- Relações entre entidades

---

# 🧠 Visão Geral

O sistema utiliza uma abordagem híbrida:

- **PostgreSQL:** armazenamento principal e relacional (dados críticos)
- **MongoDB:** logs, auditoria e eventos (alta performance e flexibilidade)

---

# 🐘 PostgreSQL — Banco Principal

Responsável por armazenar os dados estruturados da aplicação.

## 📦 Domínios principais

- Usuários
- Categorias
- Contas e cartões
- Transações financeiras

---

## 👤 1. Usuários e Categorias

### 🧑 Users

Armazena os dados principais dos usuários.

| Campo           | Tipo        | Descrição |
|-----------------|------------|----------|
| id              | UUID (PK)  | Identificador único |
| name            | string     | Nome do usuário |
| email           | string     | Email único |
| password_hash   | string     | Senha criptografada |
| currency        | string     | Moeda padrão (BRL, USD) |

---

### 🏷️ Categories

Categorias utilizadas para classificar receitas e despesas.

| Campo     | Tipo       | Descrição |
|----------|-----------|----------|
| id       | UUID (PK) | Identificador |
| user_id  | UUID (FK) | Pode ser null (categoria global) |
| name     | string    | Nome da categoria |
| type     | string    | revenue ou expense |

💡 **Regra importante:**
- `user_id = null` → categoria padrão do sistema  
- `user_id != null` → categoria personalizada do usuário

---

## 💳 2. Contas e Cartões

### 🏦 Accounts

Representa contas financeiras do usuário.

| Campo             | Tipo       | Descrição |
|------------------|-----------|----------|
| id               | UUID (PK) | Identificador |
| user_id          | UUID (FK) | Dono da conta |
| institution_name | string    | Nome da instituição |
| type             | string    | saving, current, investment |
| balance          | decimal   | Saldo atual |

---

### 💳 Credit Cards

Cartões vinculados a contas.

| Campo            | Tipo       | Descrição |
|-----------------|-----------|----------|
| id              | UUID (PK) | Identificador |
| user_id         | UUID (FK) | Dono |
| account_id      | UUID (FK) | Conta associada |
| name            | string    | Nome do cartão |
| limit           | decimal   | Limite |
| closing_day     | number    | Dia de fechamento |
| due_day         | number    | Dia de vencimento |
| last_four_digits| string    | Últimos 4 dígitos |

---

## 💸 3. Transações

### 💰 Transactions (Fluxo direto)

Representa movimentações diretas em contas.

| Campo        | Tipo       | Descrição |
|-------------|-----------|----------|
| id          | UUID (PK) | Identificador |
| user_id     | UUID (FK) | Dono |
| account_id  | UUID (FK) | Conta |
| category_id | UUID (FK) | Categoria |
| amount      | decimal   | Valor |
| date        | date      | Data |
| description | string    | Descrição |
| is_confirmed| boolean   | Confirmação |
| type        | string    | inflow / outflow |

---

### 💳 Credit Card Transactions (Parcelado)

Representa compras no cartão, incluindo parcelamentos.

| Campo                  | Tipo       | Descrição |
|------------------------|-----------|----------|
| id                     | UUID (PK) | Identificador |
| user_id                | UUID (FK) | Dono |
| credit_card_id         | UUID (FK) | Cartão |
| category_id            | UUID (FK) | Categoria |
| amount                 | decimal   | Valor da parcela |
| description            | string    | Descrição |
| purchase_date          | date      | Data da compra |
| due_date               | date      | Vencimento |
| installment_number     | number    | Número da parcela |
| total_installment      | number    | Total de parcelas |
| installment_group_id   | UUID      | Identificador do grupo |
| type                   | string    | inflow / outflow |
| is_confirmed           | boolean   | Confirmação |
| status                 | string    | pending, paid, cancelled |

💡 **Regra importante:**
- Parcelas de uma mesma compra compartilham o mesmo `installment_group_id`

---

# 🔗 Relacionamentos

- Um **User** possui:
  - várias **Accounts**
  - vários **Credit Cards**
  - várias **Transactions**
  - várias **Categories**

- Uma **Account** pode ter:
  - várias **Transactions**
  - vários **Credit Cards**

- Um **Credit Card** possui:
  - várias **Credit Card Transactions**

---

# 🍃 MongoDB — Logs e Auditoria

Responsável por armazenar eventos e erros sem impactar o banco relacional.

---

## 📌 Coleção: `events`

Armazena eventos importantes do sistema e comportamento do usuário.

```json
{
  "event": "TRANSACTION_CREATED",
  "userId": "uuid-123",
  "details": { 
    "amount": 150.00, 
    "category": "Lazer",
    "account": "Nubank"
  },
  "timestamp": "2026-03-26T19:00:00Z",
  "metadata": {
    "ip": "192.168.1.1",
    "userAgent": "Browser..."
  }
}
```

---

## ❌ Coleção: `errors`

Armazena erros estruturados da aplicação.

```json
{
  "event": "ERROR",
  "level": "CRITICAL",
  "message": "Connection timeout",
  "path": "/transactions",
  "method": "POST",
  "userId": "uuid-123",
  "stack": "Error: Connection timeout...",
  "timestamp": "2026-03-26T19:05:12Z"
}
```

---

# ⚙️ Decisões Arquiteturais

- Separação entre dados transacionais e logs
- Uso de UUID como chave primária
- Suporte a categorias globais e personalizadas
- Modelagem específica para parcelamento de cartão

---

# 🎯 Objetivo

Essa modelagem foi projetada para:

- Suportar crescimento de dados
- Garantir performance em consultas financeiras
- Facilitar auditoria e rastreabilidade
- Permitir evolução futura (relatórios, IA, etc.)

---
