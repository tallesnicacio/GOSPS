# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão Geral do Projeto

Este repositório contém scripts e dados para extrair e estruturar a base de conhecimento do GoHighLevel para sistemas RAG (Retrieval-Augmented Generation). O projeto consiste em:

- **Ferramentas de web scraping** para extrair documentação de help.gohighlevel.com
- **Scripts de estruturação de dados** para formatar conteúdo para sistemas RAG
- **Base de conhecimento estruturada** com 1.439 artigos em 185 categorias

## Comandos Principais

### Extração de Dados
```bash
# Extrair base de conhecimento do site GoHighLevel
python3 extract_kb.py
```

Este script:
- Faz scraping de help.gohighlevel.com/support/solutions
- Extrai todas as categorias e artigos
- Salva dados brutos em `kb_data/knowledge_base.json`
- Inclui lógica de retry e rate limiting (delay de 0.5s entre requisições)

### Estruturação de Dados
```bash
# Converter dados brutos para formatos otimizados para RAG
python3 structure_for_rag.py
```

Este script processa `kb_data/knowledge_base.json` e gera:
- `rag_output/knowledge_base.jsonl` - Um documento por linha (formato JSONL)
- `rag_output/knowledge_base_chunked.json` - Texto dividido em chunks de ~500 palavras
- `rag_output/knowledge_base.csv` - Formato tabular para análise de dados
- `rag_output/index_by_category.json` - Índice hierárquico por categoria
- `rag_output/markdown_docs/` - 185 arquivos markdown organizados por categoria

### Trabalhando com Dados Arquivados
```bash
# Extrair a base de conhecimento pré-construída
tar -xzf gohighlevel_kb_para_rag.tar.gz

# Explorar os dados
cd rag_output/
ls -lh  # Ver todos os formatos disponíveis
```

## Arquitetura

### Pipeline de Extração de Dados

1. **GoHighLevelKBExtractor** (`extract_kb.py`):
   - `extract_categories()` - Descobre todas as categorias de documentação
   - `extract_articles_from_category()` - Encontra URLs de artigos dentro de cada categoria
   - `extract_article_content()` - Extrai conteúdo completo do artigo e metadados
   - `extract_all()` - Orquestra extração completa com acompanhamento de progresso

2. **RAGStructurer** (`structure_for_rag.py`):
   - `create_jsonl()` - Gera formato JSONL amigável para streaming
   - `create_chunked_json()` - Divide conteúdo para modelos de embedding com limites de tokens
   - `create_csv()` - Cria formato compatível com bancos de dados
   - `create_markdown_docs()` - Produz documentação legível por humanos por categoria
   - `create_index_by_category()` - Constrói estrutura de navegação hierárquica

### Estrutura de Dados

Cada artigo na base de conhecimento contém:
- `id` - Identificador único do artigo (extraído da URL)
- `title` - Título do artigo
- `category` - Nome da categoria com contagem de artigos (ex: "Workflow Builder (59)")
- `content` - Conteúdo de texto completo (limpo e normalizado)
- `url` - URL original da documentação GoHighLevel
- `metadata` - Informações adicionais (category_description, word_count)

Formato em chunks adiciona:
- `chunk_id` - Identificador único global do chunk
- `chunk_index` - Posição dentro do artigo pai
- `chunk_text` - Segmento de ~500 palavras do conteúdo

## Padrões de Integração RAG

### Padrão ChromaDB
```python
import chromadb
import json

client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_or_create_collection("gohighlevel")

with open('rag_output/knowledge_base.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        doc = json.loads(line)
        collection.add(
            documents=[doc['content']],
            metadatas=[{'title': doc['title'], 'category': doc['category']}],
            ids=[doc['id']]
        )
```

### Padrão LangChain + FAISS
```python
from langchain.schema import Document
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS

documents = []
with open('rag_output/knowledge_base.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        doc = json.loads(line)
        documents.append(Document(
            page_content=doc['content'],
            metadata={'title': doc['title'], 'url': doc['url']}
        ))

embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
vectorstore = FAISS.from_documents(documents, embeddings)
vectorstore.save_local("faiss_index")
```

## Notas Importantes de Implementação

### Considerações sobre Web Scraping
- O extrator usa BeautifulSoup para analisar HTML com padrões regex para flexibilidade
- Rate limiting (delay de 0.5s) previne sobrecarga do servidor
- Lógica de retry (3 tentativas) lida com problemas transitórios de rede
- Progresso é salvo após cada categoria para permitir retomada

### Processamento de Texto
- `clean_text()` normaliza espaços em branco e remove quebras de linha excessivas
- Scripts e estilos HTML são removidos do conteúdo
- Codificação UTF-8 preserva caracteres especiais
- Versões em texto e HTML são preservadas na extração bruta

### Estratégia de Chunks
- Tamanho padrão de chunk: 500 palavras sem sobreposição
- Chunks mantêm metadados vinculados ao artigo pai
- Cada chunk recebe um ID global único para rastreamento
- Índice do chunk permite reconstrução da ordem original do documento

### Características de Performance
- Extração completa: ~1.439 artigos leva 15-20 minutos (com rate limiting)
- Estruturação: Processa todos os formatos em menos de 1 minuto
- Memória utilizada: ~50MB para dataset completo em memória
- Arquivo compactado: ~157KB, descompactado: ~1.2MB

## Organização de Arquivos

```
gohighlevel_MANUSRAG/
├── extract_kb.py                    # Script de web scraping
├── structure_for_rag.py             # Script de formatação de dados
├── gohighlevel_kb_para_rag.tar.gz   # Arquivo da base de conhecimento pré-construída
├── kb_data/                         # Saída da extração bruta (gerado)
│   ├── knowledge_base.json          # Dados de artigos não estruturados
│   └── stats.json                   # Estatísticas de extração
└── rag_output/                      # Formatos estruturados prontos para RAG (gerado)
    ├── knowledge_base.jsonl         # Formato streaming (458 KB)
    ├── knowledge_base_chunked.json  # Em chunks para embeddings (1.2 KB)
    ├── knowledge_base.csv           # Formato tabular (294 KB)
    ├── index_by_category.json       # Navegação por categoria (416 KB)
    ├── markdown_docs/               # Documentos legíveis (185 arquivos)
    └── README.md                    # Documentação de uso
```

## Categorias de Conteúdo

Principais categorias na base de conhecimento (por contagem de artigos):
- Funnels and Websites (116)
- WhatsApp (80)
- Workflow Builder (59)
- Social Planner (51)
- SaaS Mode (47)
- WordPress (42)
- E-Commerce Store (41)
- Forms (40)
- Logic & Fulfillment (39)
- Communities (35)

## Qualidade dos Dados e Limitações

- Alguns artigos podem ter conteúdo vazio (extraídos mas sem texto no corpo)
- Conteúdo está em inglês, mas alguns artigos podem conter metadados em português
- Variações na estrutura HTML significam que alguns artigos podem ter extração incompleta
- Snapshot da base de conhecimento é de 18 de novembro de 2025 - execute novamente a extração para atualizações

## Fluxo de Desenvolvimento

Ao atualizar ou estender este projeto:

1. **Para atualizar dados**: Execute `extract_kb.py` (leva 15-20 minutos)
2. **Para atualizar formatos**: Execute `structure_for_rag.py` após a extração
3. **Para adicionar novos formatos**: Estenda a classe `RAGStructurer` com novos métodos `create_*()`
4. **Para modificar extração**: Atualize seletores BeautifulSoup em `GoHighLevelKBExtractor`

## Dependências

Pacotes Python necessários:
- `requests` - Requisições HTTP para web scraping
- `beautifulsoup4` - Parsing de HTML
- `json`, `csv`, `os`, `pathlib`, `re` - Biblioteca padrão (não requer instalação)

Para uso com RAG (não incluídos):
- `chromadb` - Banco de dados vetorial
- `langchain` - Framework RAG
- `sentence-transformers` - Embeddings locais
- `faiss-cpu` - Busca de similaridade rápida
