# Lista Completa de Funcionalidades - Stone Profits System (SPS)

**Documento de Referência Técnica para Claude Code**

Este documento apresenta uma lista exaustiva e detalhada de todas as funcionalidades extraídas do manual do Stone Profits System, organizada por módulos e categorias para facilitar o desenvolvimento de um sistema equivalente.

---

## MÓDULO 1: GESTÃO DE INVENTÁRIO (INVENTORY MANAGEMENT)

### 1.1 Busca e Localização de Inventário

**Funcionalidade: Busca Avançada de Inventário**
- Busca por nome do produto
- Busca por SKU/código do produto
- Busca por nome alternativo
- Busca por número de lote
- Busca por referência do fornecedor
- Busca por número do pacote (bundle)
- Busca por ID de código de barras
- Busca por múltiplos critérios simultaneamente

**Funcionalidade: Busca por Localização Física**
- Busca por número de compartimento (bin number)
- Busca por número de quadro A (A-frame number)
- Mapeamento de localização no armazém
- Visualização de layout do armazém

**Funcionalidade: Seleção para Transações**
- Carrinho virtual para agrupar inventário
- Seleção múltipla de itens
- Aplicação de ações em lote:
  - Pedidos de venda
  - Retenções (holds)
  - Transferências entre localizações
  - Atualização de números de compartimento

### 1.2 Gestão de Medidas e Dimensões

**Funcionalidade: Rastreamento de Tamanhos**
- Registro de tamanho comprado
- Registro de tamanho recebido
- Registro de tamanho vendido
- Registro de tamanho devolvido
- Cálculo automático de diferenças

**Funcionalidade: Gestão de Tolerâncias**
- Registro de defeitos/blemishes
- Entrada de tolerâncias por defeito
- Ajuste automático de preço baseado em tolerâncias
- Cálculo de área utilizável

**Funcionalidade: Múltiplas Unidades de Medida**
- Configuração de unidade primária
- Configuração de unidades alternativas
- Conversão automática entre unidades
- Unidades de picking específicas
- Suporte para:
  - Metragem quadrada (sq ft)
  - Número de lajes
  - Peso
  - Volume
  - Unidades customizadas

### 1.3 Rastreamento no Nível de Item

**Funcionalidade: Identificação Única de Lajes**
- ID único para cada laje individual
- Rastreamento de histórico completo da laje
- Localização atual da laje
- Status da laje (disponível, reservada, vendida, etc.)

**Funcionalidade: Características Individuais**
- Dimensões específicas (comprimento x largura x espessura)
- Qualidade/grau
- Cor/tonalidade
- Padrão/veio
- Acabamento
- Origem/quarry
- Notas específicas

### 1.4 Ajustes de Inventário

**Funcionalidade: Tipos de Ajustes**
- Write-off (baixa por perda)
- Revalorização (ajuste de valor)
- Reclassificação (mudança de categoria)
- Divisão de lajes (split)
- Combinação de lajes

**Funcionalidade: Motivos de Ajuste**
- Quebra/dano
- Roubo/perda
- Erro de contagem
- Deterioração
- Amostra
- Uso interno
- Outros (customizável)

**Funcionalidade: Aprovação de Ajustes**
- Workflow de aprovação
- Níveis de autorização
- Auditoria de ajustes
- Relatórios de ajustes

### 1.5 Contagem e Reconciliação

**Funcionalidade: Contagens Cíclicas**
- Agendamento de contagens por compartimento
- Agendamento de contagens por produto
- Contagens periódicas automáticas
- Priorização de itens de alto valor
- Rotação de áreas de contagem

**Funcionalidade: Reconciliação de Inventário**
- Sessões de reconciliação
- Suporte para múltiplas equipes de contagem
- Combinação de resultados de múltiplas equipes
- Relatório de discrepâncias
- Relatório de itens ausentes
- Relatório de itens não registrados

**Funcionalidade: Variância de Inventário**
- Cálculo automático de variâncias
- Análise de causas de variância
- Relatórios de variância por período
- Alertas de variâncias significativas

### 1.6 Transferências de Inventário

**Funcionalidade: Transferências entre Localizações**
- Criação de ordem de transferência
- Seleção de itens para transferência
- Confirmação de envio
- Confirmação de recebimento
- Rastreamento em trânsito
- Atualização automática de inventário

**Funcionalidade: Transferências Internas**
- Mudança de compartimento
- Mudança de área no armazém
- Reorganização de layout
- Histórico de movimentações

---

## MÓDULO 2: CÓDIGO DE BARRAS (BAR-CODING)

### 2.1 Escaneamento em Tempo Real

**Funcionalidade: Escaneamento Direto**
- Escaneamento via módulo web
- Escaneamento via scanner Bluetooth + tablet
- Criação de transações em tempo real
- Reconciliação ao vivo
- Feedback imediato de status

**Funcionalidade: Tipos de Transações via Escaneamento**
- Recebimento de inventário
- Vendas
- Transferências
- Ajustes
- Contagens
- Picking para pedidos

### 2.2 Escaneamento em Lote

**Funcionalidade: Modo Batch**
- Escaneamento offline
- Armazenamento local no scanner
- Upload em lote para o sistema
- Processamento em massa
- Ideal para reconciliação completa

**Funcionalidade: Gestão de Sessões Batch**
- Criação de sessão
- Atribuição de operador
- Atribuição de área/compartimento
- Finalização de sessão
- Validação de dados

### 2.3 Simbologias e Padrões

**Funcionalidade: Suporte a Múltiplas Simbologias**
- Code 39
- Code 39 Extended
- Code 128
- EAN-13
- UPC-A
- QR Code (se aplicável)
- Simbologias customizadas

**Funcionalidade: Configuração de Padrões**
- Definição de formato de código
- Prefixos e sufixos
- Dígitos verificadores
- Estrutura de dados no código

### 2.4 Etiquetas de Código de Barras

**Funcionalidade: Formatos de Etiquetas**
- Templates de etiquetas por tipo de produto
- Tamanhos de etiquetas configuráveis
- Layouts customizáveis
- Suporte para múltiplas impressoras

**Funcionalidade: Informações nas Etiquetas**
- Código de barras
- Nome do produto
- SKU
- Dimensões
- Preço
- Localização
- Data de recebimento
- Fornecedor
- Número de lote
- Informações customizadas

**Funcionalidade: Impressão de Etiquetas**
- Impressão individual
- Impressão em lote
- Reimpressão de etiquetas
- Impressão automática no recebimento
- Fila de impressão

### 2.5 Dispositivos Suportados

