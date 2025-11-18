#!/usr/bin/env python3
"""
Script para extrair e estruturar todas as funcionalidades do Stone Profits System
usando processamento em chunks com LLM para análise detalhada.
"""

import os
import json
from openai import OpenAI

def read_text_file(file_path):
    """Lê o arquivo de texto completo"""
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()

def split_into_chunks(text, chunk_size=3000):
    """Divide o texto em chunks menores para processamento"""
    lines = text.split('\n')
    chunks = []
    current_chunk = []
    current_size = 0
    
    for line in lines:
        line_size = len(line) + 1  # +1 para o \n
        if current_size + line_size > chunk_size and current_chunk:
            chunks.append('\n'.join(current_chunk))
            current_chunk = [line]
            current_size = line_size
        else:
            current_chunk.append(line)
            current_size += line_size
    
    if current_chunk:
        chunks.append('\n'.join(current_chunk))
    
    return chunks

def extract_features_from_chunk(client, chunk, chunk_num, total_chunks):
    """Extrai funcionalidades de um chunk usando LLM"""
    
    prompt = f"""Você é um analista de sistemas especializado em ERP. Analise o seguinte trecho ({chunk_num}/{total_chunks}) da documentação do Stone Profits System (SPS) e extraia TODAS as funcionalidades mencionadas.

Para cada funcionalidade encontrada, forneça:
1. Nome da funcionalidade
2. Categoria (ex: Inventory, Accounting, Sales, etc.)
3. Descrição detalhada
4. Recursos específicos (sub-features)

Retorne em formato JSON estruturado.

TEXTO DO DOCUMENTO:
{chunk}

Retorne APENAS o JSON, sem texto adicional."""

    try:
        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            messages=[
                {"role": "system", "content": "Você é um especialista em análise de sistemas ERP. Extraia funcionalidades de forma estruturada e completa."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3
        )
        
        result = response.choices[0].message.content.strip()
        
        # Tentar extrair JSON se houver texto adicional
        if result.startswith('```json'):
            result = result.split('```json')[1].split('```')[0].strip()
        elif result.startswith('```'):
            result = result.split('```')[1].split('```')[0].strip()
        
        return json.loads(result)
    except Exception as e:
        print(f"Erro ao processar chunk {chunk_num}: {e}")
        return {"features": [], "error": str(e)}

def main():
    print("Iniciando extração de funcionalidades do SPS...")
    
    # Inicializar cliente OpenAI
    client = OpenAI()
    
    # Ler o texto completo
    print("Lendo arquivo de texto...")
    full_text = read_text_file('/home/ubuntu/sps_full_text.txt')
    
    # Dividir em chunks
    print("Dividindo em chunks...")
    chunks = split_into_chunks(full_text, chunk_size=3000)
    print(f"Total de chunks: {len(chunks)}")
    
    # Processar cada chunk
    all_features = []
    for i, chunk in enumerate(chunks, 1):
        print(f"Processando chunk {i}/{len(chunks)}...")
        features = extract_features_from_chunk(client, chunk, i, len(chunks))
        all_features.append({
            "chunk_number": i,
            "data": features
        })
    
    # Salvar resultados intermediários
    print("Salvando resultados intermediários...")
    with open('/home/ubuntu/sps_features_raw.json', 'w', encoding='utf-8') as f:
        json.dump(all_features, f, indent=2, ensure_ascii=False)
    
    print(f"Extração concluída! {len(chunks)} chunks processados.")
    print("Arquivo salvo em: /home/ubuntu/sps_features_raw.json")

if __name__ == "__main__":
    main()
