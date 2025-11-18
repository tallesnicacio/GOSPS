# Guia Rápido - Base de Conhecimento GoHighLevel para RAG

## 🚀 Início Rápido (5 minutos)

### Passo 1: Extrair os Arquivos
```bash
tar -xzf gohighlevel_kb_completo.tar.gz
cd rag_output/
```

### Passo 2: Escolha Seu Método

#### **Método 1: ChromaDB (Mais Simples)** ⭐ Recomendado

```bash
pip install chromadb
```

```python
import chromadb
import json

# Inicializar ChromaDB
client = chromadb.PersistentClient(path="./chroma_db")
collection = client.get_or_create_collection("gohighlevel")

# Carregar dados
with open('knowledge_base.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        doc = json.loads(line)
        collection.add(
            documents=[doc['content']],
            metadatas=[{
                'title': doc['title'],
                'category': doc['category'],
                'url': doc['url']
            }],
            ids=[doc['id']]
        )

# Fazer consulta
results = collection.query(
    query_texts=["Como configurar workflows?"],
    n_results=5
)

print(results)
```

#### **Método 2: LangChain + FAISS (Mais Poderoso)**

```bash
pip install langchain langchain-community faiss-cpu sentence-transformers
```

```python
from langchain_community.document_loaders import JSONLoader
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain.text_splitter import RecursiveCharacterTextSplitter
import json

# Carregar documentos
documents = []
with open('knowledge_base.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        doc = json.loads(line)
        from langchain.schema import Document
        documents.append(Document(
            page_content=doc['content'],
            metadata={
                'title': doc['title'],
                'category': doc['category'],
                'url': doc['url']
            }
        ))

# Dividir em chunks (opcional)
text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=1000,
    chunk_overlap=200
)
chunks = text_splitter.split_documents(documents)

# Criar embeddings (modelo gratuito e local)
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# Criar índice FAISS
vectorstore = FAISS.from_documents(chunks, embeddings)

# Salvar índice
vectorstore.save_local("faiss_index")

# Fazer busca
query = "Como configurar calendários?"
results = vectorstore.similarity_search(query, k=5)

for doc in results:
    print(f"Título: {doc.metadata['title']}")
    print(f"Conteúdo: {doc.page_content[:200]}...")
    print(f"URL: {doc.metadata['url']}\n")
```

#### **Método 3: RAG Completo com LLM Local (Ollama)**

```bash
# Instalar Ollama
curl -fsSL https://ollama.com/install.sh | sh

# Baixar modelo
ollama pull llama3.2

# Instalar dependências
pip install langchain langchain-community chromadb ollama
```

```python
from langchain_community.embeddings import OllamaEmbeddings
from langchain_community.vectorstores import Chroma
from langchain_community.llms import Ollama
from langchain.chains import RetrievalQA
from langchain_community.document_loaders import JSONLoader
import json

# Carregar documentos
documents = []
with open('knowledge_base.jsonl', 'r', encoding='utf-8') as f:
    for line in f:
        doc = json.loads(line)
        from langchain.schema import Document
        documents.append(Document(
            page_content=doc['content'],
            metadata={'title': doc['title'], 'url': doc['url']}
        ))

# Criar embeddings com Ollama (local)
embeddings = OllamaEmbeddings(model="llama3.2")

# Criar vectorstore
vectorstore = Chroma.from_documents(
    documents=documents,
    embedding=embeddings,
    persist_directory="./chroma_db"
)

# Configurar LLM
llm = Ollama(model="llama3.2")

# Criar chain RAG
qa_chain = RetrievalQA.from_chain_type(
    llm=llm,
    chain_type="stuff",
    retriever=vectorstore.as_retriever(search_kwargs={"k": 3}),
    return_source_documents=True
)

# Fazer pergunta
pergunta = "Como posso configurar automações de email no GoHighLevel?"
resultado = qa_chain({"query": pergunta})

print("Resposta:", resultado['result'])
print("\nFontes:")
for doc in resultado['source_documents']:
    print(f"- {doc.metadata['title']}: {doc.metadata['url']}")
```

## 📊 Formatos Disponíveis

