import { PrismaClient, Role, SlabStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar organização
  const organization = await prisma.organization.upsert({
    where: { slug: 'empresa-demo' },
    update: {},
    create: {
      name: 'Empresa Demo',
      slug: 'empresa-demo',
    },
  });
  console.log('✅ Organização criada:', organization.name);

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@demo.com' },
    update: {},
    create: {
      email: 'admin@demo.com',
      password: hashedPassword,
      name: 'Administrador',
      role: Role.OWNER,
      organizationId: organization.id,
    },
  });
  console.log('✅ Usuário admin criado:', admin.email);

  // Criar produtos de exemplo
  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Mármore Carrara',
        description: 'Mármore branco italiano premium',
        materialType: 'Marble',
        organizationId: organization.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Granito Preto São Gabriel',
        description: 'Granito preto brasileiro de alta qualidade',
        materialType: 'Granite',
        organizationId: organization.id,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Quartzito Taj Mahal',
        description: 'Quartzito exótico com veios dourados',
        materialType: 'Quartzite',
        organizationId: organization.id,
      },
    }),
  ]);
  console.log('✅ Produtos criados:', products.length);

  // Criar bundles (blocos)
  const bundles = await Promise.all([
    prisma.bundle.create({
      data: {
        blockNumber: 'BLK-001',
        supplier: 'Fornecedor Itália',
        productId: products[0].id,
        organizationId: organization.id,
      },
    }),
    prisma.bundle.create({
      data: {
        blockNumber: 'BLK-002',
        supplier: 'Fornecedor Brasil',
        productId: products[1].id,
        organizationId: organization.id,
      },
    }),
    prisma.bundle.create({
      data: {
        blockNumber: 'BLK-003',
        supplier: 'Fornecedor Índia',
        productId: products[2].id,
        organizationId: organization.id,
      },
    }),
  ]);
  console.log('✅ Bundles criados:', bundles.length);

  // Criar slabs (chapas) para cada bundle
  const slabsData = [];
  for (const bundle of bundles) {
    for (let i = 1; i <= 5; i++) {
      slabsData.push({
        bundleId: bundle.id,
        length: 280 + Math.random() * 40,
        width: 180 + Math.random() * 20,
        thickness: 2 + Math.random() * 1,
        netArea: 0, // será calculado
        grossArea: 0, // será calculado
        status: i <= 3 ? SlabStatus.AVAILABLE : SlabStatus.RESERVED,
        organizationId: organization.id,
      });
    }
  }

  // Calcular áreas
  for (const slab of slabsData) {
    slab.grossArea = (slab.length * slab.width) / 10000; // em m²
    slab.netArea = slab.grossArea * 0.95; // 5% de perda
  }

  const slabs = await prisma.slab.createMany({
    data: slabsData,
  });
  console.log('✅ Slabs criadas:', slabs.count);

  // Criar clientes de exemplo
  const customers = await Promise.all([
    prisma.customer.create({
      data: {
        name: 'João Silva',
        email: 'joao@email.com',
        phone: '(11) 99999-1111',
        address: 'Rua das Pedras, 100 - São Paulo, SP',
        organizationId: organization.id,
      },
    }),
    prisma.customer.create({
      data: {
        name: 'Maria Santos',
        email: 'maria@email.com',
        phone: '(11) 99999-2222',
        address: 'Av. Brasil, 500 - Rio de Janeiro, RJ',
        organizationId: organization.id,
      },
    }),
    prisma.customer.create({
      data: {
        name: 'Pedro Oliveira',
        email: 'pedro@email.com',
        phone: '(11) 99999-3333',
        address: 'Rua das Flores, 200 - Belo Horizonte, MG',
        organizationId: organization.id,
      },
    }),
  ]);
  console.log('✅ Clientes criados:', customers.length);

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log('\n📋 Credenciais de teste:');
  console.log('   Email: admin@demo.com');
  console.log('   Senha: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
