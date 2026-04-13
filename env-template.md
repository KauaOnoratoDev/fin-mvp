# Documentação de Configuração (.env)

Este projeto utiliza variáveis de ambiente para gerenciar configurações dependendo do ambiente de execução. Utilize o template abaixo para criar o seu arquivo `.env` na raiz do projeto.

## Template (`.env-template`)

```env
# URL de conexão com o banco de dados (ex: postgresql://user:password@localhost:5432/dbname)
DATABASE_URL=

# Porta em que o servidor será executado (padrão: 3000)
PORT=3000

# Define se a stack de erro deve ser exibida na resposta (true/false)
SHOW_STACK=false

# Habilita o log detalhado de erros no console (true/false)
LOG_ERROR=true

# Ambiente de execução (development, production, test)
NODE_ENV=development