| Formato | Tamanho | Melhor Para |
|---------|---------|-------------|
| **knowledge_base.jsonl** | 458 KB | Sistemas RAG, embeddings |
| **knowledge_base_chunked.json** | 1.2 KB | Modelos com limite de tokens |
| **knowledge_base.csv** | 294 KB | Análise de dados, Excel |
| **index_by_category.json** | 416 KB | Navegação hierárquica |
| **markdown_docs/** | 185 arquivos | Leitura humana, documentação |

## 🎯 Casos de Uso Práticos

### 1. Chatbot de Suporte
```python
# Responder perguntas sobre GoHighLevel
pergunta = "Como integrar com Stripe?"
resposta = qa_chain({"query": pergunta})
```

### 2. Busca Semântica
```python
# Encontrar artigos relacionados
query = "automação de marketing"
docs = vectorstore.similarity_search(query, k=10)
```

### 3. Análise de Conteúdo
```python
import pandas as pd

# Carregar CSV
df = pd.read_csv('knowledge_base.csv')

# Artigos mais longos
top_articles = df.nlargest(10, 'word_count')

# Categorias com mais conteúdo
category_stats = df.groupby('category')['word_count'].sum().sort_values(ascending=False)
```

### 4. Geração de Documentação
```python
# Usar Markdown docs para criar documentação personalizada
import os

for filename in os.listdir('markdown_docs/'):
    with open(f'markdown_docs/{filename}', 'r') as f:
        content = f.read()
        # Processar e gerar documentação
```

## 🔧 Configurações Recomendadas

### Para Máquinas com Pouca Memória (< 8GB RAM)
- Use ChromaDB com embeddings pré-computados
- Limite o número de documentos carregados por vez
- Use chunks menores (300-400 palavras)

### Para Máquinas Potentes (> 16GB RAM)
- Use FAISS para busca mais rápida
- Carregue todos os documentos de uma vez
- Use modelos de embedding maiores (all-mpnet-base-v2)

### Para Uso em Produção
- Implemente cache de consultas frequentes
- Use banco de dados vetorial persistente (Pinecone, Weaviate)
- Adicione monitoramento de performance
- Implemente rate limiting

## 📚 Recursos Adicionais

### Documentação
- **README.md** - Documentação completa
- **VISAO_GERAL.md** - Estatísticas e visão geral
- **Este arquivo** - Guia rápido de início

### Scripts Incluídos
- **extract_kb.py** - Script de extração (para atualizar dados)
- **structure_for_rag.py** - Script de estruturação

### Links Úteis
- ChromaDB Docs: https://docs.trychroma.com
- LangChain Docs: https://python.langchain.com
- Ollama: https://ollama.com
- GoHighLevel: https://help.gohighlevel.com

## ⚡ Dicas de Performance

1. **Cache de Embeddings**: Salve embeddings calculados para evitar reprocessamento
2. **Índice Persistente**: Use `persist_directory` para salvar índices
3. **Batch Processing**: Processe documentos em lotes de 100-500
4. **Filtros por Categoria**: Use metadados para filtrar antes de buscar
5. **Re-ranking**: Implemente re-ranking para melhorar relevância

## 🐛 Troubleshooting

### Erro de Memória
```python
# Processar em lotes menores
batch_size = 100
for i in range(0, len(documents), batch_size):
    batch = documents[i:i+batch_size]
    # Processar batch
```

### Embeddings Lentos
```python
# Use modelo menor
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"  # Mais rápido
)
```

### Resultados Irrelevantes
```python
# Aumente k e adicione filtros
results = vectorstore.similarity_search(
    query,
    k=10,  # Mais resultados
    filter={"category": "Workflows"}  # Filtrar por categoria
)
```

## 📞 Suporte

Para questões sobre:
- **Conteúdo**: Consulte https://help.gohighlevel.com
- **Implementação RAG**: Consulte documentação das ferramentas específicas
- **Dados**: Veja VISAO_GERAL.md e README.md

---

**Pronto para começar?** Escolha um dos métodos acima e comece a usar sua base de conhecimento RAG em minutos! 🚀