**Funcionalidade: Scanners Com Fio**
- Scanners USB
- Scanners seriais
- Scanners PS/2
- Configuração plug-and-play

**Funcionalidade: Scanners Bluetooth**
- Pareamento com tablets
- Pareamento com smartphones
- Pareamento com computadores
- Gestão de bateria
- Sincronização de dados

**Funcionalidade: Scanners Batch**
- Memória interna
- Capacidade de armazenamento
- Transferência de dados via USB/Bluetooth
- Configuração de modos de escaneamento

---

## MÓDULO 3: CONTABILIDADE (ACCOUNTING)

### 3.1 Contas a Receber (AR)

**Funcionalidade: Gestão de AR**
- Registro de faturas
- Rastreamento de pagamentos
- Cálculo de saldo devedor
- Aging de contas
- Histórico completo de transações

**Funcionalidade: Relatórios de AR**
- Relatório detalhado de AR
- Relatório resumido de AR
- Fluxograma do ciclo de AR
- Aging report (30/60/90/120 dias)
- Análise de inadimplência

**Funcionalidade: Recebimento de Depósitos**
- Depósitos para pedidos de venda
- Depósitos antes do faturamento
- Crédito automático na conta do cliente
- Vinculação a pedido específico
- Rastreamento de depósitos pendentes

**Funcionalidade: Pagamentos de Clientes**
- Registro de pagamentos recebidos
- Múltiplos métodos de pagamento:
  - Dinheiro
  - Cheque
  - Cartão de crédito
  - Transferência bancária
  - ACH
  - Outros
- Pagamentos parciais
- Pagamentos em múltiplas parcelas
- Aplicação de pagamento a múltiplas faturas
- Créditos e descontos

**Funcionalidade: Notas de Crédito**
- Emissão de notas de crédito
- Aplicação de créditos a faturas
- Reembolsos
- Rastreamento de créditos não aplicados

### 3.2 Contas a Pagar (AP)

**Funcionalidade: Gestão de AP**
- Registro de contas de fornecedores
- Rastreamento de pagamentos devidos
- Cálculo de saldo a pagar
- Aging de contas a pagar
- Histórico de transações com fornecedores

**Funcionalidade: Relatórios de AP**
- Relatório detalhado de AP
- Relatório resumido de AP
- Fluxograma do ciclo de AP
- Análise de vencimentos
- Projeção de fluxo de caixa

**Funcionalidade: Gestão de Fornecedores Não-Inventário**
- Registro de vendors/fornecedores de serviços
- Entrada de contas/bills
- Rastreamento de vencimentos
- Separação de fornecedores de inventário vs. não-inventário
- Categorização de despesas

**Funcionalidade: Pagamentos e Cheques**
- Pagamentos a fornecedores de inventário
- Pagamentos a vendors não-inventário
- Pagamentos a clientes (reembolsos)
- Aplicação de pagamentos a:
  - Compras de inventário
  - Contas/bills
  - Notas de crédito de clientes
- Impressão de cheques
- Múltiplos formatos de cheque
- Numeração automática de cheques
- Registro de cheques emitidos

### 3.3 Razão Geral (General Ledger)

**Funcionalidade: Plano de Contas**
- Estrutura hierárquica de contas
- Contas de ativo, passivo, patrimônio, receita e despesa
- Subcontas ilimitadas
- Contas ativas e inativas
- Importação/exportação de plano de contas

**Funcionalidade: Contas de Vínculo Padrão**
- Configuração de contas padrão para transações
- Vínculo automático de transações ao GL
- Contas para:
  - Vendas
  - Custo de mercadorias vendidas
  - Inventário
  - Contas a receber
  - Contas a pagar
  - Descontos
  - Fretes
  - Impostos
  - Outras transações

**Funcionalidade: Lançamentos Contábeis (Journal Entries)**
- Entrada manual de lançamentos
- Seleção de contas do plano de contas
- Débitos e créditos
- Vinculação a cliente ou fornecedor
- Data de lançamento
- Descrição/memo
- Anexos de documentos
- Validação de balanceamento

**Funcionalidade: Lançamentos Reversos**
- Reversão de lançamentos anteriores
- Lançamento automático de reversão
- Rastreamento de lançamentos revertidos
- Auditoria de reversões

**Funcionalidade: Lançamentos Periódicos**
- Configuração de lançamentos recorrentes
- Frequência (mensal, trimestral, anual, etc.)
- Lançamento automático
- Revisão antes de postar
- Gestão de templates de lançamentos

### 3.4 Reconciliação Bancária

**Funcionalidade: Processo de Reconciliação**
- Seleção de conta bancária
- Entrada de saldo do extrato
- Marcação de pagamentos compensados
- Marcação de depósitos compensados
- Cálculo automático de diferenças
- Identificação de discrepâncias

**Funcionalidade: Itens Não Compensados**
- Listagem de cheques não compensados
- Listagem de depósitos em trânsito
- Aging de itens não compensados
- Alertas de itens antigos não compensados

### 3.5 Demonstrações Financeiras

**Funcionalidade: Balanço Patrimonial**
- Ativos, passivos e patrimônio líquido
- Comparação entre períodos
- Análise vertical e horizontal
- Exportação para Excel/PDF

**Funcionalidade: Demonstração de Resultados**
- Receitas, custos e despesas
- Lucro bruto e líquido
- Comparação entre períodos
- Análise de margens
- Drill-down para detalhes

**Funcionalidade: Demonstração de Fluxo de Caixa**
- Atividades operacionais
- Atividades de investimento
- Atividades de financiamento
- Análise de liquidez

**Funcionalidade: Análises Financeiras**
- Índices financeiros
- Análise de tendências
- Projeções
- Dashboards financeiros

---

## MÓDULO 4: COMPRAS (PURCHASING)

### 4.1 Gestão de Pedidos de Compra (PO)

**Funcionalidade: Criação de PO**
- Seleção de fornecedor
- Adição de produtos
- Especificação de quantidades
- Definição de preços
- Termos de pagamento
- Data de entrega esperada
- Endereço de entrega
- Instruções especiais

**Funcionalidade: Tipos de PO**
- PO padrão (reposição de estoque)
- PO vinculado a pedido de venda
- PO para projeto específico
- PO de consignação
- PO de importação

**Funcionalidade: Aprovação de PO**
- Workflow de aprovação
- Níveis de autorização baseados em valor
- Notificações de aprovação pendente
- Histórico de aprovações

**Funcionalidade: Gestão de Status de PO**
- Rascunho
- Pendente de aprovação
- Aprovado
- Enviado ao fornecedor
- Parcialmente recebido
- Totalmente recebido
- Cancelado
- Fechado

