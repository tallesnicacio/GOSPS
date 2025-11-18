# Base de Conhecimento: Stone Profits System (SPS)

**Documento de Referência para Desenvolvimento de Sistema ERP para Indústria de Pedras e Azulejos**

---

## Sumário Executivo

O **Stone Profits System (SPS)** é um sistema de planejamento de recursos empresariais (ERP) baseado na web, desenvolvido especificamente para a indústria de pedras e azulejos desde 2002. Este documento apresenta uma análise completa e estruturada de todas as funcionalidades do sistema, extraídas da documentação oficial, para servir como base de conhecimento no desenvolvimento de um sistema equivalente.

O SPS oferece uma solução abrangente de gestão empresarial que atende às necessidades únicas da indústria de pedras e azulejos, incluindo distribuidores, fabricantes e instaladores. O sistema é acessível de qualquer lugar com conexão à internet, operável em desktops, laptops, tablets e smartphones, sem necessidade de instalações locais ou servidores de rede caros.

---

## 1. Visão Geral do Sistema

### 1.1 Características Principais

O Stone Profits System é caracterizado como uma solução web-based completa que oferece os seguintes diferenciais:

**Acessibilidade e Mobilidade**: O sistema é totalmente baseado na web, permitindo acesso 24/7 de qualquer localização com conexão à internet. Não requer instalações de software, servidores locais ou infraestrutura de TI complexa. Os usuários precisam apenas de um computador ou tablet com navegador de internet.

**Segurança de Dados**: Os dados são armazenados em servidores protegidos e dedicados, gerenciados por fornecedores de hospedagem de classe mundial como Rackspace, The Planet e Hostway. O sistema oferece criptografia de dados de 128 bits em todas as transações, gaiolas de servidores bloqueadas com controles de acesso biométrico, sistemas de prevenção contra incêndio e inundações, redundância contínua do sistema e backup diário de dados com backup completo noturno fora do estado.

**Controle de Acesso Multinível**: O administrador controla quais usuários têm acesso a quais funções e módulos. Os usuários podem ter acesso a múltiplas funções dentro do sistema, dependendo de seu nível de acesso e responsabilidades na empresa. O sistema também oferece segurança de login por IP, permitindo ao administrador permitir ou negar acesso a usuários específicos dependendo de sua localização.

**Configuração Personalizada**: O SPS é altamente configurável, permitindo que o sistema se adapte à forma como cada empresa deseja trabalhar. Uma vez que o pedido de serviço é concluído, o acesso ao sistema pré-configurado é fornecido em dias, não semanas.

### 1.2 Implementação e Suporte

**Implementação Rápida**: A implementação pode ser realizada, em média, em menos da metade do tempo necessário por soluções concorrentes. Cada nova conta inclui como mínimo: configuração de todos os locais de armazém, showroom, oficina e fábrica; conjunto completo de padrões pré-configurados; suporte para transferência de dados estáticos de clientes, fornecedores e materiais existentes; suporte para transferência de dados dinâmicos de transações e componentes contábeis; e treinamento de vários departamentos da empresa.

**Treinamento**: O SPS oferece treinamento online baseado na web com cada implementação e para quaisquer novos funcionários que se juntem posteriormente. O sistema facilita o aprendizado das funcionalidades necessárias para executar as tarefas descritas em cada função.

**Suporte Técnico**: As chamadas para as linhas de suporte telefônico gratuitas do SPS são eficientemente encaminhadas para o especialista de software ou hardware apropriado para assistência especializada. As chamadas de suporte são rastreadas para monitorar a natureza da chamada, bem como o tempo de resposta. O SPS Remote Diagnostics reduz os custos de suporte e permite a determinação imediata do problema e uma resolução eficaz para o cliente.

---

## 2. Módulos do Sistema

### 2.1 Gestão de Inventário (Inventory Management)

O sistema de gestão de inventário do SPS é único no mercado, pois rastreia informações no nível de laje/item individual. As lajes podem ser rastreadas por metragem quadrada e número de lajes. Combinado com etiquetas de código de barras e scanners, isso torna a tarefa desafiadora de gerenciar um armazém cheio de produtos individualmente únicos quase sem esforço.

#### 2.1.1 Funcionalidades de Busca e Localização

**Busca de Inventário**: O sistema permite buscar inventário por nome do produto, SKU/código do produto, nome alternativo, número de lote, referência do fornecedor, número do pacote, ID de código de barras, entre outros critérios.

**Busca por Número de Compartimento**: Permite buscar produtos com base no número do compartimento ou no número do quadro A que corresponde à localização no armazém.

