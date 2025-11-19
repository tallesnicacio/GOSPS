#!/bin/bash

# ========================================
# GOSPS - BizFlow Pro
# Script de Setup Local
# ========================================

set -e  # Parar execução em caso de erro

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Funções auxiliares
print_header() {
    echo ""
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}========================================${NC}"
    echo ""
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}!${NC} $1"
}

print_info() {
    echo -e "${BLUE}ℹ${NC} $1"
}

# Verificar se o comando existe
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# ========================================
# Verificar requisitos
# ========================================
check_requirements() {
    print_header "Verificando requisitos do sistema"

    local missing_requirements=0

    # Verificar Python
    if command_exists python3; then
        local python_version=$(python3 --version | cut -d' ' -f2)
        print_success "Python ${python_version} encontrado"
    else
        print_error "Python 3 não encontrado. Por favor, instale Python 3.9+"
        missing_requirements=1
    fi

    # Verificar Docker
    if command_exists docker; then
        local docker_version=$(docker --version | cut -d' ' -f3 | tr -d ',')
        print_success "Docker ${docker_version} encontrado"
    else
        print_error "Docker não encontrado. Por favor, instale Docker"
        missing_requirements=1
    fi

    # Verificar Docker Compose
    if command_exists docker-compose || docker compose version >/dev/null 2>&1; then
        print_success "Docker Compose encontrado"
    else
        print_error "Docker Compose não encontrado. Por favor, instale Docker Compose"
        missing_requirements=1
    fi

    # Verificar Git
    if command_exists git; then
        local git_version=$(git --version | cut -d' ' -f3)
        print_success "Git ${git_version} encontrado"
    else
        print_warning "Git não encontrado (opcional, mas recomendado)"
    fi

    if [ $missing_requirements -eq 1 ]; then
        print_error "Alguns requisitos estão faltando. Por favor, instale-os antes de continuar."
        exit 1
    fi

    print_success "Todos os requisitos foram atendidos!"
}

# ========================================
# Criar arquivo .env
# ========================================
setup_env_file() {
    print_header "Configurando arquivo .env"

    if [ -f .env ]; then
        print_warning "Arquivo .env já existe"
        read -p "Deseja substituí-lo? (s/N): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Ss]$ ]]; then
            print_info "Mantendo arquivo .env existente"
            return
        fi
    fi

    cp .env.example .env
    print_success "Arquivo .env criado a partir de .env.example"
    print_info "Edite o arquivo .env para configurar suas credenciais de APIs externas (OpenAI, Twilio, etc.)"
}

# ========================================
# Criar ambiente virtual Python
# ========================================
setup_python_venv() {
    print_header "Configurando ambiente virtual Python"

    if [ -d "venv" ]; then
        print_warning "Ambiente virtual já existe"
        read -p "Deseja recriá-lo? (s/N): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Ss]$ ]]; then
            rm -rf venv
            print_info "Ambiente virtual anterior removido"
        else
            print_info "Mantendo ambiente virtual existente"
            return
        fi
    fi

    python3 -m venv venv
    print_success "Ambiente virtual criado"

    # Ativar venv e instalar dependências
    print_info "Instalando dependências Python..."
    source venv/bin/activate
    pip install --upgrade pip
    pip install -r requirements.txt
    print_success "Dependências instaladas"
}

# ========================================
# Iniciar serviços Docker
# ========================================
start_docker_services() {
    print_header "Iniciando serviços Docker"

    # Verificar se já existem containers rodando
    if docker ps | grep -q "gosps_"; then
        print_warning "Alguns containers já estão rodando"
        read -p "Deseja recriá-los? (s/N): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Ss]$ ]]; then
            print_info "Parando e removendo containers existentes..."
            docker-compose down
        else
            print_info "Mantendo containers existentes"
            return
        fi
    fi

    print_info "Iniciando containers..."
    docker-compose up -d

    print_info "Aguardando serviços ficarem prontos..."
    sleep 10

    # Verificar status dos serviços
    print_info "Verificando status dos serviços:"

    if docker ps | grep -q "gosps_postgres.*Up"; then
        print_success "PostgreSQL está rodando"
    else
        print_error "PostgreSQL não está rodando"
    fi

    if docker ps | grep -q "gosps_redis.*Up"; then
        print_success "Redis está rodando"
    else
        print_error "Redis não está rodando"
    fi

    if docker ps | grep -q "gosps_rabbitmq.*Up"; then
        print_success "RabbitMQ está rodando"
    else
        print_error "RabbitMQ não está rodando"
    fi

    print_success "Serviços Docker iniciados"
}

# ========================================
# Verificar conectividade dos serviços
# ========================================
check_services() {
    print_header "Verificando conectividade dos serviços"

    # PostgreSQL
    if docker exec gosps_postgres pg_isready -U gosps_user >/dev/null 2>&1; then
        print_success "PostgreSQL está acessível"
    else
        print_error "PostgreSQL não está acessível"
    fi

    # Redis
    if docker exec gosps_redis redis-cli -a redis_password_dev ping | grep -q "PONG"; then
        print_success "Redis está acessível"
    else
        print_error "Redis não está acessível"
    fi
}

# ========================================
# Criar diretórios necessários
# ========================================
create_directories() {
    print_header "Criando diretórios necessários"

    local dirs=("logs" "uploads" "kb_data")

    for dir in "${dirs[@]}"; do
        if [ ! -d "$dir" ]; then
            mkdir -p "$dir"
            print_success "Diretório '$dir' criado"
        else
            print_info "Diretório '$dir' já existe"
        fi
    done
}

# ========================================
# Exibir informações úteis
# ========================================
show_info() {
    print_header "Setup concluído com sucesso!"

    echo ""
    echo -e "${GREEN}🚀 Ambiente local configurado!${NC}"
    echo ""
    echo -e "${BLUE}Serviços disponíveis:${NC}"
    echo "  • PostgreSQL:         http://localhost:5432"
    echo "  • Redis:              http://localhost:6379"
    echo "  • Elasticsearch:      http://localhost:9200"
    echo "  • RabbitMQ:           http://localhost:5672"
    echo "  • RabbitMQ Admin:     http://localhost:15672 (user: gosps, pass: rabbitmq_password_dev)"
    echo "  • pgAdmin:            http://localhost:5050 (email: admin@gosps.local, pass: admin)"
    echo "  • MailHog:            http://localhost:8025"
    echo ""
    echo -e "${BLUE}Próximos passos:${NC}"
    echo "  1. Ativar ambiente virtual:"
    echo "     ${YELLOW}source venv/bin/activate${NC}"
    echo ""
    echo "  2. Testar extração de dados:"
    echo "     ${YELLOW}python3 extract_kb.py${NC}"
    echo ""
    echo "  3. Estruturar dados para RAG:"
    echo "     ${YELLOW}python3 structure_for_rag.py${NC}"
    echo ""
    echo "  4. Ver logs dos containers:"
    echo "     ${YELLOW}docker-compose logs -f${NC}"
    echo ""
    echo "  5. Parar serviços:"
    echo "     ${YELLOW}docker-compose down${NC}"
    echo ""
    echo -e "${BLUE}Documentação:${NC}"
    echo "  • Leia DESENVOLVIMENTO_LOCAL.md para mais informações"
    echo "  • Leia CLAUDE.md para entender a estrutura do projeto"
    echo "  • Leia PLANO_CRM_ERP_UNIFICADO.md para o plano completo"
    echo ""
}

# ========================================
# Menu interativo
# ========================================
show_menu() {
    print_header "GOSPS - Setup Local"

    echo "Escolha uma opção:"
    echo "  1) Setup completo (recomendado para primeira vez)"
    echo "  2) Apenas verificar requisitos"
    echo "  3) Apenas criar ambiente Python"
    echo "  4) Apenas iniciar Docker services"
    echo "  5) Verificar status dos serviços"
    echo "  6) Sair"
    echo ""
    read -p "Opção: " choice

    case $choice in
        1)
            check_requirements
            setup_env_file
            create_directories
            setup_python_venv
            start_docker_services
            check_services
            show_info
            ;;
        2)
            check_requirements
            ;;
        3)
            setup_python_venv
            ;;
        4)
            start_docker_services
            check_services
            ;;
        5)
            check_services
            ;;
        6)
            echo "Saindo..."
            exit 0
            ;;
        *)
            print_error "Opção inválida"
            exit 1
            ;;
    esac
}

# ========================================
# Executar setup
# ========================================
main() {
    # Se houver argumento, executar modo não-interativo
    if [ "$1" = "--auto" ] || [ "$1" = "-a" ]; then
        check_requirements
        setup_env_file
        create_directories
        setup_python_venv
        start_docker_services
        check_services
        show_info
    else
        show_menu
    fi
}

# Executar script
main "$@"
