#!/usr/bin/env python3
"""
Script para consolidar e estruturar as funcionalidades extraídas do SPS em um formato otimizado para Claude Code.
"""

import json

def read_raw_features(file_path):
    """Lê o arquivo JSON com as funcionalidades brutas."""
    with open(file_path, 'r', encoding='utf-8') as f:
        return json.load(f)

def consolidate_and_structure(raw_data):
    """Consolida e estrutura os dados brutos."""
    structured_features = {}

    for chunk in raw_data:
        if 'data' in chunk and isinstance(chunk['data'], dict) and 'features' in chunk['data']:
            for feature in chunk['data']['features']:
                category = feature.get('category', 'Uncategorized')
                if category not in structured_features:
                    structured_features[category] = []
                
                structured_features[category].append({
                    'name': feature.get('name'),
                    'description': feature.get('description'),
                    'sub_features': feature.get('recursos_especificos') or feature.get('sub_features')
                })
    
    return structured_features

def create_markdown_for_claude(structured_data):
    """Cria um arquivo Markdown otimizado para o Claude Code."""
    md_content = "# Base de Conhecimento: Funcionalidades do Stone Profits System (SPS)\n\n"
    md_content += "Este documento detalha todas as funcionalidades extraídas do manual do SPS, organizado por categorias para facilitar a análise e o desenvolvimento de um sistema similar.\n\n"

    for category, features in structured_data.items():
        md_content += f"## Categoria: {category}\n\n"
        for feature in features:
            md_content += f"### {feature['name']}\n"
            md_content += f"**Descrição:** {feature['description']}\n"
            if feature['sub_features'] and isinstance(feature['sub_features'], list):
                md_content += "**Recursos Específicos:**\n"
                for sub in feature['sub_features']:
                    if isinstance(sub, dict):
                        md_content += f"- **{sub.get('name', 'N/A')}:** {sub.get('description', 'N/A')}\n"
                    else:
                        md_content += f"- {sub}\n"
            md_content += "\n"
        md_content += "---\n\n"
    
    return md_content

def main():
    print("Iniciando consolidação e estruturação das funcionalidades...")
    
    # Ler os dados brutos
    raw_features = read_raw_features('/home/ubuntu/sps_features_raw.json')
    
    # Consolidar e estruturar
    structured_data = consolidate_and_structure(raw_features)
    
    # Salvar em JSON estruturado
    with open('/home/ubuntu/sps_features_structured.json', 'w', encoding='utf-8') as f:
        json.dump(structured_data, f, indent=2, ensure_ascii=False)
    print("Arquivo JSON estruturado salvo em: /home/ubuntu/sps_features_structured.json")

    # Criar e salvar o Markdown para o Claude
    markdown_content = create_markdown_for_claude(structured_data)
    with open('/home/ubuntu/sps_features_for_claude.md', 'w', encoding='utf-8') as f:
        f.write(markdown_content)
    print("Arquivo Markdown para Claude salvo em: /home/ubuntu/sps_features_for_claude.md")
    
    print("Processo de consolidação concluído.")

if __name__ == "__main__":
    main()
