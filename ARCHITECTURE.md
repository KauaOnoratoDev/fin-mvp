# 🧱 Padrão de Arquitetura — FinTrack API

Este projeto segue uma arquitetura baseada em separação de responsabilidades, inspirada em princípios de **Clean Architecture** e **SOLID**, com o objetivo de garantir escalabilidade, testabilidade e fácil manutenção.

A estrutura principal é dividida em três camadas fundamentais:

---

## 📦 Camadas da Aplicação

### 🔹 Controllers
Responsáveis por lidar com a interface HTTP.

**Responsabilidades:**
- Receber requisições (Request)
- Validar dados de entrada
- Chamar o Service correspondente
- Retornar respostas (Response)

**Regras:**
- Não conter lógica de negócio
- Não acessar diretamente o banco de dados
- Devem ser finos (thin controllers)

---

### 🔹 Services
Responsáveis pela **lógica de negócio da aplicação**.

**Responsabilidades:**
- Executar regras de negócio
- Orquestrar chamadas entre repositórios
- Garantir consistência dos dados

**Regras:**
- Não depender de frameworks (Express, etc.)
- Não conhecer detalhes de implementação externa
- Devem trabalhar com interfaces (contratos)

---

### 🔹 Repositories
Responsáveis pela **persistência de dados**.

**Responsabilidades:**
- Acessar banco de dados
- Executar queries
- Abstrair a origem dos dados (PostgreSQL, MongoDB, etc.)

**Regras:**
- Devem implementar interfaces
- Não conter lógica de negócio
- Apenas operações de dados (CRUD e consultas)

---

## 🔗 Fluxo da Aplicação

O fluxo padrão de execução deve seguir:

```
Controller → Service → Repository
```

**Exemplo:**
1. Controller recebe uma requisição para criar uma transação
2. Controller chama o Service
3. Service valida regras de negócio
4. Service chama o Repository
5. Repository persiste os dados
6. Resposta retorna ao Controller

---

## 🧩 Princípios Aplicados

- **Single Responsibility Principle (SRP):** Cada camada tem uma única responsabilidade
- **Dependency Inversion Principle (DIP):** Services dependem de abstrações, não implementações
- **Baixo acoplamento:** Mudanças em uma camada não impactam diretamente outras

---

## ⚠️ Boas Práticas

- Utilize **DTOs** para entrada e saída de dados
- Evite passar objetos do banco diretamente entre camadas
- Sempre programe contra **interfaces**
- Prefira **injeção de dependência**
- Mantenha os Services independentes de frameworks

---

## 🎯 Objetivo

Esse padrão garante que o sistema seja:
- Fácil de testar
- Fácil de evoluir
- Independente de tecnologia
- Organizado e previsível

---

Siga este padrão ao desenvolver novas funcionalidades para manter a consistência do projeto.