**Seleções para Transações**: Permite selecionar e agrupar inventário em um carrinho virtual para várias transações, como pedidos de venda, retenções, transferências e atualização de números de compartimento.

#### 2.1.2 Gestão de Tamanhos e Medidas

**Tamanhos e Tolerâncias**: O sistema registra os tamanhos comprados, recebidos, vendidos e devolvidos para cada laje individual, e permite inserir tolerâncias para defeitos. O SPS calcula o preço automaticamente.

**Múltiplas Unidades de Medida**: O Stone Profits Systems permite que cada produto tenha múltiplas ou unidades de medida alternativas e unidades de picking.

#### 2.1.3 Ajustes e Controle de Inventário

**Ajustes de Inventário**: Permite ajustar inventário para lajes ou produtos quebrados, vendidos ou indesejados. É possível dar baixa, reavaliar, reclassificar ou dividir inventário.

**Contagens Cíclicas**: Permite realizar contagens cíclicas por número de compartimento ou produto. A ferramenta de contagem cíclica facilita a contagem periódica.

**Reconciliação de Inventário**: Sessões de reconciliação de inventário podem ser criadas para que todo o inventário possa ser escaneado por múltiplas equipes de escaneamento de código de barras, permitindo que combinem seu trabalho e resultem em um relatório de produtos/lajes ausentes.

### 2.2 Sistema de Código de Barras (Bar-coding)

O módulo de código de barras é fundamental para a gestão eficiente de inventário no SPS, permitindo rastreamento em tempo real e processamento em lote.

#### 2.2.1 Escaneamento em Tempo Real

**Escaneamento em Tempo Real**: Usando o módulo de código de barras ou um scanner Bluetooth pareado com um tablet, é possível escanear os códigos de barras do inventário e criar qualquer transação ou realizar reconciliação ao vivo.

#### 2.2.2 Escaneamento em Lote

**Escaneamento em Lote**: Uma ótima ferramenta para reconciliação de inventário. Um scanner em lote permite escanear todas as lajes/produtos de uma vez e processá-los no sistema fazendo upload das leituras do scanner para um computador quando terminar de escanear.

#### 2.2.3 Configuração e Padrões

**Simbologias de Código de Barras**: O SPS trabalha com várias simbologias de código de barras, como Code39, Code 39 Extended, Code 128, etc.

**Etiquetas de Código de Barras**: Os formatos de etiquetas podem ser configurados para diferentes tipos de produtos, e as informações mostradas em cada etiqueta podem ser configuradas.

### 2.3 Contabilidade (Accounting)

O Stone Profits Systems possui seu próprio módulo de contabilidade, facilitando a gestão ao manter tudo em um só lugar. O sistema gerencia tanto contas a receber quanto contas a pagar, juntamente com o razão geral e demonstrações financeiras.

#### 2.3.1 Contas a Receber (AR)

**Gestão de Contas a Receber**: Permite visualizar relatórios detalhados de AR, resumo de AR e fluxograma de AR mostrando todas as diferentes etapas do ciclo de AR.

**Recebimento de Depósitos**: Permite receber depósitos para pedidos de venda antes de serem faturados. Cada depósito é inserido como um crédito para o cliente no pedido de venda específico.

**Pagamentos de Clientes**: Oferece a capacidade de gerenciar pagamentos recebidos de clientes e dividir pagamentos para que o cliente pague em parcelas.

#### 2.3.2 Contas a Pagar (AP)

**Gestão de Contas a Pagar**: Permite visualizar relatórios detalhados de AP, resumo de AP e fluxograma de AP mostrando todas as diferentes etapas do ciclo de AP, desde POs até recebimento de inventário e pagamentos a fornecedores e vendedores.

**Gestão de Fornecedores Não-Inventário**: Permite inserir contas de fornecedores e fazer pagamentos sobre essas contas. O SPS mantém organizado separando fornecedores e fornecedores de inventário.

**Pagamentos e Cheques**: Permite fazer pagamentos a fornecedores de inventário, fornecedores não-inventário e clientes; também permite aplicar pagamentos a compras de inventário, contas e notas de crédito de clientes. O sistema pode imprimir cheques em vários formatos de cheque.

#### 2.3.3 Razão Geral e Lançamentos

**Contas de Vínculo Padrão**: As contas padrão a serem afetadas para diferentes transações podem ser configuradas em contas de vínculo padrão. Isso permite que o sistema ajuste automaticamente o razão geral à medida que as transações são concluídas.

**Lançamentos Contábeis**: Permite inserir lançamentos contábeis selecionando contas do plano de contas e especificando o cliente ou fornecedor, se necessário. Esta ferramenta ajuda a manter-se atualizado com todos os lançamentos contábeis.

**Lançamentos Reversos e Periódicos**: Oferece a capacidade de reverter um lançamento contábil inserido anteriormente, bem como lançamentos periódicos onde um lançamento contábil duplicado é feito.

**Reconciliação Bancária**: Permite garantir que o sistema esteja sincronizado com os extratos bancários selecionando os pagamentos compensados com as ferramentas de reconciliação bancária.

### 2.4 Compras (Purchasing)

O módulo de compras gerencia todo o ciclo de aquisição, desde a criação de pedidos de compra até o recebimento de inventário.

#### 2.4.1 Gestão de Pedidos de Compra

O sistema permite criar, editar e rastrear pedidos de compra para fornecedores de inventário. Os pedidos podem ser vinculados a pedidos de venda específicos ou criados para reposição de estoque.

#### 2.4.2 Recebimento de Inventário

Permite registrar o recebimento de inventário, incluindo a captura de tamanhos reais, condições e localização no armazém. O sistema atualiza automaticamente os níveis de inventário e as contas a pagar.

### 2.5 Pré-Vendas (Pre-Sales)

O módulo de pré-vendas gerencia o processo de vendas antes da criação de um pedido formal, incluindo cotações e gestão de amostras.

#### 2.5.1 Gestão de Cotações

Permite criar e gerenciar cotações para clientes, incluindo seleção de produtos, cálculo de preços e geração de documentos de cotação.

#### 2.5.2 Gestão de Amostras

Permite rastrear amostras enviadas a clientes, incluindo datas de envio, devolução esperada e status atual.

### 2.6 Vendas (Sales)

O módulo de vendas gerencia todo o ciclo de vendas, desde a criação de pedidos até o faturamento e entrega.

#### 2.6.1 Cotações e Pedidos de Venda

**Cotações e Pedidos de Venda**: O sistema permite criar cotações que podem ser convertidas em pedidos de venda. Os pedidos podem incluir múltiplos produtos, com cálculo automático de preços baseado em tamanhos, quantidades e descontos aplicáveis.

#### 2.6.2 Gestão de Clientes

**Gestão de Clientes**: Oferece ferramentas abrangentes para gerenciar informações de clientes, incluindo múltiplos contatos, endereços de entrega, histórico de compras e notas.

### 2.7 Entregas (Deliveries)

O módulo de entregas gerencia o agendamento e execução de entregas para clientes.

#### 2.7.1 Calendário de Entregas

**Calendário de Entregas**: Permite planejar e visualizar todas as entregas na área. Com um clique, é possível acessar facilmente os detalhes de cada entrega.

#### 2.7.2 Rotas de Entrega

**Rotas de Entrega**: Com o uso de zonas de entrega, é fácil mapear múltiplas entregas para vários clientes. Após selecionar as entregas que sairão em um caminhão, o sistema mapeia a melhor rota para o motorista seguir e produz uma lista de embalagem que mostra os produtos na ordem em que devem ser carregados.

### 2.8 Agendamento (Scheduling)

O módulo de agendamento é flexível para atender tanto distribuidores que agendam entregas quanto fabricantes que agendam instalações ou medições.

#### 2.8.1 Agendamento de Trabalhos

**Agendamento de Trabalhos**: Permite agendar um recurso, máquina, caminhão ou equipe de medição/instalação para um trabalho em uma data ou hora específica. Limites também podem ser configurados para cada equipe ou caminhão para nunca reservar em excesso.

#### 2.8.2 Calendários de Campo e Oficina

**Calendário de Campo e Calendário de Oficina**: Dois calendários são configurados dependendo do tipo de tarefa necessária para o trabalho. O calendário de campo mostra todos os compromissos de medição e instalação, e o calendário de oficina para tarefas como digitalização, corte, trabalho em máquina CNC, polimento, etc.

### 2.9 Múltiplas Localizações (Multiple Locations)

O Stone Profits Systems pode ser configurado para gerenciar uma ou muitas localizações, facilitando o rastreamento do progresso de todas as localizações a partir de um sistema.

#### 2.9.1 Gestão de Múltiplas Localizações

**Múltiplas Localizações**: O sistema possui a capacidade integrada de gerenciar e controlar múltiplas localizações, incluindo armazéns, showrooms, oficinas, fábricas e mais.

**Localizações Pai**: É possível definir uma localização pai para cada cliente para melhor gerenciar o atendimento ao cliente e as contas a receber. Um cliente também pode ser configurado para ser atendido por mais de uma localização.

**Transferências entre Localizações**: O sistema permite transferir inventário entre localizações, com rastreamento completo de movimentações e atualização automática de inventário em cada localização.

### 2.10 Relatórios (Reports)

O módulo de relatórios oferece uma ampla gama de relatórios para análise de negócios e tomada de decisões.

#### 2.10.1 Relatórios Financeiros

Inclui demonstrações de resultados, balanços patrimoniais, fluxo de caixa, relatórios de contas a receber e a pagar, e análises de rentabilidade.

#### 2.10.2 Relatórios Operacionais

Inclui relatórios de inventário, relatórios de vendas, relatórios de compras, relatórios de produtividade e análises de desempenho.

#### 2.10.3 Relatórios Personalizados

O sistema permite criar relatórios personalizados com base em critérios específicos e necessidades de negócios.

### 2.11 Email e Fax

O sistema integra funcionalidades de comunicação para envio de documentos e notificações.

#### 2.11.1 Envio de Documentos

Permite enviar cotações, pedidos, faturas e outros documentos diretamente do sistema por email ou fax.

#### 2.11.2 Notificações Automáticas

O sistema pode ser configurado para enviar notificações automáticas para clientes e equipe sobre eventos importantes, como confirmações de pedidos, atualizações de entrega e lembretes de pagamento.

---

## 3. Módulos Adicionais (Add-on Modules)

O SPS oferece módulos adicionais que expandem as funcionalidades do sistema base.

### 3.1 Consignação Externa (Outward Consignment)

Permite gerenciar inventário enviado em consignação para clientes, com rastreamento de localização, vendas e devoluções.

### 3.2 Consignação Interna (Inward Consignment)

Permite gerenciar inventário recebido em consignação de fornecedores, com rastreamento de uso e pagamentos.

### 3.3 Login de Cliente (Customer Login)

Oferece um portal para clientes acessarem informações sobre seus pedidos, faturas e histórico de compras.

### 3.4 Login de Fornecedor (Supplier Login)

Oferece um portal para fornecedores acessarem informações sobre pedidos de compra, pagamentos e histórico de transações.

### 3.5 Módulo CRM

Oferece funcionalidades de gestão de relacionamento com o cliente, incluindo rastreamento de leads, oportunidades, atividades e comunicações.

### 3.6 Módulo Mobile

Permite acesso otimizado ao sistema através de smartphones, com funcionalidades adaptadas para uso móvel.

### 3.7 Conexão com Website

Permite integração entre o sistema SPS e o website da empresa, possibilitando sincronização de catálogo de produtos, preços e disponibilidade.

### 3.8 Livro de Visitas (Guest Book)

Permite registrar visitantes no showroom ou instalações, capturando informações de contato e interesses.

### 3.9 Designer Virtual (Virtual Designer)

Oferece ferramentas de visualização para clientes visualizarem produtos em ambientes simulados antes da compra.

---

## 4. Segurança e Privilégios de Usuário

O sistema oferece controles abrangentes de segurança e gestão de usuários.

### 4.1 Grupos de Usuários

Permite organizar usuários do sistema em grupos de usuários com base em seus privilégios de acesso e descrição de cargo. O acesso pode ser restrito ou concedido para visualizar informações, editar informações e/ou executar funcionalidades específicas.

### 4.2 Senhas

Permite configurar e redefinir senhas para cada usuário. Requisitos de caracteres ou restrições de contagem também podem ser configurados.

### 4.3 Tempo de Sessão

Rastreia a sessão de login de cada usuário. O tempo e o endereço IP do computador usado são registrados em cada login.

### 4.4 Direitos de Acesso

Permite alocar mais de 200 privilégios de acesso de usuário para visualizar ou fazer alterações em várias informações em todo o sistema.

---

## 5. Requisitos Técnicos

### 5.1 Servidor

O sistema é hospedado em servidores gerenciados por fornecedores de hospedagem dedicada de classe mundial. O SPS não hospeda a aplicação e os dados, mas ajuda a encontrar o fornecedor certo para gerenciar o servidor da aplicação.

### 5.2 Computador Cliente

Para executar o SPS, é necessário um computador ou tablet com navegador de internet e conexão à internet. Não são necessárias instalações de software.

### 5.3 Tablets e Dispositivos Móveis

O sistema é compatível com tablets e dispositivos móveis, permitindo acesso completo às funcionalidades através de navegadores móveis.

### 5.4 Scanners de Código de Barras

O sistema suporta diversos modelos de scanners de código de barras, tanto com fio quanto Bluetooth, para escaneamento em tempo real e em lote.

### 5.5 Impressoras e Mídia

O sistema suporta impressão de documentos, etiquetas de código de barras e cheques em diversos formatos.

---

## 6. Migração de Dados

O SPS oferece suporte para migração de dados de sistemas existentes.

### 6.1 Implementação

O processo de implementação inclui análise de dados existentes, mapeamento de campos, conversão de dados e validação.

### 6.2 Linha do Tempo

A implementação típica pode ser concluída em menos da metade do tempo necessário por soluções concorrentes, com acesso ao sistema pré-configurado disponível em dias, não semanas.

---

## 7. Suporte Técnico

### 7.1 Suporte Anual

O SPS oferece planos de suporte anual que incluem acesso a linhas de suporte telefônico gratuitas, suporte por email e diagnóstico remoto.

### 7.2 Suporte por Hora

Também está disponível suporte por hora para necessidades específicas ou projetos de customização.

---

## 8. Precificação

### 8.1 Fatores de Precificação

A precificação do SPS é baseada em diversos fatores, incluindo número de usuários, módulos selecionados, volume de transações e nível de customização.

### 8.2 Comparação de Opções

O SPS oferece diferentes pacotes e opções que podem ser comparados para encontrar a melhor solução para cada negócio.

---

## 9. Listas Mestras (Master Lists)

O sistema utiliza listas mestras para gerenciar dados de referência usados em todo o sistema, incluindo:

- Lista de produtos e materiais
- Lista de clientes
- Lista de fornecedores
- Lista de funcionários
- Lista de localizações
- Lista de categorias e classificações
- Lista de unidades de medida
- Lista de zonas de entrega
- Lista de termos de pagamento
- Lista de métodos de pagamento

---

## 10. Considerações para Desenvolvimento

Ao desenvolver um sistema equivalente ao SPS, considere os seguintes aspectos críticos:

### 10.1 Arquitetura Web-Based

O sistema deve ser totalmente baseado na web, sem necessidade de instalações locais. Utilize tecnologias modernas de desenvolvimento web que permitam acesso através de navegadores em múltiplas plataformas.

### 10.2 Rastreamento no Nível de Item

Uma das características distintivas do SPS é o rastreamento de inventário no nível de laje/item individual. Isso é crítico para a indústria de pedras e azulejos, onde cada peça pode ter dimensões, qualidade e características únicas.

### 10.3 Integração de Código de Barras

A integração profunda com sistemas de código de barras é essencial para eficiência operacional. O sistema deve suportar múltiplas simbologias e permitir tanto escaneamento em tempo real quanto em lote.

### 10.4 Flexibilidade de Configuração

O sistema deve ser altamente configurável para se adaptar a diferentes modelos de negócios, fluxos de trabalho e requisitos específicos de cada empresa.

### 10.5 Segurança Multinível

Implemente controles de segurança robustos com múltiplos níveis de acesso, autenticação forte e criptografia de dados.

### 10.6 Capacidade Multi-Localização

O sistema deve suportar gestão de múltiplas localizações desde o início, com transferências entre localizações e consolidação de relatórios.

### 10.7 Módulos Integrados

Todos os módulos devem ser profundamente integrados, compartilhando dados em tempo real e eliminando a necessidade de entrada duplicada de dados.

### 10.8 Relatórios e Analytics

Desenvolva um sistema robusto de relatórios com capacidade de criar relatórios personalizados e dashboards interativos para análise de negócios.

### 10.9 API e Integrações

Considere desenvolver APIs robustas para permitir integrações com outros sistemas, como e-commerce, contabilidade externa e ferramentas de marketing.

### 10.10 Escalabilidade

O sistema deve ser projetado para escalar, suportando desde pequenas empresas até grandes operações com múltiplas localizações e alto volume de transações.

---

## Conclusão

O Stone Profits System representa uma solução ERP abrangente e especializada para a indústria de pedras e azulejos. Suas funcionalidades cobrem todo o ciclo de operações, desde compras e gestão de inventário até vendas, entregas e contabilidade. A arquitetura web-based, combinada com rastreamento detalhado no nível de item e integração profunda com código de barras, torna o sistema particularmente adequado para as necessidades únicas desta indústria.

Ao desenvolver um sistema equivalente, é essencial manter o foco na usabilidade, flexibilidade de configuração e integração profunda entre módulos, enquanto se adota tecnologias modernas que possam oferecer desempenho superior e experiência de usuário aprimorada.

---

**Documento preparado por:** Manus AI  
**Data:** 18 de novembro de 2025  
**Fonte:** SPSFeatures.pdf - Stone Profits System Official Documentation
