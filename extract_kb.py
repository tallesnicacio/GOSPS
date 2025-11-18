#!/usr/bin/env python3
"""
Script para extrair a base de conhecimento completa do GoHighLevel
"""

import requests
from bs4 import BeautifulSoup
import json
import time
import os
from urllib.parse import urljoin
import re

class GoHighLevelKBExtractor:
    def __init__(self, base_url="https://help.gohighlevel.com"):
        self.base_url = base_url
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        })
        self.articles = []
        self.categories = []
        
    def get_page(self, url, retries=3):
        """Faz requisição HTTP com retry"""
        for attempt in range(retries):
            try:
                response = self.session.get(url, timeout=30)
                response.raise_for_status()
                return response
            except Exception as e:
                print(f"Erro ao acessar {url} (tentativa {attempt+1}/{retries}): {e}")
                if attempt < retries - 1:
                    time.sleep(2)
                else:
                    return None
        return None
    
    def extract_categories(self):
        """Extrai todas as categorias da página principal"""
        print("Extraindo categorias...")
        response = self.get_page(f"{self.base_url}/support/solutions")
        if not response:
            return []
        
        soup = BeautifulSoup(response.text, 'html.parser')
        categories = []
        
        # Encontrar todas as seções de categoria
        category_sections = soup.find_all('div', class_=re.compile(r'solution-category|folder'))
        
        for section in category_sections:
            # Tentar encontrar o link da categoria
            category_link = section.find('a', href=re.compile(r'/support/solutions/folders/'))
            if category_link:
                category_url = urljoin(self.base_url, category_link['href'])
                category_name = category_link.get_text(strip=True)
                
                # Extrair descrição se disponível
                description_elem = section.find('p', class_='description')
                description = description_elem.get_text(strip=True) if description_elem else ""
                
                categories.append({
                    'name': category_name,
                    'url': category_url,
                    'description': description
                })
                print(f"  Categoria encontrada: {category_name}")
        
        self.categories = categories
        return categories
    
    def extract_articles_from_category(self, category_url):
        """Extrai todos os artigos de uma categoria"""
        print(f"  Extraindo artigos de: {category_url}")
        response = self.get_page(category_url)
        if not response:
            return []
        
        soup = BeautifulSoup(response.text, 'html.parser')
        articles = []
        
        # Encontrar todos os links de artigos
        article_links = soup.find_all('a', href=re.compile(r'/support/solutions/articles/'))
        
        for link in article_links:
            article_url = urljoin(self.base_url, link['href'])
            article_title = link.get_text(strip=True)
            
            # Evitar duplicatas
            if not any(a['url'] == article_url for a in articles):
                articles.append({
                    'title': article_title,
                    'url': article_url
                })
        
        return articles
    
    def extract_article_content(self, article_url):
        """Extrai o conteúdo completo de um artigo"""
        response = self.get_page(article_url)
        if not response:
            return None
        
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Extrair título
        title_elem = soup.find('h1', class_=re.compile(r'article-title|solution-title'))
        title = title_elem.get_text(strip=True) if title_elem else "Sem título"
        
        # Extrair conteúdo principal
        content_elem = soup.find('div', class_=re.compile(r'article-body|solution-article-body|article-content'))
        
        if content_elem:
            # Remover scripts e estilos
            for script in content_elem(['script', 'style']):
                script.decompose()
            
            # Extrair texto com formatação básica
            content_text = content_elem.get_text(separator='\n', strip=True)
            
            # Extrair também o HTML para preservar links e estrutura
            content_html = str(content_elem)
        else:
            content_text = ""
            content_html = ""
        
        # Extrair metadados adicionais
        metadata = {
            'title': title,
            'url': article_url,
            'content_text': content_text,
            'content_html': content_html,
            'word_count': len(content_text.split())
        }
        
        return metadata
    
    def extract_all(self, output_dir='kb_data'):
        """Extrai toda a base de conhecimento"""
        os.makedirs(output_dir, exist_ok=True)
        
        # Extrair categorias
        categories = self.extract_categories()
        print(f"\nTotal de categorias encontradas: {len(categories)}\n")
        
        all_articles = []
        
        for idx, category in enumerate(categories, 1):
            print(f"\n[{idx}/{len(categories)}] Processando categoria: {category['name']}")
            
            # Extrair artigos da categoria
            articles = self.extract_articles_from_category(category['url'])
            print(f"  Artigos encontrados: {len(articles)}")
            
            # Extrair conteúdo de cada artigo
            for art_idx, article in enumerate(articles, 1):
                print(f"    [{art_idx}/{len(articles)}] Extraindo: {article['title'][:60]}...")
                
                content = self.extract_article_content(article['url'])
                if content:
                    content['category'] = category['name']
                    content['category_description'] = category['description']
                    all_articles.append(content)
                
                # Delay para não sobrecarregar o servidor
                time.sleep(0.5)
            
            # Salvar progresso a cada categoria
            self.save_progress(all_articles, output_dir)
        
        print(f"\n\n✓ Extração completa! Total de artigos: {len(all_articles)}")
        return all_articles
    
    def save_progress(self, articles, output_dir):
        """Salva o progresso da extração"""
        # Salvar em JSON
        json_path = os.path.join(output_dir, 'knowledge_base.json')
        with open(json_path, 'w', encoding='utf-8') as f:
            json.dump(articles, f, ensure_ascii=False, indent=2)
        
        # Salvar estatísticas
        stats = {
            'total_articles': len(articles),
            'total_words': sum(a.get('word_count', 0) for a in articles),
            'categories': list(set(a['category'] for a in articles))
        }
        
        stats_path = os.path.join(output_dir, 'stats.json')
        with open(stats_path, 'w', encoding='utf-8') as f:
            json.dump(stats, f, ensure_ascii=False, indent=2)

def main():
    print("=" * 70)
    print("GoHighLevel Knowledge Base Extractor")
    print("=" * 70)
    
    extractor = GoHighLevelKBExtractor()
    articles = extractor.extract_all()
    
    print("\n" + "=" * 70)
    print("Extração finalizada com sucesso!")
    print("=" * 70)

if __name__ == "__main__":
    main()
