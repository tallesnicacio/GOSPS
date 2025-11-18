#!/usr/bin/env python3
"""
Script para estruturar a base de conhecimento do GoHighLevel em formatos otimizados para RAG
"""

import json
import os
import csv
from pathlib import Path
import re

class RAGStructurer:
    def __init__(self, input_file='kb_data/knowledge_base.json', output_dir='rag_output'):
        self.input_file = input_file
        self.output_dir = output_dir
        os.makedirs(output_dir, exist_ok=True)
        
    def load_data(self):
        """Carrega os dados extraídos"""
        print(f"Carregando dados de {self.input_file}...")
        with open(self.input_file, 'r', encoding='utf-8') as f:
            self.data = json.load(f)
        print(f"✓ {len(self.data)} artigos carregados")
        return self.data
    
    def clean_text(self, text):
        """Limpa e normaliza o texto"""
        if not text:
            return ""
        # Remover múltiplas quebras de linha
        text = re.sub(r'\n{3,}', '\n\n', text)
        # Remover espaços extras
        text = re.sub(r' +', ' ', text)
        return text.strip()
    
    def create_jsonl(self):
        """Cria arquivo JSONL para sistemas RAG (formato comum para embeddings)"""
        output_path = os.path.join(self.output_dir, 'knowledge_base.jsonl')
        print(f"\nCriando arquivo JSONL: {output_path}")
        
        with open(output_path, 'w', encoding='utf-8') as f:
            for article in self.data:
                # Estrutura otimizada para RAG
                doc = {
                    'id': article['url'].split('/')[-1],
                    'title': article['title'],
                    'category': article.get('category', ''),
                    'content': self.clean_text(article.get('content_text', '')),
                    'url': article['url'],
                    'metadata': {
                        'category_description': article.get('category_description', ''),
                        'word_count': article.get('word_count', 0)
                    }
                }
                f.write(json.dumps(doc, ensure_ascii=False) + '\n')
        
        print(f"✓ Arquivo JSONL criado com {len(self.data)} documentos")
        return output_path
    
    def create_markdown_docs(self):
        """Cria documentos Markdown individuais por categoria"""
        print("\nCriando documentos Markdown por categoria...")
        md_dir = os.path.join(self.output_dir, 'markdown_docs')
        os.makedirs(md_dir, exist_ok=True)
        
        # Agrupar por categoria
        by_category = {}
        for article in self.data:
            category = article.get('category', 'Sem Categoria')
            if category not in by_category:
                by_category[category] = []
            by_category[category].append(article)
        
        # Criar um arquivo MD por categoria
        for category, articles in by_category.items():
            # Sanitizar nome do arquivo
            safe_name = re.sub(r'[^\w\s-]', '', category).strip().replace(' ', '_')
            file_path = os.path.join(md_dir, f'{safe_name}.md')
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(f"# {category}\n\n")
                
                for article in articles:
                    f.write(f"## {article['title']}\n\n")
                    f.write(f"**URL:** {article['url']}\n\n")
                    content = self.clean_text(article.get('content_text', ''))
                    if content:
                        f.write(f"{content}\n\n")
                    f.write("---\n\n")
        
        print(f"✓ {len(by_category)} arquivos Markdown criados em {md_dir}")
        return md_dir
    
    def create_csv(self):
        """Cria arquivo CSV para fácil importação em bancos de dados"""
        output_path = os.path.join(self.output_dir, 'knowledge_base.csv')
        print(f"\nCriando arquivo CSV: {output_path}")
        
        with open(output_path, 'w', encoding='utf-8', newline='') as f:
            fieldnames = ['id', 'title', 'category', 'content', 'url', 'word_count']
            writer = csv.DictWriter(f, fieldnames=fieldnames)
            writer.writeheader()
            
            for article in self.data:
                writer.writerow({
                    'id': article['url'].split('/')[-1],
                    'title': article['title'],
                    'category': article.get('category', ''),
                    'content': self.clean_text(article.get('content_text', '')),
                    'url': article['url'],
                    'word_count': article.get('word_count', 0)
                })
        
        print(f"✓ Arquivo CSV criado com {len(self.data)} registros")
        return output_path
    
    def create_chunked_json(self, chunk_size=500):
        """Cria chunks de texto para embeddings (melhor para RAG)"""
        output_path = os.path.join(self.output_dir, 'knowledge_base_chunked.json')
        print(f"\nCriando chunks de texto (tamanho: ~{chunk_size} palavras)...")
        
        chunks = []
        chunk_id = 0
        
        for article in self.data:
            content = self.clean_text(article.get('content_text', ''))
            if not content:
                continue
            
            words = content.split()
            
            # Dividir em chunks
            for i in range(0, len(words), chunk_size):
                chunk_words = words[i:i + chunk_size]
                chunk_text = ' '.join(chunk_words)
                
                chunks.append({
                    'chunk_id': chunk_id,
                    'article_id': article['url'].split('/')[-1],
                    'article_title': article['title'],
                    'category': article.get('category', ''),
                    'chunk_text': chunk_text,
                    'chunk_index': i // chunk_size,
                    'url': article['url']
                })
                chunk_id += 1
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(chunks, f, ensure_ascii=False, indent=2)
        
        print(f"✓ {len(chunks)} chunks criados de {len(self.data)} artigos")
        return output_path
    
    def create_index_by_category(self):
        """Cria índice organizado por categoria"""
        output_path = os.path.join(self.output_dir, 'index_by_category.json')
        print(f"\nCriando índice por categoria: {output_path}")
        
        index = {}
        for article in self.data:
            category = article.get('category', 'Sem Categoria')
            if category not in index:
                index[category] = {
                    'category_name': category,
                    'category_description': article.get('category_description', ''),
                    'articles': []
                }
            
            index[category]['articles'].append({
                'id': article['url'].split('/')[-1],
                'title': article['title'],
                'url': article['url'],
                'word_count': article.get('word_count', 0)
            })
        
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(index, f, ensure_ascii=False, indent=2)
        
        print(f"✓ Índice criado com {len(index)} categorias")
        return output_path
    
    def create_readme(self):
        """Cria README com informações sobre a base de conhecimento"""
        output_path = os.path.join(self.output_dir, 'README.md')
        print(f"\nCriando README: {output_path}")
        
        # Calcular estatísticas
        total_articles = len(self.data)
        total_words = sum(article.get('word_count', 0) for article in self.data)
        categories = set(article.get('category', 'Sem Categoria') for article in self.data)
        
        readme_content = f"""# Base de Conhecimento GoHighLevel - Estruturada para RAG

## Visão Geral

Esta base de conhecimento foi extraída do portal de suporte oficial do GoHighLevel e estruturada para uso em sistemas RAG (Retrieval-Augmented Generation).

## Estatísticas

- **Total de Artigos:** {total_articles:,}
- **Total de Palavras:** {total_words:,}
- **Categorias:** {len(categories)}
- **Data da Extração:** {Path(self.input_file).stat().st_mtime}

## Estrutura dos Arquivos

### 1. `knowledge_base.jsonl`
Formato JSONL com um documento por linha. Ideal para sistemas de embeddings e busca vetorial.

**Estrutura:**
```json
{{
  "id": "article_id",
  "title": "Título do Artigo",
  "category": "Categoria",
  "content": "Conteúdo completo do artigo",
  "url": "URL original",
  "metadata": {{
    "category_description": "Descrição da categoria",
    "word_count": 1234
  }}
}}
```

### 2. `knowledge_base_chunked.json`
Documentos divididos em chunks de ~500 palavras. Otimizado para modelos de embeddings com limite de tokens.

**Estrutura:**
```json
[
  {{
    "chunk_id": 0,
    "article_id": "article_id",
    "article_title": "Título",
    "category": "Categoria",
    "chunk_text": "Texto do chunk",
    "chunk_index": 0,
    "url": "URL original"
  }}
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
        metadatas=[{{'category': chunk['category'], 'title': chunk['article_title']}}],
        ids=[str(chunk['chunk_id'])]
    )
```

## Fonte Original

Base de conhecimento extraída de: https://help.gohighlevel.com/support/solutions

## Licença

Este conteúdo pertence ao GoHighLevel. Use apenas para fins educacionais e de desenvolvimento pessoal.
"""
        
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(readme_content)
        
        print(f"✓ README criado")
        return output_path
    
    def process_all(self):
        """Processa todos os formatos"""
        print("=" * 70)
        print("Estruturando Base de Conhecimento para RAG")
        print("=" * 70)
        
        self.load_data()
        
        self.create_jsonl()
        self.create_chunked_json()
        self.create_csv()
        self.create_markdown_docs()
        self.create_index_by_category()
        self.create_readme()
        
        print("\n" + "=" * 70)
        print("✓ Estruturação concluída com sucesso!")
        print(f"✓ Arquivos salvos em: {self.output_dir}")
        print("=" * 70)

def main():
    structurer = RAGStructurer()
    structurer.process_all()

if __name__ == "__main__":
    main()
