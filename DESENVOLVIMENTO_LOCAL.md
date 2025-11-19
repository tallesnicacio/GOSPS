# Guia de Desenvolvimento Local - GOSPS (BizFlow Pro)

> Guia completo para configurar e executar o ambiente de desenvolvimento local

## 📋 Índice

1. [Requisitos](#requisitos)
2. [Setup Rápido](#setup-rápido)
3. [Configuração Manual](#configuração-manual)
4. [Serviços Disponíveis](#serviços-disponíveis)
5. [Scripts Úteis](#scripts-úteis)
6. [Desenvolvimento](#desenvolvimento)
7. [Troubleshooting](#troubleshooting)
8. [Próximos Passos](#próximos-passos)

---

## 🔧 Requisitos

### Software Necessário

| Software | Versão Mínima | Propósito |
|----------|---------------|-----------|
| **Python** | 3.9+ | Scripts de extração e backend |
| **Docker** | 20.10+ | Containers de infraestrutura |
| **Docker Compose** | 2.0+ | Orquestração de containers |
| **Git** | 2.30+ | Controle de versão (opcional) |

### Recursos de Hardware Recomendados

- **CPU:** 4 cores ou mais
- **RAM:** 8GB mínimo, 16GB recomendado
- **Disco:** 20GB de espaço livre

### Sistema Operacional

- ✅ Linux (Ubuntu 20.04+, Debian, Fedora)
- ✅ macOS (10.15+)
- ✅ Windows (com WSL2)

---

## 🚀 Setup Rápido

### Opção 1: Script Automático (Recomendado)

```bash
# Clone o repositório (se ainda não fez)
git clone https://github.com/tallesnicacio/GOSPS.git
cd GOSPS

# Execute o script de setup
./setup.sh --auto
```

O script irá:
1. ✅ Verificar todos os requisitos
2. ✅ Criar arquivo `.env` a partir de `.env.example`
3. ✅ Criar ambiente virtual Python
4. ✅ Instalar dependências Python
5. ✅ Iniciar containers Docker
6. ✅ Verificar conectividade dos serviços

### Opção 2: Script Interativo

```bash
./setup.sh
```

Escolha as opções que deseja executar através do menu interativo.

---

## ⚙️ Configuração Manual

Se preferir configurar manualmente ou entender cada passo:

### 1. Criar Ambiente Virtual Python

```bash
# Criar ambiente virtual
python3 -m venv venv

# Ativar ambiente virtual
# No Linux/macOS:
source venv/bin/activate

# No Windows:
venv\Scripts\activate

# Atualizar pip
pip install --upgrade pip

# Instalar dependências
pip install -r requirements.txt
```

### 2. Configurar Variáveis de Ambiente

```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar com suas configurações
nano .env  # ou vim, code, etc.
```

**Importante:** Edite `.env` para adicionar suas chaves de API (OpenAI, Twilio, etc.)

### 3. Iniciar Infraestrutura Docker

```bash
# Iniciar todos os serviços
docker-compose up -d

# Verificar status
docker-compose ps

# Ver logs
docker-compose logs -f
```

### 4. Verificar Conectividade

```bash
# PostgreSQL
docker exec gosps_postgres pg_isready -U gosps_user

# Redis
docker exec gosps_redis redis-cli -a redis_password_dev ping
```

---

## 🎯 Serviços Disponíveis

Após executar o setup, os seguintes serviços estarão disponíveis:

### Banco de Dados e Cache

| Serviço | URL | Credenciais | Descrição |
|---------|-----|-------------|-----------|
| **PostgreSQL** | `localhost:5432` | user: `gosps_user`<br>pass: `gosps_password_dev`<br>db: `gosps_dev` | Banco de dados principal |
| **Redis** | `localhost:6379` | pass: `redis_password_dev` | Cache e sessões |
| **Elasticsearch** | `http://localhost:9200` | - | Busca avançada (opcional) |

### Message Queue

| Serviço | URL | Credenciais | Descrição |
|---------|-----|-------------|-----------|
| **RabbitMQ** | `localhost:5672` | user: `gosps`<br>pass: `rabbitmq_password_dev` | Message broker |
| **RabbitMQ Admin** | `http://localhost:15672` | user: `gosps`<br>pass: `rabbitmq_password_dev` | Interface web de gerenciamento |

### Ferramentas de Desenvolvimento

| Serviço | URL | Credenciais | Descrição |
|---------|-----|-------------|-----------|
| **pgAdmin** | `http://localhost:5050` | email: `admin@gosps.local`<br>pass: `admin` | Interface web para PostgreSQL |
| **MailHog** | `http://localhost:8025` | - | Servidor SMTP de desenvolvimento |

---

## 📝 Scripts Úteis

### Scripts Python do Projeto

#### 1. Extração da Base de Conhecimento GoHighLevel

```bash
# Ativar ambiente virtual
source venv/bin/activate

# Executar extração
python3 extract_kb.py
```

**O que faz:**
- Faz scraping do site help.gohighlevel.com
- Extrai 1.439 artigos em 185 categorias
- Salva em `kb_data/knowledge_base.json`
- Tempo estimado: 15-20 minutos

#### 2. Estruturar Dados para RAG

```bash
python3 structure_for_rag.py
```

**O que faz:**
- Processa `kb_data/knowledge_base.json`
- Gera múltiplos formatos:
  - `rag_output/knowledge_base.jsonl` - Formato JSONL
  - `rag_output/knowledge_base_chunked.json` - Chunks de ~500 palavras
  - `rag_output/knowledge_base.csv` - Formato CSV
  - `rag_output/index_by_category.json` - Índice hierárquico
  - `rag_output/markdown_docs/` - 185 arquivos markdown

#### 3. Extrair Features do SPS

```bash
python3 extract_sps_features.py
```

**O que faz:**
- Processa PDF do Stone Profits System
- Extrai funcionalidades com IA
- Salva em `sps_features_raw.json`

### Docker Commands

```bash
# Parar todos os containers
docker-compose down

# Parar e remover volumes (limpa dados)
docker-compose down -v

# Reiniciar um serviço específico
docker-compose restart postgres

# Ver logs de um serviço
docker-compose logs -f postgres

# Executar comando no container
docker exec -it gosps_postgres psql -U gosps_user -d gosps_dev

# Abrir shell no container
docker exec -it gosps_postgres bash
```

### Comandos de Banco de Dados

```bash
# Conectar ao PostgreSQL via psql
docker exec -it gosps_postgres psql -U gosps_user -d gosps_dev

# Backup do banco
docker exec gosps_postgres pg_dump -U gosps_user gosps_dev > backup.sql

# Restaurar backup
docker exec -i gosps_postgres psql -U gosps_user -d gosps_dev < backup.sql

# Ver tabelas
docker exec gosps_postgres psql -U gosps_user -d gosps_dev -c "\dt gosps.*"
```

---

## 💻 Desenvolvimento

### Estrutura de Diretórios

```
GOSPS/
├── venv/                       # Ambiente virtual Python (gitignored)
├── kb_data/                    # Dados extraídos (gitignored)
│   ├── knowledge_base.json
│   └── stats.json
├── rag_output/                 # Dados estruturados
│   ├── knowledge_base.jsonl
│   ├── knowledge_base_chunked.json
│   ├── knowledge_base.csv
│   ├── index_by_category.json
│   └── markdown_docs/
├── scripts/                    # Scripts auxiliares
│   └── init-db.sql
├── logs/                       # Logs da aplicação (gitignored)
├── uploads/                    # Arquivos enviados (gitignored)
├── .env                        # Variáveis de ambiente (gitignored)
├── .env.example               # Template de configuração
├── docker-compose.yml         # Definição dos serviços
├── requirements.txt           # Dependências Python
├── setup.sh                   # Script de setup
└── README.md                  # Documentação principal
```

### Workflow de Desenvolvimento

#### 1. Antes de Começar

```bash
# Ativar ambiente virtual
source venv/bin/activate

# Verificar se serviços estão rodando
docker-compose ps

# Se não estiverem, iniciar
docker-compose up -d
```

#### 2. Durante o Desenvolvimento

```bash
# Executar testes (quando implementados)
pytest

# Verificar qualidade do código
black .
flake8 .
mypy .

# Ver logs em tempo real
docker-compose logs -f
```

#### 3. Ao Finalizar

```bash
# Commitar mudanças
git add .
git commit -m "feat: descrição da feature"
git push origin sua-branch

# Parar serviços (opcional)
docker-compose down
```

### Testando a Infraestrutura

#### Teste de Conexão PostgreSQL

```python
import psycopg2
from dotenv import load_dotenv
import os

load_dotenv()

conn = psycopg2.connect(os.getenv('DATABASE_URL'))
cur = conn.cursor()
cur.execute('SELECT version();')
print(cur.fetchone())
conn.close()
```

#### Teste de Conexão Redis

```python
import redis
from dotenv import load_dotenv
import os

load_dotenv()

r = redis.from_url(os.getenv('REDIS_URL'))
r.set('test', 'Hello Redis!')
print(r.get('test'))
```

---

## 🔍 Troubleshooting

### Problema: Docker não inicia

**Sintomas:**
```
ERROR: Couldn't connect to Docker daemon
```

**Solução:**
```bash
# Verificar se Docker está rodando
sudo systemctl status docker

# Iniciar Docker
sudo systemctl start docker

# Adicionar usuário ao grupo docker (Linux)
sudo usermod -aG docker $USER
newgrp docker
```

### Problema: Porta já em uso

**Sintomas:**
```
Error starting userland proxy: listen tcp 0.0.0.0:5432: bind: address already in use
```

**Solução:**
```bash
# Identificar processo usando a porta
sudo lsof -i :5432

# Parar o processo ou mudar a porta no .env
# Editar .env:
POSTGRES_PORT=5433
```

### Problema: Container não fica healthy

**Sintomas:**
```
gosps_postgres is unhealthy
```

**Solução:**
```bash
# Ver logs do container
docker-compose logs postgres

# Reiniciar container
docker-compose restart postgres

# Recriar container do zero
docker-compose down
docker-compose up -d postgres
```

### Problema: Dependências Python não instalam

**Sintomas:**
```
ERROR: Could not find a version that satisfies the requirement...
```

**Solução:**
```bash
# Atualizar pip
pip install --upgrade pip

# Limpar cache
pip cache purge

# Instalar novamente
pip install -r requirements.txt

# Se ainda falhar, instalar individualmente
pip install requests beautifulsoup4 lxml
```

### Problema: Script de extração falha

**Sintomas:**
```
ConnectionError: Max retries exceeded
```

**Solução:**
1. Verificar conexão com internet
2. Aumentar delay entre requisições em `extract_kb.py`
3. Verificar se o site está acessível

### Problema: Sem espaço em disco

**Sintomas:**
```
ERROR: No space left on device
```

**Solução:**
```bash
# Limpar containers não utilizados
docker system prune -a

# Limpar volumes não utilizados
docker volume prune

# Verificar espaço
df -h
```

---

## 🎓 Próximos Passos

### Para Explorar os Dados

```bash
# 1. Ativar ambiente virtual
source venv/bin/activate

# 2. Explorar base GoHighLevel
python3
>>> import json
>>> with open('rag_output/knowledge_base.jsonl', 'r') as f:
...     docs = [json.loads(line) for line in f]
>>> len(docs)
>>> docs[0].keys()

# 3. Explorar features SPS
>>> with open('sps_features_raw.json', 'r') as f:
...     sps = json.load(f)
```

### Para Desenvolver Backend (Futuro)

```bash
# 1. Criar estrutura FastAPI
mkdir -p backend/app/{api,core,models,schemas,services}

# 2. Criar arquivo main.py
touch backend/app/main.py

# 3. Executar API
uvicorn backend.app.main:app --reload --port 8000
```

### Para Desenvolver Frontend (Futuro)

```bash
# 1. Criar projeto Next.js
npx create-next-app@latest frontend

# 2. Instalar dependências
cd frontend
npm install

# 3. Executar dev server
npm run dev
```

### Para Implementar RAG

```python
# Exemplo com ChromaDB
import chromadb
import json

# Criar cliente
client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_or_create_collection("gohighlevel")

# Adicionar documentos
with open('rag_output/knowledge_base.jsonl', 'r') as f:
    for line in f:
        doc = json.loads(line)
        collection.add(
            documents=[doc['content']],
            metadatas=[{'title': doc['title'], 'category': doc['category']}],
            ids=[doc['id']]
        )

# Fazer busca
results = collection.query(
    query_texts=["how to create a workflow?"],
    n_results=5
)
```

---

## 📚 Recursos Adicionais

### Documentação do Projeto

- **[README.md](./README.md)** - Visão geral do projeto
- **[CLAUDE.md](./CLAUDE.md)** - Guia para Claude Code
- **[PLANO_CRM_ERP_UNIFICADO.md](./PLANO_CRM_ERP_UNIFICADO.md)** - Plano completo de desenvolvimento
- **[SPS_Complete_Features_List.md](./SPS_Complete_Features_List.md)** - Lista de funcionalidades SPS

### Documentação Externa

- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Redis Docs](https://redis.io/docs/)
- [Docker Docs](https://docs.docker.com/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [React Docs](https://react.dev/)

### Ferramentas Úteis

- **[pgAdmin](https://www.pgadmin.org/)** - Cliente PostgreSQL
- **[RedisInsight](https://redis.com/redis-enterprise/redis-insight/)** - Cliente Redis
- **[Postman](https://www.postman.com/)** - Testar APIs
- **[DBeaver](https://dbeaver.io/)** - Cliente universal de banco de dados

---

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Fork o repositório
2. Crie uma branch (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'feat: add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique a seção [Troubleshooting](#troubleshooting)
2. Consulte a [documentação do projeto](./README.md)
3. Abra uma issue no GitHub
4. Entre em contato com a equipe

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](LICENSE) para mais detalhes.

---

**Última atualização:** 19 de Novembro de 2025
**Versão:** 1.0