**Funcionalidade: Comunicação com Fornecedores**
- Envio de PO por email
- Envio de PO por fax
- Impressão de PO
- Confirmação de recebimento pelo fornecedor
- Atualizações de status

### 4.2 Recebimento de Inventário

**Funcionalidade: Processo de Recebimento**
- Seleção de PO para recebimento
- Escaneamento de código de barras
- Entrada manual de itens
- Verificação de quantidades
- Verificação de qualidade
- Registro de dimensões reais
- Registro de condições

**Funcionalidade: Recebimento Parcial**
- Recebimento de parte do pedido
- Rastreamento de itens pendentes
- Backorders
- Notificações de itens faltantes

**Funcionalidade: Discrepâncias no Recebimento**
- Registro de itens danificados
- Registro de itens incorretos
- Registro de quantidades incorretas
- Processo de devolução
- Processo de reclamação

**Funcionalidade: Atualização Automática**
- Atualização de níveis de inventário
- Atualização de contas a pagar
- Atualização de custos
- Geração de etiquetas de código de barras
- Atribuição de localização no armazém

### 4.3 Gestão de Fornecedores

**Funcionalidade: Cadastro de Fornecedores**
- Informações básicas (nome, endereço, contato)
- Múltiplos contatos
- Termos de pagamento padrão
- Métodos de envio preferidos
- Tempo de lead padrão
- Notas e instruções especiais

**Funcionalidade: Avaliação de Fornecedores**
- Histórico de compras
- Avaliação de desempenho
- Qualidade de produtos
- Pontualidade de entregas
- Precisão de pedidos
- Atendimento ao cliente

**Funcionalidade: Catálogo de Produtos do Fornecedor**
- Produtos disponíveis
- Preços negociados
- Códigos de produto do fornecedor
- Mapeamento para SKUs internos
- Imagens de produtos
- Especificações

### 4.4 Análise de Compras

**Funcionalidade: Relatórios de Compras**
- Histórico de compras por fornecedor
- Histórico de compras por produto
- Análise de preços
- Análise de volumes
- Tendências de compras

**Funcionalidade: Gestão de Custos**
- Rastreamento de custos por produto
- Análise de variação de custos
- Comparação de preços entre fornecedores
- Oportunidades de economia

---

## MÓDULO 5: PRÉ-VENDAS (PRE-SALES)

### 5.1 Gestão de Cotações (Quotes)

**Funcionalidade: Criação de Cotações**
- Seleção de cliente ou lead
- Adição de produtos
- Cálculo de quantidades necessárias
- Definição de preços
- Aplicação de descontos
- Cálculo de impostos
- Cálculo de frete
- Termos e condições

**Funcionalidade: Tipos de Cotações**
- Cotação simples
- Cotação com múltiplas opções
- Cotação para projeto
- Cotação de renovação
- Cotação competitiva

**Funcionalidade: Apresentação de Cotações**
- Geração de documento de cotação
- Templates customizáveis
- Inclusão de imagens de produtos
- Inclusão de termos e condições
- Envio por email
- Impressão

**Funcionalidade: Acompanhamento de Cotações**
- Status da cotação (enviada, visualizada, aceita, rejeitada)
- Lembretes de follow-up
- Histórico de comunicações
- Taxa de conversão
- Análise de motivos de perda

**Funcionalidade: Conversão de Cotações**
- Conversão para pedido de venda
- Transferência automática de itens
- Transferência de termos
- Vinculação entre cotação e pedido

### 5.2 Gestão de Amostras

**Funcionalidade: Controle de Amostras**
- Registro de amostra enviada
- Cliente/prospect
- Produto
- Quantidade
- Data de envio
- Data de retorno esperada
- Propósito da amostra

**Funcionalidade: Rastreamento de Amostras**
- Status atual (enviada, com cliente, retornada, perdida)
- Localização
- Lembretes de retorno
- Alertas de amostras vencidas
- Processo de cobrança de amostras não retornadas

**Funcionalidade: Análise de Amostras**
- Taxa de conversão de amostras
- Produtos mais solicitados como amostra
- Tempo médio de retenção
- Custo de programa de amostras

### 5.3 Gestão de Leads

**Funcionalidade: Cadastro de Leads**
- Informações de contato
- Fonte do lead
- Interesse/necessidade
- Estágio no funil de vendas
- Atribuição a vendedor
- Prioridade

**Funcionalidade: Qualificação de Leads**
- Critérios de qualificação
- Pontuação de leads
- Classificação (quente, morno, frio)
- Conversão para cliente

**Funcionalidade: Nurturing de Leads**
- Histórico de interações
- Agendamento de follow-ups
- Campanhas de email
- Conteúdo educacional

---

## MÓDULO 6: VENDAS (SALES)

### 6.1 Pedidos de Venda (Sale Orders)

**Funcionalidade: Criação de Pedidos**
- Seleção de cliente
- Adição de produtos/lajes
- Seleção de inventário específico
- Cálculo de quantidades
- Definição de preços
- Aplicação de descontos
- Cálculo de impostos
- Cálculo de frete
- Termos de pagamento
- Data de entrega

**Funcionalidade: Tipos de Pedidos**
- Pedido de venda padrão
- Pedido de projeto/instalação
- Pedido de reposição
- Pedido de exportação
- Pedido de consignação

**Funcionalidade: Configuração de Pedidos**
- Múltiplas linhas de produto
- Produtos com configurações especiais
- Serviços adicionais (corte, polimento, instalação)
- Acessórios e materiais relacionados
- Instruções especiais

**Funcionalidade: Gestão de Status de Pedidos**
- Rascunho
- Confirmado
- Em produção
- Pronto para entrega
- Parcialmente entregue
- Totalmente entregue
- Faturado
- Pago
- Cancelado

**Funcionalidade: Retenções (Holds)**
- Reserva de inventário para pedido
- Retenção temporária
- Liberação de retenção
- Expiração automática de retenções
- Priorização de retenções

### 6.2 Faturamento

**Funcionalidade: Geração de Faturas**
- Faturamento de pedido completo
- Faturamento parcial
- Faturamento de múltiplos pedidos
- Faturamento recorrente
- Faturamento de serviços

**Funcionalidade: Documento de Fatura**
- Templates customizáveis
- Informações detalhadas de itens
- Subtotais e totais
- Impostos discriminados
- Termos de pagamento
- Instruções de pagamento
- Notas e termos

**Funcionalidade: Envio de Faturas**
- Envio por email
- Envio por fax
- Impressão
- Portal do cliente
- Integração com sistemas de pagamento online

### 6.3 Gestão de Clientes

**Funcionalidade: Cadastro de Clientes**
- Informações básicas (nome, endereço, contato)
- Tipo de cliente (residencial, comercial, construtor, designer, etc.)
- Múltiplos contatos
- Múltiplos endereços (cobrança, entrega)
- Termos de pagamento
- Limite de crédito
- Preferências de comunicação

**Funcionalidade: Histórico do Cliente**
- Histórico de compras
- Histórico de pagamentos
- Histórico de comunicações
- Histórico de reclamações/problemas
- Histórico de devoluções

**Funcionalidade: Análise de Clientes**
- Valor total de compras
- Frequência de compras
- Produtos preferidos
- Margem de lucro por cliente
- Classificação de clientes (A, B, C)
- Análise de lifetime value

**Funcionalidade: Segmentação de Clientes**
- Segmentação por tipo
- Segmentação por volume
- Segmentação por localização
- Segmentação por produtos comprados
- Campanhas direcionadas

### 6.4 Devoluções e Créditos

**Funcionalidade: Gestão de Devoluções**
- Autorização de devolução
- Motivo da devolução
- Inspeção de itens devolvidos
- Retorno ao inventário
- Reposição
- Reembolso

**Funcionalidade: Notas de Crédito**
- Emissão de crédito
- Aplicação a fatura
- Reembolso em dinheiro
- Crédito para compras futuras

---

## MÓDULO 7: ENTREGAS (DELIVERIES)

### 7.1 Planejamento de Entregas

**Funcionalidade: Calendário de Entregas**
- Visualização de todas as entregas agendadas
- Visualização por dia, semana, mês
- Código de cores por status
- Detalhes rápidos ao clicar
- Drag-and-drop para reagendar

**Funcionalidade: Agendamento de Entregas**
- Seleção de pedidos para entrega
- Definição de data e janela de horário
- Atribuição de caminhão/veículo
- Atribuição de motorista/equipe
- Instruções especiais de entrega
- Requisitos especiais (empilhadeira, guindaste, etc.)

**Funcionalidade: Zonas de Entrega**
- Definição de zonas geográficas
- Dias de entrega por zona
- Custos de frete por zona
- Tempo estimado por zona
- Restrições por zona

### 7.2 Rotas de Entrega

**Funcionalidade: Otimização de Rotas**
- Seleção de múltiplas entregas
- Agrupamento por zona
- Cálculo de rota otimizada
- Consideração de janelas de horário
- Consideração de restrições de tráfego
- Estimativa de tempo total

**Funcionalidade: Sequenciamento de Carga**
- Ordem de carregamento baseada na rota
- Lista de embalagem sequenciada
- Instruções de carregamento
- Consideração de peso e volume
- Consideração de fragilidade

**Funcionalidade: Documentação de Entrega**
- Lista de embalagem (packing list)
- Manifesto de entrega
- Comprovante de entrega
- Instruções de entrega
- Formulários de assinatura

### 7.3 Execução de Entregas

**Funcionalidade: Rastreamento de Entregas**
- Status em tempo real
- Localização do caminhão (se integrado com GPS)
- Entregas completadas
- Entregas pendentes
- Problemas/atrasos

**Funcionalidade: Confirmação de Entrega**
- Registro de entrega completada
- Assinatura do cliente
- Foto de comprovação
- Horário de entrega
- Notas de entrega

**Funcionalidade: Gestão de Problemas**
- Cliente ausente
- Endereço incorreto
- Recusa de entrega
- Danos durante transporte
- Itens incorretos
- Reagendamento

### 7.4 Gestão de Frota

**Funcionalidade: Cadastro de Veículos**
- Informações do veículo
- Capacidade de carga
- Dimensões
- Equipamentos especiais
- Status (disponível, em uso, manutenção)

**Funcionalidade: Manutenção de Veículos**
- Agendamento de manutenção
- Histórico de manutenção
- Custos de manutenção
- Alertas de manutenção preventiva

**Funcionalidade: Gestão de Motoristas**
- Cadastro de motoristas
- Licenças e certificações
- Disponibilidade
- Histórico de entregas
- Avaliação de desempenho

---

## MÓDULO 8: AGENDAMENTO (SCHEDULING)

### 8.1 Agendamento de Trabalhos

**Funcionalidade: Calendário de Trabalhos**
- Visualização de todos os trabalhos agendados
- Calendário de campo (field calendar)
- Calendário de oficina (shop calendar)
- Múltiplas visualizações (dia, semana, mês)
- Código de cores por tipo de trabalho

**Funcionalidade: Tipos de Trabalhos**
- Medição/template
- Instalação
- Digitalização
- Corte
- Trabalho em máquina CNC
- Polimento
- Acabamento
- Outros (customizáveis)

**Funcionalidade: Agendamento de Recursos**
- Atribuição de equipe
- Atribuição de máquina
- Atribuição de caminhão
- Atribuição de ferramentas/equipamentos
- Verificação de disponibilidade

**Funcionalidade: Limites e Capacidades**
- Capacidade máxima por equipe
- Capacidade máxima por máquina
- Capacidade máxima por dia
- Prevenção de overbooking
- Alertas de capacidade

**Funcionalidade: Dependências de Trabalhos**
- Sequenciamento de tarefas
- Pré-requisitos
- Trabalhos bloqueados
- Notificações de liberação

### 8.2 Gestão de Equipes

**Funcionalidade: Cadastro de Equipes**
- Membros da equipe
- Habilidades/especialidades
- Disponibilidade
- Capacidade de trabalho
- Equipamentos atribuídos

**Funcionalidade: Agendamento de Equipes**
- Atribuição a trabalhos
- Calendário individual
- Calendário de equipe
- Tempo de viagem
- Horas trabalhadas

**Funcionalidade: Desempenho de Equipes**
- Trabalhos completados
- Tempo médio por trabalho
- Qualidade do trabalho
- Feedback de clientes
- Produtividade

### 8.3 Gestão de Máquinas e Equipamentos

**Funcionalidade: Cadastro de Máquinas**
- Tipo de máquina
- Capacidades
- Status (disponível, em uso, manutenção)
- Localização
- Operadores qualificados

**Funcionalidade: Agendamento de Máquinas**
- Reserva de tempo de máquina
- Sequenciamento de trabalhos
- Tempo de setup
- Tempo de operação
- Tempo de limpeza

**Funcionalidade: Manutenção de Máquinas**
- Manutenção preventiva
- Manutenção corretiva
- Histórico de manutenção
- Custos de manutenção
- Downtime

---

## MÓDULO 9: MÚLTIPLAS LOCALIZAÇÕES (MULTIPLE LOCATIONS)

### 9.1 Gestão de Localizações

**Funcionalidade: Tipos de Localizações**
- Armazém (warehouse)
- Showroom
- Oficina (shop)
- Fábrica (factory)
- Localização de cliente (consignação)
- Localização de fornecedor (consignação)
- Outras (customizáveis)

**Funcionalidade: Configuração de Localizações**
- Informações básicas (nome, endereço, contato)
- Tipo de localização
- Localização pai (parent location)
- Capacidade de armazenamento
- Equipamentos disponíveis
- Equipe atribuída
- Horário de operação

**Funcionalidade: Localizações Pai**
- Definição de localização pai para clientes
- Atribuição de cliente a múltiplas localizações
- Roteamento de pedidos
- Consolidação de relatórios

### 9.2 Transferências entre Localizações

**Funcionalidade: Ordens de Transferência**
- Criação de ordem de transferência
- Localização de origem
- Localização de destino
- Seleção de itens
- Quantidades
- Motivo da transferência
- Data de transferência

**Funcionalidade: Processo de Transferência**
- Confirmação de envio
- Rastreamento em trânsito
- Confirmação de recebimento
- Atualização automática de inventário
- Documentação de transferência

**Funcionalidade: Transferências Automáticas**
- Regras de reabastecimento
- Níveis mínimos por localização
- Transferências automáticas
- Notificações de transferência necessária

### 9.3 Consolidação e Relatórios

**Funcionalidade: Visão Consolidada**
- Inventário total em todas as localizações
- Vendas consolidadas
- Compras consolidadas
- Finanças consolidadas
- Dashboards consolidados

**Funcionalidade: Relatórios por Localização**
- Desempenho por localização
- Comparação entre localizações
- Análise de rentabilidade por localização
- Análise de eficiência por localização

**Funcionalidade: Alocação de Custos**
- Custos diretos por localização
- Alocação de custos compartilhados
- Análise de centro de custos
- Rentabilidade por localização

---

## MÓDULO 10: RELATÓRIOS (REPORTS)

### 10.1 Relatórios Financeiros

**Funcionalidade: Demonstrações Padrão**
- Balanço patrimonial
- Demonstração de resultados
- Demonstração de fluxo de caixa
- Demonstração de mutações do patrimônio líquido
- Notas explicativas

**Funcionalidade: Relatórios de AR/AP**
- Aging de contas a receber
- Aging de contas a pagar
- Projeção de fluxo de caixa
- Análise de inadimplência
- Histórico de pagamentos

**Funcionalidade: Análises Financeiras**
- Índices de liquidez
- Índices de rentabilidade
- Índices de endividamento
- Índices de atividade
- Análise de tendências

### 10.2 Relatórios Operacionais

**Funcionalidade: Relatórios de Inventário**
- Inventário atual por produto
- Inventário por localização
- Movimentação de inventário
- Análise ABC de inventário
- Inventário de baixo giro
- Inventário obsoleto
- Valorização de inventário

**Funcionalidade: Relatórios de Vendas**
- Vendas por período
- Vendas por produto
- Vendas por cliente
- Vendas por vendedor
- Vendas por localização
- Análise de margem
- Análise de tendências

**Funcionalidade: Relatórios de Compras**
- Compras por período
- Compras por fornecedor
- Compras por produto
- Análise de preços
- Análise de desempenho de fornecedores

**Funcionalidade: Relatórios de Produção**
- Trabalhos completados
- Tempo de produção
- Eficiência de máquinas
- Eficiência de equipes
- Análise de capacidade
- Análise de gargalos

### 10.3 Relatórios Customizados

**Funcionalidade: Construtor de Relatórios**
- Seleção de campos
- Filtros customizados
- Agrupamentos
- Ordenação
- Cálculos customizados
- Formatação

**Funcionalidade: Salvamento de Relatórios**
- Salvar configuração de relatório
- Biblioteca de relatórios
- Compartilhamento de relatórios
- Agendamento de relatórios
- Envio automático por email

**Funcionalidade: Exportação de Relatórios**
- Exportação para Excel
- Exportação para PDF
- Exportação para CSV
- Impressão
- Envio por email

### 10.4 Dashboards e Analytics

**Funcionalidade: Dashboards Interativos**
- KPIs principais
- Gráficos e visualizações
- Filtros interativos
- Drill-down para detalhes
- Atualização em tempo real

**Funcionalidade: Análises Avançadas**
- Análise de tendências
- Análise de sazonalidade
- Previsões
- Análise de correlações
- Análise de segmentação

---

## MÓDULO 11: EMAIL E FAX

### 11.1 Envio de Documentos

**Funcionalidade: Tipos de Documentos**
- Cotações
- Pedidos de compra
- Pedidos de venda
- Faturas
- Comprovantes de entrega
- Extratos de conta
- Relatórios

**Funcionalidade: Envio por Email**
- Envio direto do sistema
- Seleção de destinatários
- Assunto e corpo customizáveis
- Anexos
- Templates de email
- Histórico de emails enviados

**Funcionalidade: Envio por Fax**
- Integração com serviço de fax
- Envio direto do sistema
- Confirmação de envio
- Histórico de faxes enviados

### 11.2 Notificações Automáticas

**Funcionalidade: Tipos de Notificações**
- Confirmação de pedido
- Atualização de status de pedido
- Notificação de envio
- Notificação de entrega
- Lembretes de pagamento
- Alertas de vencimento
- Notificações de baixo estoque

**Funcionalidade: Configuração de Notificações**
- Eventos que disparam notificações
- Destinatários
- Templates de mensagem
- Frequência
- Condições

**Funcionalidade: Gestão de Templates**
- Criação de templates
- Edição de templates
- Variáveis dinâmicas
- Formatação HTML
- Biblioteca de templates

---

## MÓDULO 12: SEGURANÇA E CONTROLE DE ACESSO

### 12.1 Gestão de Usuários

**Funcionalidade: Cadastro de Usuários**
- Informações básicas
- Credenciais de login
- Email
- Telefone
- Departamento
- Cargo
- Status (ativo, inativo)

**Funcionalidade: Grupos de Usuários**
- Criação de grupos
- Atribuição de usuários a grupos
- Grupos baseados em função/departamento
- Herança de permissões

### 12.2 Controle de Acesso

**Funcionalidade: Privilégios de Acesso**
- Mais de 200 privilégios granulares
- Acesso a módulos
- Acesso a funcionalidades específicas
- Permissões de visualização
- Permissões de edição
- Permissões de exclusão
- Permissões de aprovação

**Funcionalidade: Níveis de Acesso**
- Administrador completo
- Gerente
- Supervisor
- Usuário padrão
- Usuário limitado
- Somente leitura
- Níveis customizados

**Funcionalidade: Restrições por Dados**
- Acesso a localizações específicas
- Acesso a departamentos específicos
- Acesso a clientes específicos
- Acesso a faixas de valores
- Filtros de dados baseados em permissões

### 12.3 Autenticação e Senhas

**Funcionalidade: Políticas de Senha**
- Comprimento mínimo
- Complexidade (maiúsculas, minúsculas, números, símbolos)
- Expiração de senha
- Histórico de senhas
- Bloqueio após tentativas falhas

**Funcionalidade: Autenticação**
- Login com usuário e senha
- Autenticação de dois fatores (se disponível)
- Integração com SSO (se disponível)
- Timeout de sessão
- Logout automático

**Funcionalidade: Segurança por IP**
- Whitelist de IPs
- Blacklist de IPs
- Restrições por localização geográfica
- Acesso remoto controlado
- VPN (se aplicável)

### 12.4 Auditoria e Logs

**Funcionalidade: Logs de Acesso**
- Registro de logins
- Registro de logouts
- Endereço IP
- Data e hora
- Tentativas falhas
- Histórico de sessões

**Funcionalidade: Logs de Atividades**
- Ações realizadas
- Usuário responsável
- Data e hora
- Dados antes/depois (para edições)
- Trilha de auditoria completa

**Funcionalidade: Relatórios de Auditoria**
- Atividades por usuário
- Atividades por período
- Atividades por tipo
- Atividades suspeitas
- Análise de segurança

---

## MÓDULO 13: MÓDULOS ADICIONAIS (ADD-ON MODULES)

### 13.1 Consignação Externa (Outward Consignment)

**Funcionalidade: Gestão de Consignação**
- Criação de acordo de consignação
- Seleção de inventário para consignação
- Cliente/localização de consignação
- Termos de consignação
- Período de consignação

**Funcionalidade: Rastreamento de Consignação**
- Inventário em consignação por cliente
- Inventário em consignação por localização
- Status de itens em consignação
- Vendas de itens consignados
- Devoluções de consignação

**Funcionalidade: Faturamento de Consignação**
- Faturamento de itens vendidos
- Período de faturamento
- Relatórios de vendas de consignação
- Reconciliação de consignação

### 13.2 Consignação Interna (Inward Consignment)

**Funcionalidade: Recebimento de Consignação**
- Registro de inventário recebido em consignação
- Fornecedor
- Termos de consignação
- Período de consignação
- Localização de armazenamento

**Funcionalidade: Uso de Inventário Consignado**
- Seleção de inventário consignado para vendas
- Rastreamento de uso
- Cálculo de valores devidos
- Devolução de itens não utilizados

**Funcionalidade: Pagamento de Consignação**
- Cálculo de valores devidos ao fornecedor
- Período de pagamento
- Relatórios de uso de consignação
- Reconciliação com fornecedor

### 13.3 Portal do Cliente (Customer Login)

**Funcionalidade: Acesso do Cliente**
- Criação de conta para cliente
- Login seguro
- Recuperação de senha
- Perfil do cliente

**Funcionalidade: Visualização de Informações**
- Pedidos atuais
- Histórico de pedidos
- Faturas pendentes
- Histórico de pagamentos
- Extratos de conta
- Produtos favoritos

**Funcionalidade: Ações do Cliente**
- Rastreamento de pedidos
- Download de faturas
- Solicitação de cotações
- Visualização de catálogo de produtos
- Atualização de informações de conta

### 13.4 Portal do Fornecedor (Supplier Login)

**Funcionalidade: Acesso do Fornecedor**
- Criação de conta para fornecedor
- Login seguro
- Perfil do fornecedor

**Funcionalidade: Visualização de Informações**
- Pedidos de compra atuais
- Histórico de pedidos de compra
- Pagamentos pendentes
- Histórico de pagamentos
- Extratos de conta

**Funcionalidade: Ações do Fornecedor**
- Confirmação de pedidos
- Atualização de status de pedidos
- Envio de faturas
- Atualização de catálogo de produtos
- Comunicação com comprador

### 13.5 Módulo CRM

**Funcionalidade: Gestão de Leads**
- Captura de leads
- Qualificação de leads
- Pontuação de leads
- Atribuição de leads
- Conversão de leads

**Funcionalidade: Gestão de Oportunidades**
- Criação de oportunidades
- Estágios de vendas
- Probabilidade de fechamento
- Valor estimado
- Data de fechamento esperada
- Atividades relacionadas

**Funcionalidade: Gestão de Atividades**
- Tarefas
- Compromissos
- Chamadas
- Emails
- Reuniões
- Lembretes

**Funcionalidade: Funil de Vendas**
- Visualização de pipeline
- Análise de funil
- Taxa de conversão por estágio
- Tempo médio por estágio
- Previsão de vendas

**Funcionalidade: Campanhas de Marketing**
- Criação de campanhas
- Segmentação de audiência
- Execução de campanhas
- Rastreamento de resultados
- ROI de campanhas

### 13.6 Módulo Mobile

**Funcionalidade: Interface Móvel**
- Interface otimizada para smartphones
- Interface otimizada para tablets
- Design responsivo
- Touch-friendly

**Funcionalidade: Funcionalidades Móveis**
- Acesso a inventário
- Criação de pedidos
- Visualização de pedidos
- Escaneamento de código de barras
- Captura de assinaturas
- Captura de fotos
- GPS/localização

**Funcionalidade: Modo Offline**
- Sincronização de dados
- Trabalho offline
- Sincronização ao reconectar
- Resolução de conflitos

### 13.7 Conexão com Website (Web Site Connect)

**Funcionalidade: Integração com E-commerce**
- Sincronização de catálogo de produtos
- Sincronização de preços
- Sincronização de disponibilidade de inventário
- Sincronização de pedidos
- Atualização de status de pedidos

**Funcionalidade: Gestão de Conteúdo**
- Publicação de produtos
- Imagens de produtos
- Descrições de produtos
- Especificações
- Categorização

**Funcionalidade: Sincronização de Dados**
- Sincronização em tempo real
- Sincronização agendada
- Sincronização bidirecional
- Resolução de conflitos
- Logs de sincronização

### 13.8 Livro de Visitas (Guest Book)

**Funcionalidade: Registro de Visitantes**
- Captura de informações de contato
- Nome
- Email
- Telefone
- Empresa
- Interesse/necessidade
- Como conheceu a empresa

**Funcionalidade: Gestão de Visitantes**
- Histórico de visitas
- Follow-up de visitantes
- Conversão de visitante em lead
- Análise de tráfego no showroom

### 13.9 Designer Virtual (Virtual Designer)

**Funcionalidade: Visualização de Produtos**
- Upload de foto do ambiente
- Seleção de produtos
- Aplicação de produtos no ambiente
- Ajuste de escala e posição
- Visualização realista

**Funcionalidade: Compartilhamento**
- Salvamento de designs
- Compartilhamento com clientes
- Envio por email
- Impressão
- Vinculação a cotações

---

## MÓDULO 14: REQUISITOS TÉCNICOS E INFRAESTRUTURA

### 14.1 Servidor

**Requisitos de Hospedagem**
- Servidores dedicados gerenciados
- Fornecedores recomendados: Rackspace, The Planet, Hostway
- Criptografia de dados de 128 bits
- Controles de acesso biométrico
- Sistemas de prevenção contra incêndio e inundações
- Redundância contínua do sistema (opcional)
- Backup diário de dados
- Backup noturno completo fora do estado (opcional)

**Especificações Técnicas**
- Sistema operacional: Linux/Unix ou Windows Server
- Banco de dados: SQL Server, MySQL, PostgreSQL (dependendo da implementação)
- Web server: Apache, Nginx, IIS
- Linguagens: PHP, ASP.NET, Java (dependendo da implementação)
- HTTPS obrigatório
- Certificado SSL

### 14.2 Cliente (Computador/Dispositivo)

**Requisitos Mínimos**
- Computador ou tablet
- Navegador de internet atualizado:
  - Google Chrome (recomendado)
  - Mozilla Firefox
  - Microsoft Edge
  - Safari
- Conexão à internet (banda larga recomendada)
- Nenhuma instalação de software necessária

**Requisitos Recomendados**
- Tela de pelo menos 13 polegadas para uso desktop
- Resolução mínima de 1280x720
- Conexão de internet de alta velocidade
- Impressora (para documentos e etiquetas)

### 14.3 Dispositivos Móveis

**Tablets Suportados**
- iPad (iOS)
- Tablets Android
- Tablets Windows
- Navegador móvel atualizado

**Smartphones Suportados**
- iPhone (iOS)
- Android
- Aplicativo web responsivo ou aplicativo nativo (módulo mobile)

### 14.4 Scanners de Código de Barras

**Tipos Suportados**
- Scanners USB com fio
- Scanners Bluetooth
- Scanners batch (memória interna)
- Scanners 1D (linear)
- Scanners 2D (imagem)

**Marcas/Modelos Recomendados**
- Zebra/Symbol
- Honeywell
- Datalogic
- Code
- Socket Mobile

### 14.5 Impressoras

**Impressoras de Documentos**
- Impressoras laser
- Impressoras jato de tinta
- Impressoras multifuncionais
- Suporte para impressão de cheques

**Impressoras de Etiquetas**
- Impressoras térmicas diretas
- Impressoras de transferência térmica
- Formatos suportados: 2"x1", 3"x2", 4"x6", etc.
- Marcas recomendadas: Zebra, Dymo, Brother

---

## MÓDULO 15: IMPLEMENTAÇÃO E MIGRAÇÃO DE DADOS

### 15.1 Processo de Implementação

**Fase 1: Planejamento**
- Análise de requisitos
- Definição de escopo
- Planejamento de recursos
- Cronograma
- Identificação de stakeholders

**Fase 2: Configuração**
- Setup de localizações (armazéns, showrooms, oficinas, fábricas)
- Configuração de padrões (defaults)
- Configuração de plano de contas
- Configuração de termos de pagamento
- Configuração de métodos de envio
- Configuração de impostos
- Configuração de usuários e permissões

**Fase 3: Migração de Dados**
- Transferência de dados estáticos:
  - Clientes
  - Fornecedores
  - Produtos/materiais
  - Plano de contas
- Transferência de dados dinâmicos (opcional):
  - Inventário atual
  - Transações abertas
  - Contas a receber
  - Contas a pagar
  - Histórico de transações

**Fase 4: Treinamento**
- Treinamento de administradores
- Treinamento por departamento:
  - Vendas
  - Compras
  - Inventário
  - Contabilidade
  - Produção
  - Entregas
- Treinamento online web-based
- Materiais de treinamento
- Sessões de Q&A

**Fase 5: Testes**
- Testes de funcionalidades
- Testes de integração
- Testes de desempenho
- Testes de usuário
- Correção de problemas

**Fase 6: Go-Live**
- Cutover final
- Suporte intensivo inicial
- Monitoramento
- Ajustes finos

**Fase 7: Pós-Implementação**
- Suporte contínuo
- Otimizações
- Treinamento adicional
- Revisão de processos

### 15.2 Linha do Tempo

**Implementação Típica**
- Acesso ao sistema pré-configurado: dias (não semanas)
- Implementação completa: menos da metade do tempo de soluções concorrentes
- Variação baseada em:
  - Tamanho da empresa
  - Número de localizações
  - Complexidade de processos
  - Volume de dados a migrar
  - Customizações necessárias

### 15.3 Suporte à Migração de Dados

**Análise de Dados Existentes**
- Identificação de fontes de dados
- Avaliação de qualidade de dados
- Identificação de dados mestres
- Identificação de dados transacionais

**Mapeamento de Dados**
- Mapeamento de campos
- Transformação de dados
- Validação de regras de negócio
- Tratamento de exceções

**Conversão de Dados**
- Extração de dados do sistema antigo
- Transformação de dados
- Limpeza de dados
- Carregamento no novo sistema
- Validação de dados migrados

**Validação e Reconciliação**
- Verificação de integridade
- Reconciliação de totais
- Testes de relatórios
- Aprovação de usuários

---

## MÓDULO 16: SUPORTE E MANUTENÇÃO

### 16.1 Suporte Técnico Anual

**Canais de Suporte**
- Telefone (toll-free)
- Email
- Portal de suporte online
- Chat (se disponível)

**Níveis de Suporte**
- Suporte técnico
- Suporte funcional
- Suporte de hardware (periféricos)
- Diagnóstico remoto

**Horário de Suporte**
- Horário comercial
- Suporte estendido (opcional)
- Suporte 24/7 (opcional)

**Rastreamento de Chamados**
- Sistema de tickets
- Priorização de chamados
- SLA (Service Level Agreement)
- Escalação
- Histórico de chamados

