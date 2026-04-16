import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed de NTC Connection...');

  // Limpiar datos existentes
  await prisma.fotoVisita.deleteMany().catch(() => {});
  await prisma.resultadoVisita.deleteMany().catch(() => {});
  await prisma.visitaMaterial.deleteMany().catch(() => {});
  await prisma.visita.deleteMany().catch(() => {});
  await prisma.material.deleteMany().catch(() => {});
  await prisma.user.deleteMany().catch(() => {});

  console.log('Base de datos limpiada');

  // Crear usuarios de prueba
  const bcrypt = require('bcryptjs');
  const hashedPassword = await bcrypt.hash('password123', 10);

  // 1. Supervisor
  const supervisor = await prisma.user.create({
    data: {
      email: 'supervisor@ntc.com',
      password: hashedPassword,
      nombre: 'Carlos',
      apellido: 'Martinez',
      telefono: '+54 11 5555-0001',
      role: 'SUPERVISOR',
      activo: true,
    },
  });
  console.log('Supervisor creado:', supervisor.email);

  // 2. Telefonista
  const telefonista = await prisma.user.create({
    data: {
      email: 'telefonista@ntc.com',
      password: hashedPassword,
      nombre: 'Maria',
      apellido: 'Gonzalez',
      telefono: '+54 11 5555-0002',
      role: 'TELEFONISTA',
      activo: true,
    },
  });
  console.log('Telefonista creado:', telefonista.email);

  // 3. Tecnicos
  const tecnicos = await Promise.all([
    prisma.user.create({
      data: {
        email: 'tecnico1@ntc.com',
        password: hashedPassword,
        nombre: 'Juan',
        apellido: 'Perez',
        telefono: '+54 11 5555-1001',
        role: 'TECNICO',
        activo: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'tecnico2@ntc.com',
        password: hashedPassword,
        nombre: 'Roberto',
        apellido: 'Lopez',
        telefono: '+54 11 5555-1002',
        role: 'TECNICO',
        activo: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'tecnico3@ntc.com',
        password: hashedPassword,
        nombre: 'Diego',
        apellido: 'Fernandez',
        telefono: '+54 11 5555-1003',
        role: 'TECNICO',
        activo: true,
      },
    }),
  ]);
  console.log('Tecnicos creados:', tecnicos.map((t: any) => t.email).join(', '));

  // 4. Materiales
  const materiales = await Promise.all([
    prisma.material.create({
      data: {
        codigo: 'RTR-WIFI-01',
        nombre: 'Router WiFi 6 Dual Band',
        descripcion: 'Router de alta velocidad 2.4GHz y 5GHz',
        categoria: 'Conectividad',
        stock: 50,
        unidad: 'pieza',
        precioUnitario: 15000.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'ONT-GPON-01',
        nombre: 'ONT GPON Huawei',
        descripcion: 'Terminal optica para fibra GPON',
        categoria: 'Fibra Optica',
        stock: 30,
        unidad: 'pieza',
        precioUnitario: 8500.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'CAB-UTP6-01',
        nombre: 'Cable UTP Cat6',
        descripcion: 'Cable de red categoria 6',
        categoria: 'Cableado',
        stock: 500,
        unidad: 'metro',
        precioUnitario: 120.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'CAB-FOP-01',
        nombre: 'Cable Fibra Optica Drop',
        descripcion: 'Cable drop para exterior 1 fibra',
        categoria: 'Fibra Optica',
        stock: 1000,
        unidad: 'metro',
        precioUnitario: 85.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'CON-RJ45-01',
        nombre: 'Conector RJ45 Cat6',
        descripcion: 'Conector plug RJ45 para cable UTP',
        categoria: 'Conectores',
        stock: 200,
        unidad: 'pieza',
        precioUnitario: 45.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'SWT-8P-01',
        nombre: 'Switch 8 Puertos Gigabit',
        descripcion: 'Switch no administrable 8 puertos',
        categoria: 'Conectividad',
        stock: 25,
        unidad: 'pieza',
        precioUnitario: 12000.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'ANT-4G-01',
        nombre: 'Antena 4G LTE Externa',
        descripcion: 'Antena direccional para modem 4G',
        categoria: 'Conectividad',
        stock: 15,
        unidad: 'pieza',
        precioUnitario: 9500.00,
        activo: true,
      },
    }),
    prisma.material.create({
      data: {
        codigo: 'CIN-AISL-01',
        nombre: 'Cinta Aislante 3M',
        descripcion: 'Cinta aislante electrica profesional',
        categoria: 'Herramientas',
        stock: 100,
        unidad: 'pieza',
        precioUnitario: 350.00,
        activo: true,
      },
    }),
  ]);
  console.log('Materiales creados:', materiales.length);

  // 5. Visitas de ejemplo
  const hoy = new Date();
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);

  await prisma.visita.create({
    data: {
      clienteNombre: 'Acme S.A.',
      clienteTelefono: '+54 11 4444-1111',
      clienteEmail: 'admin@acme.com',
      direccion: 'Av. Corrientes 1234, CABA, Buenos Aires',
      latitud: -34.6037,
      longitud: -58.3816,
      tipoVisita: 'INSTALACION',
      descripcion: 'Instalacion de fibra optica para oficina',
      notasTelefonista: 'Cliente necesita 100Mbps simetricos',
      estado: 'ASIGNADA',
      fechaProgramada: manana,
      fechaCreacion: hoy,
      fechaAsignacion: hoy,
      telefonistaId: telefonista.id,
      tecnicoId: tecnicos[0].id,
    },
  });

  await prisma.visita.create({
    data: {
      clienteNombre: 'Maria Rodriguez',
      clienteTelefono: '+54 11 4444-2222',
      direccion: 'Calle Florida 555, CABA, Buenos Aires',
      latitud: -34.6011,
      longitud: -58.3744,
      tipoVisita: 'SERVICE',
      descripcion: 'Corte de servicio, no navega',
      notasTelefonista: 'Cliente reporta caida desde ayer',
      estado: 'EN_CAMINO',
      fechaProgramada: hoy,
      fechaCreacion: hoy,
      fechaAsignacion: hoy,
      fechaInicio: new Date(Date.now() - 30 * 60000),
      telefonistaId: telefonista.id,
      tecnicoId: tecnicos[1].id,
    },
  });

  console.log('\n=== SEED COMPLETADO ===');
  console.log('- 1 Supervisor (supervisor@ntc.com)');
  console.log('- 1 Telefonista (telefonista@ntc.com)');
  console.log(`- ${tecnicos.length} Tecnicos`);
  console.log(`- ${materiales.length} Materiales`);
  console.log('- 2 Visitas de ejemplo');
  console.log('\nPassword para todos los usuarios: password123');
}

main()
  .catch((e) => {
    console.error('Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });