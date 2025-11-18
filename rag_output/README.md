# Base de Conhecimento GoHighLevel - Estruturada para RAG

## Visão Geral

Esta base de conhecimento foi extraída do portal de suporte oficial do GoHighLevel e estruturada para uso em sistemas RAG (Retrieval-Augmented Generation).

## Estatísticas

- **Total de Artigos:** 1,439
- **Total de Palavras:** 139
- **Categorias:** 185
- **Data da Extração:** 1763493748.9256308

## Estrutura dos Arquivos

### 1. `knowledge_base.jsonl`
Formato JSONL com um documento por linha. Ideal para sistemas de embeddings e busca vetorial.

**Estrutura:**
```json
{
  "id": "article_id",
  "title": "Título do Artigo",
  "category": "Categoria",
  "content": "Conteúdo completo do artigo",
  "url": "URL original",
  "metadata": {
    "category_description": "Descrição da categoria",
    "word_count": 1234
  }
}
```

### 2. `knowledge_base_chunked.json`
Documentos divididos em chunks de ~500 palavras. Otimizado para modelos de embeddings com limite de tokens.

**Estrutura:**
```json
[
  {
    "chunk_id": 0,
    "article_id": "article_id",
    "article_title": "Título",
    "category": "Categoria",
    "chunk_text": "Texto do chunk",
    "chunk_index": 0,
    "url": "URL original"
  }
]
```

### 3. `knowledge_base.csv`
Formato CSV para importação em bancos de dados relacionais ou ferramentas de análise.

**Colunas:** id, title, category, content, url, word_count

### 4. `index_by_category.json`
Índice organizado por categoria para navegação hierárquica.

### 5. `markdown_docs/`
Diretório com documentos Markdown organizados por categoria. Ideal para leitura humana e documentação.

## Uso Recomendado para RAG

### Opção 1: Embeddings com Chunks
Use `knowledge_base_chunked.json` para criar embeddings de cada chunk e armazená-los em um banco de dados vetorial (ChromaDB, Pinecone, Weaviate, etc.).

### Opção 2: Documentos Completos
Use `knowledge_base.jsonl` para sistemas que suportam documentos maiores ou que fazem chunking automaticamente.

### Opção 3: Busca Híbrida
Combine busca por categoria (`index_by_category.json`) com busca semântica para melhores resultados.

## Exemplos de Uso

### Python com LangChain
```python
from langchain.document_loaders import JSONLoader
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma

# Carregar documentos
loader = JSONLoader(
    file_path='knowledge_base.jsonl',
    jq_schema='.content',
    text_content=False
)
documents = loader.load()

# Criar embeddings e armazenar
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(documents, embeddings)
```

### Python com ChromaDB
```python
import chromadb
import json

client = chromadb.Client()
collection = client.create_collection("gohighlevel_kb")

with open('knowledge_base_chunked.json', 'r') as f:
    chunks = json.load(f)

for chunk in chunks:
    collection.add(
        documents=[chunk['chunk_text']],
        metadatas=[{'category': chunk['category'], 'title': chunk['article_title']}],
        ids=[str(chunk['chunk_id'])]
    )
```

## Fonte Original

Base de conhecimento extraída de: https://help.gohighlevel.com/support/solutions

## Licença

Este conteúdo pertence ao GoHighLevel. Use apenas para fins educacionais e de desenvolvimento pessoal.
