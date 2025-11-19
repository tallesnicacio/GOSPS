-- ========================================
-- GOSPS - BizFlow Pro
-- Script de inicialização do banco de dados
-- ========================================

-- Extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Schema principal
CREATE SCHEMA IF NOT EXISTS gosps;

-- ========================================
-- Tabela de Usuários (exemplo)
-- ========================================
CREATE TABLE IF NOT EXISTS gosps.users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    is_superuser BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Tabela de Organizações/Tenants
-- ========================================
CREATE TABLE IF NOT EXISTS gosps.organizations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    tier VARCHAR(50) DEFAULT 'starter', -- starter, professional, business, enterprise
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Tabela de Contatos/Leads
-- ========================================
CREATE TABLE IF NOT EXISTS gosps.contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES gosps.organizations(id) ON DELETE CASCADE,
    email VARCHAR(255),
    phone VARCHAR(50),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    company VARCHAR(255),
    status VARCHAR(50) DEFAULT 'lead', -- lead, customer, inactive
    source VARCHAR(100),
    tags TEXT[],
    custom_fields JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Tabela de Produtos
-- ========================================
CREATE TABLE IF NOT EXISTS gosps.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES gosps.organizations(id) ON DELETE CASCADE,
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    price DECIMAL(15, 2),
    cost DECIMAL(15, 2),
    unit_of_measure VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Tabela de Inventário (nível de item)
-- ========================================
CREATE TABLE IF NOT EXISTS gosps.inventory_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    organization_id UUID NOT NULL REFERENCES gosps.organizations(id) ON DELETE CASCADE,
    product_id UUID NOT NULL REFERENCES gosps.products(id) ON DELETE CASCADE,
    barcode VARCHAR(255) UNIQUE NOT NULL,
    location VARCHAR(100),
    bin VARCHAR(50),
    status VARCHAR(50) DEFAULT 'available', -- available, reserved, sold, damaged
    dimensions JSONB, -- {length, width, height, unit}
    quality_grade VARCHAR(50),
    received_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ========================================
-- Índices para performance
-- ========================================

-- Usuários
CREATE INDEX IF NOT EXISTS idx_users_email ON gosps.users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON gosps.users(username);

-- Organizações
CREATE INDEX IF NOT EXISTS idx_organizations_slug ON gosps.organizations(slug);
CREATE INDEX IF NOT EXISTS idx_organizations_is_active ON gosps.organizations(is_active);

-- Contatos
CREATE INDEX IF NOT EXISTS idx_contacts_org_id ON gosps.contacts(organization_id);
CREATE INDEX IF NOT EXISTS idx_contacts_email ON gosps.contacts(email);
CREATE INDEX IF NOT EXISTS idx_contacts_phone ON gosps.contacts(phone);
CREATE INDEX IF NOT EXISTS idx_contacts_status ON gosps.contacts(status);
CREATE INDEX IF NOT EXISTS idx_contacts_tags ON gosps.contacts USING GIN(tags);

-- Produtos
CREATE INDEX IF NOT EXISTS idx_products_org_id ON gosps.products(organization_id);
CREATE INDEX IF NOT EXISTS idx_products_sku ON gosps.products(sku);
CREATE INDEX IF NOT EXISTS idx_products_category ON gosps.products(category);
CREATE INDEX IF NOT EXISTS idx_products_is_active ON gosps.products(is_active);

-- Inventário
CREATE INDEX IF NOT EXISTS idx_inventory_org_id ON gosps.inventory_items(organization_id);
CREATE INDEX IF NOT EXISTS idx_inventory_product_id ON gosps.inventory_items(product_id);
CREATE INDEX IF NOT EXISTS idx_inventory_barcode ON gosps.inventory_items(barcode);
CREATE INDEX IF NOT EXISTS idx_inventory_status ON gosps.inventory_items(status);
CREATE INDEX IF NOT EXISTS idx_inventory_location ON gosps.inventory_items(location);

-- ========================================
-- Função para atualizar updated_at automaticamente
-- ========================================
CREATE OR REPLACE FUNCTION gosps.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON gosps.users
    FOR EACH ROW EXECUTE FUNCTION gosps.update_updated_at_column();

CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON gosps.organizations
    FOR EACH ROW EXECUTE FUNCTION gosps.update_updated_at_column();

CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON gosps.contacts
    FOR EACH ROW EXECUTE FUNCTION gosps.update_updated_at_column();

CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON gosps.products
    FOR EACH ROW EXECUTE FUNCTION gosps.update_updated_at_column();

CREATE TRIGGER update_inventory_items_updated_at BEFORE UPDATE ON gosps.inventory_items
    FOR EACH ROW EXECUTE FUNCTION gosps.update_updated_at_column();

-- ========================================
-- Dados de exemplo (opcional - apenas para desenvolvimento)
-- ========================================

-- Organização de exemplo
INSERT INTO gosps.organizations (name, slug, tier)
VALUES ('Empresa Demo', 'empresa-demo', 'professional')
ON CONFLICT (slug) DO NOTHING;

-- Produto de exemplo
INSERT INTO gosps.products (organization_id, sku, name, description, category, price, cost, unit_of_measure)
SELECT
    id,
    'PROD-001',
    'Laje de Granito Premium',
    'Laje de granito de alta qualidade',
    'Pedras',
    1500.00,
    800.00,
    'unidade'
FROM gosps.organizations
WHERE slug = 'empresa-demo'
ON CONFLICT (sku) DO NOTHING;

-- Mensagem de sucesso
DO $$
BEGIN
    RAISE NOTICE '✓ Banco de dados inicializado com sucesso!';
    RAISE NOTICE '✓ Schema: gosps';
    RAISE NOTICE '✓ Tabelas criadas: users, organizations, contacts, products, inventory_items';
END $$;
