#!/usr/bin/env python3
"""
Script para processar o PDF do Stone Profits System e extrair todas as funcionalidades
de forma estruturada para uso no Claude Code.
"""

def read_full_text(file_path):
    """Lê o arquivo de texto completo"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def process_sps_features(text):
    """Processa o texto e extrai as funcionalidades de forma estruturada"""
    
    # Estrutura para armazenar as funcionalidades
    features = {
        "system_overview": {
            "name": "Stone Profit Systems (SPS)",
            "type": "Web-based Enterprise Resource Planning (ERP)",
            "industry": "Stone and Tile Industry",
            "since": "2002",
            "description": "Comprehensive web-based enterprise management solution for stone and tile businesses"
        },
        "core_features": [],
        "system_modules": [],
        "addon_modules": [],
        "technical_requirements": {},
        "security_features": [],
        "deployment": {}
    }
    
    # Dividir o texto em seções
    lines = text.split('\n')
    
    # Processar linha por linha para extrair informações
    current_section = None
    current_content = []
    
    for line in lines:
        line = line.strip()
        
        # Identificar seções principais
        if 'FEATURES' in line and len(line) < 20:
            current_section = 'features'
        elif 'System Modules' in line or 'SYSTEM MODULES' in line:
            current_section = 'modules'
        elif 'Addon Modules' in line or 'ADDON MODULES' in line:
            current_section = 'addon'
        elif 'Requirements' in line or 'REQUIREMENTS' in line:
            current_section = 'requirements'
        
        if line:
            current_content.append(line)
    
    return features, '\n'.join(current_content)

def main():
    # Ler o texto extraído do PDF
    text = read_full_text('/home/ubuntu/sps_full_text.txt')
    
    # Processar e extrair funcionalidades
    features, full_content = process_sps_features(text)
    
    # Salvar o conteúdo completo formatado
    with open('/home/ubuntu/sps_complete_content.txt', 'w', encoding='utf-8') as f:
        f.write(full_content)
    
    print(f"Processamento concluído!")
    print(f"Total de caracteres: {len(full_content)}")
    print(f"Total de linhas: {len(full_content.split(chr(10)))}")

if __name__ == "__main__":
    main()