### 16.2 Suporte por Hora

**Serviços Disponíveis**
- Customizações
- Desenvolvimento de relatórios customizados
- Integrações
- Treinamento adicional
- Consultoria
- Otimização de processos

### 16.3 Atualizações e Upgrades

**Atualizações de Software**
- Atualizações automáticas
- Integração seamless
- Sem downtime (ou mínimo)
- Notas de release
- Comunicação de mudanças

**Novos Recursos**
- Rollout de novos módulos
- Melhorias de funcionalidades existentes
- Feedback de usuários
- Roadmap de produto

### 16.4 Manutenção Preventiva

**Atividades Regulares**
- Backup de dados
- Otimização de banco de dados
- Monitoramento de desempenho
- Atualização de segurança
- Testes de disaster recovery

---

## MÓDULO 17: PRECIFICAÇÃO E MODELOS DE NEGÓCIO

### 17.1 Fatores de Precificação

**Variáveis que Afetam o Preço**
- Número de usuários
- Número de localizações
- Módulos selecionados
- Volume de transações
- Volume de inventário
- Nível de customização
- Requisitos de integração
- Nível de suporte

### 17.2 Modelos de Licenciamento

**Possíveis Modelos**
- Licença perpétua
- Subscrição mensal
- Subscrição anual
- Por usuário
- Por localização
- Por módulo
- Combinações

### 17.3 Custos Adicionais

**Itens Não Incluídos no Preço Base**
- Hospedagem de servidor
- Hardware (scanners, impressoras)
- Customizações
- Integrações com sistemas de terceiros
- Treinamento adicional
- Suporte estendido
- Migração de dados complexa

---

## CONSIDERAÇÕES FINAIS PARA DESENVOLVIMENTO

### Arquitetura Recomendada

**Backend**
- Arquitetura de microserviços ou monolítica modular
- API RESTful para todas as operações
- Autenticação baseada em JWT ou OAuth2
- Banco de dados relacional (PostgreSQL, MySQL, SQL Server)
- Cache (Redis, Memcached)
- Fila de mensagens (RabbitMQ, Kafka) para operações assíncronas

**Frontend**
- Single Page Application (SPA) com React, Vue.js ou Angular
- Design responsivo (mobile-first)
- Progressive Web App (PWA) para funcionalidades offline
- State management (Redux, Vuex, NgRx)
- UI component library (Material-UI, Ant Design, Bootstrap)

**Infraestrutura**
- Cloud-based (AWS, Azure, Google Cloud)
- Containerização (Docker)
- Orquestração (Kubernetes)
- CI/CD pipeline
- Monitoramento e logging (ELK Stack, Prometheus, Grafana)
- CDN para assets estáticos

### Funcionalidades Críticas para MVP

1. **Gestão de Inventário** com rastreamento no nível de item
2. **Código de Barras** com escaneamento em tempo real
3. **Vendas** com cotações e pedidos
4. **Compras** com POs e recebimento
5. **Contabilidade Básica** (AR, AP, GL)
6. **Clientes e Fornecedores** (cadastros básicos)
7. **Usuários e Permissões** (segurança básica)
8. **Relatórios Básicos** (inventário, vendas, financeiro)

### Roadmap de Desenvolvimento Sugerido

**Fase 1 (MVP - 3-6 meses)**
- Core do sistema (autenticação, usuários, permissões)
- Gestão de inventário básica
- Código de barras
- Vendas básicas
- Compras básicas
- Relatórios essenciais

**Fase 2 (6-9 meses)**
- Contabilidade completa
- Múltiplas localizações
- Entregas e agendamento
- Relatórios avançados
- Dashboard

**Fase 3 (9-12 meses)**
- Módulos adicionais (CRM, Mobile, Portal do Cliente)
- Integrações (e-commerce, contabilidade externa)
- Analytics avançado
- Customizações

**Fase 4 (12+ meses)**
- IA e Machine Learning (previsão de demanda, otimização de rotas)
- IoT (rastreamento de ativos, sensores)
- Blockchain (rastreabilidade de origem)
- Expansão internacional

### Boas Práticas de Desenvolvimento

**Código**
- Clean code principles
- SOLID principles
- Design patterns
- Testes unitários e de integração
- Code review
- Documentação de código

**Segurança**
- OWASP Top 10
- Criptografia de dados sensíveis
- Sanitização de inputs
- Rate limiting
- Auditoria completa
- Compliance (GDPR, LGPD, etc.)

**Performance**
- Otimização de queries de banco de dados
- Indexação adequada
- Caching estratégico
- Lazy loading
- Paginação
- Compressão de assets

**UX/UI**
- User research
- Wireframing e prototyping
- Usability testing
- Acessibilidade (WCAG)
- Consistência visual
- Feedback imediato ao usuário

---

## GLOSSÁRIO DE TERMOS DA INDÚSTRIA

**Slab (Laje)**: Peça individual de pedra natural (mármore, granito, quartzito, etc.) ou material manufaturado (quartzo, porcelanato, etc.), tipicamente com dimensões grandes e espessura uniforme.

**Bundle (Pacote)**: Conjunto de lajes do mesmo material, geralmente da mesma origem/quarry, que são agrupadas e vendidas juntas.

**Lot Number (Número de Lote)**: Identificador que agrupa produtos da mesma produção ou origem, importante para rastreabilidade e consistência de cor/padrão.

**Bin Number (Número de Compartimento)**: Identificador de localização física no armazém onde o material está armazenado.

**A-Frame**: Estrutura de armazenamento vertical para lajes, permitindo visualização e acesso fácil.

**Template**: Processo de medição precisa do espaço onde a pedra será instalada, geralmente usando ferramentas de medição digital ou criando um molde físico.

**Fabrication (Fabricação)**: Processo de corte, polimento e acabamento da pedra bruta para criar o produto final.

**Remnant (Remanescente)**: Peça de material sobrante de um trabalho anterior, geralmente de tamanho menor que uma laje completa.

**Veining (Veio)**: Padrões naturais de cor e textura na pedra.

**Quarry (Pedreira)**: Local de extração da pedra natural.

**Sealer (Selador)**: Produto aplicado na pedra para proteger contra manchas e danos.

---

**Documento compilado por:** Manus AI  
**Data:** 18 de novembro de 2025  
**Versão:** 1.0  
**Fonte:** SPSFeatures.pdf - Stone Profits System Official Documentation  
**Total de Funcionalidades Documentadas:** 300+  
**Total de Módulos:** 17 principais + 9 add-ons
