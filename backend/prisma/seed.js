const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed...');

  // Limpiar en orden (respetando foreign keys)
  await prisma.fotoVisita.deleteMany().catch(() => {});
  await prisma.resultadoVisita.deleteMany().catch(() => {});
  await prisma.visitaMaterial.deleteMany().catch(() => {});
  await prisma.visita.deleteMany().catch(() => {});
  await prisma.material.deleteMany().catch(() => {});
  await prisma.user.deleteMany().catch(() => {});

  const hashedPassword = await bcrypt.hash('password123', 10);

  // ============================================
  // USUARIOS
  // ============================================
  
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

  const tecnico1 = await prisma.user.create({
    data: {
      email: 'tecnico1@ntc.com',
      password: hashedPassword,
      nombre: 'Juan',
      apellido: 'Perez',
      telefono: '+54 11 5555-1001',
      role: 'TECNICO',
      activo: true,
    },
  });

  const tecnico2 = await prisma.user.create({
    data: {
      email: 'tecnico2@ntc.com',
      password: hashedPassword,
      nombre: 'Roberto',
      apellido: 'Lopez',
      telefono: '+54 11 5555-1002',
      role: 'TECNICO',
      activo: true,
    },
  });

  const tecnico3 = await prisma.user.create({
    data: {
      email: 'tecnico3@ntc.com',
      password: hashedPassword,
      nombre: 'Diego',
      apellido: 'Fernandez',
      telefono: '+54 11 5555-1003',
      role: 'TECNICO',
      activo: true,
    },
  });

  console.log('✅ Usuarios creados:', 5);

  // ============================================
  // MATERIALES
  // ============================================

  const materiales = await prisma.material.createMany({
    data: [
      {
        codigo: 'RTR-WIFI6-01',
        nombre: 'Router WiFi 6 Dual Band',
        descripcion: 'Router AX3000, 2.4GHz y 5GHz, 4 puertos LAN',
        categoria: 'Conectividad',
        stock: 45,
        unidad: 'unidad',
        precioUnitario: 85000.00,
        activo: true,
      },
      {
        codigo: 'ONT-HUAWEI-01',
        nombre: 'ONT Huawei HG8245',
        descripcion: 'Optical Network Terminal, 4 LAN + 2 POTS + WiFi',
        categoria: 'Fibra Optica',
        stock: 32,
        unidad: 'unidad',
        precioUnitario: 120000.00,
        activo: true,
      },
      {
        codigo: 'CABLE-UTP-CAT6',
        nombre: 'Cable UTP Cat 6',
        descripcion: 'Cable de red UTP categoria 6, bobina 305m',
        categoria: 'Cableado',
        stock: 12,
        unidad: 'bobina',
        precioUnitario: 95000.00,
        activo: true,
      },
      {
        codigo: 'CONECTOR-RJ45',
        nombre: 'Conector RJ45 Cat 6',
        descripcion: 'Conector macho RJ45 para cable UTP Cat 6, bolsa x100',
        categoria: 'Conectores',
        stock: 8,
        unidad: 'bolsa',
        precioUnitario: 15000.00,
        activo: true,
      },
      {
        codigo: 'FIBRA-SC-APC',
        nombre: 'Patchcord Fibra SC/APC',
        descripcion: 'Patchcord monomodo SC/APC, 3 metros',
        categoria: 'Fibra Optica',
        stock: 67,
        unidad: 'unidad',
        precioUnitario: 3500.00,
        activo: true,
      },
      {
        codigo: 'SPLITTER-1X8',
        nombre: 'Splitter Optico 1x8',
        descripcion: 'Splitter PLC 1x8 SC/APC para red FTTH',
        categoria: 'Fibra Optica',
        stock: 25,
        unidad: 'unidad',
        precioUnitario: 18000.00,
        activo: true,
      },
      {
        codigo: 'CAJA-TERMINAL',
        nombre: 'Caja Terminal Optica 8 puertos',
        descripcion: 'Caja de terminacion para fibra optica, 8 salidas',
        categoria: 'Fibra Optica',
        stock: 18,
        unidad: 'unidad',
        precioUnitario: 22000.00,
        activo: true,
      },
      {
        codigo: 'HERRAMIENTA-KIT',
        nombre: 'Kit Herramientas FTTH',
        descripcion: 'Kit completo: peladora, cleaver, power meter, VFL',
        categoria: 'Herramientas',
        stock: 6,
        unidad: 'kit',
        precioUnitario: 450000.00,
        activo: true,
      },
    ],
  });

  console.log('✅ Materiales creados:', 8);

  // Obtener IDs para relaciones
  const mats = await prisma.material.findMany();
  const matRouter = mats.find(m => m.codigo === 'RTR-WIFI6-01');
  const matONT = mats.find(m => m.codigo === 'ONT-HUAWEI-01');
  const matCable = mats.find(m => m.codigo === 'CABLE-UTP-CAT6');
  const matRJ45 = mats.find(m => m.codigo === 'CONECTOR-RJ45');

  // ============================================
  // VISITAS DE PRUEBA
  // ============================================

  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  
  const ayer = new Date(hoy);
  ayer.setDate(ayer.getDate() - 1);
  
  const manana = new Date(hoy);
  manana.setDate(manana.getDate() + 1);
  
  const pasadoManana = new Date(hoy);
  pasadoManana.setDate(pasadoManana.getDate() + 2);

  // Visita 1: PENDIENTE (sin asignar)
  const visita1 = await prisma.visita.create({
    data: {
      clienteNombre: 'Acme S.A.',
      clienteTelefono: '+54 11 4444-1111',
      clienteEmail: 'contacto@acme.com',
      direccion: 'Av. Corrientes 1234, CABA, Buenos Aires, Argentina',
      latitud: '-34.603722',
      longitud: '-58.381592',
      tipoVisita: 'INSTALACION',
      descripcion: 'Instalacion de fibra optica para oficina de 50 empleados',
      notasTelefonista: 'Cliente solicita instalacion urgente, tiene contrato firmado',
      estado: 'PENDIENTE',
      fechaProgramada: new Date(hoy.getTime() + 9 * 60 * 60 * 1000), // 9:00 hoy
      telefonistaId: telefonista.id,
    },
  });

  // Visita 2: ASIGNADA (tecnico1)
  const visita2 = await prisma.visita.create({
    data: {
      clienteNombre: 'Maria Rodriguez',
      clienteTelefono: '+54 11 5555-2222',
      clienteEmail: 'maria.r@gmail.com',
      direccion: 'Av. Santa Fe 2567, CABA, Buenos Aires, Argentina',
      latitud: '-34.588889',
      longitud: '-58.392778',
      tipoVisita: 'SERVICE',
      descripcion: 'Revision de conexion lenta, posible problema de router',
      notasTelefonista: 'Cliente reporta caidas intermitentes desde hace 3 dias',
      estado: 'ASIGNADA',
      fechaProgramada: new Date(hoy.getTime() + 10 * 60 * 60 * 1000), // 10:00 hoy
      fechaAsignacion: new Date(hoy.getTime() - 2 * 60 * 60 * 1000), // Asignada hace 2h
      tecnicoId: tecnico1.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 3: EN_CAMINO (tecnico2)
  const visita3 = await prisma.visita.create({
    data: {
      clienteNombre: 'Tech Solutions Argentina',
      clienteTelefono: '+54 11 4444-3333',
      clienteEmail: 'soporte@techsolutions.com.ar',
      direccion: 'Av. del Libertador 4500, Palermo, CABA, Argentina',
      latitud: '-34.575000',
      longitud: '-58.423333',
      tipoVisita: 'INSTALACION',
      descripcion: 'Nueva instalacion completa: fibra + red interna',
      notasTelefonista: 'Edificio corporativo, coordinar con porteria',
      estado: 'EN_CAMINO',
      fechaProgramada: new Date(hoy.getTime() + 8 * 60 * 60 * 1000), // 8:00 hoy
      fechaAsignacion: new Date(hoy.getTime() - 4 * 60 * 60 * 1000),
      fechaInicio: new Date(hoy.getTime() - 30 * 60 * 1000), // Salio hace 30min
      tecnicoId: tecnico2.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 4: EN_SITIO (tecnico1)
  const visita4 = await prisma.visita.create({
    data: {
      clienteNombre: 'Pedro Sanchez',
      clienteTelefono: '+54 11 5555-4444',
      clienteEmail: null,
      direccion: 'Calle Defensa 789, San Telmo, CABA, Argentina',
      latitud: '-34.620000',
      longitud: '-58.370000',
      tipoVisita: 'SERVICE',
      descripcion: 'Cambio de ONT quemada por tormenta',
      notasTelefonista: 'Cliente sin servicio desde ayer, prioridad alta',
      estado: 'EN_SITIO',
      fechaProgramada: new Date(hoy.getTime() + 7 * 60 * 60 * 1000), // 7:00 hoy
      fechaAsignacion: new Date(hoy.getTime() - 5 * 60 * 60 * 1000),
      fechaInicio: new Date(hoy.getTime() - 2 * 60 * 60 * 1000),
      tecnicoId: tecnico1.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 5: COMPLETADA hoy (tecnico3)
  const visita5 = await prisma.visita.create({
    data: {
      clienteNombre: 'Laura Martinez',
      clienteTelefono: '+54 11 5555-5555',
      clienteEmail: 'laura.m@hotmail.com',
      direccion: 'Av. Cabildo 3200, Belgrano, CABA, Argentina',
      latitud: '-34.555000',
      longitud: '-58.460000',
      tipoVisita: 'INSTALACION',
      descripcion: 'Instalacion residencial basica',
      estado: 'COMPLETADA',
      fechaProgramada: new Date(hoy.getTime() + 6 * 60 * 60 * 1000),
      fechaAsignacion: new Date(hoy.getTime() - 6 * 60 * 60 * 1000),
      fechaInicio: new Date(hoy.getTime() - 4 * 60 * 60 * 1000),
      fechaCompletada: new Date(hoy.getTime() - 1 * 60 * 60 * 1000),
      tecnicoId: tecnico3.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 6: COMPLETADA hoy (tecnico1)
  const visita6 = await prisma.visita.create({
    data: {
      clienteNombre: 'Industrias Metalicas SRL',
      clienteTelefono: '+54 11 4444-6666',
      clienteEmail: 'admin@metalicas.com',
      direccion: 'Ruta 8 km 45, Pilar, Buenos Aires, Argentina',
      latitud: '-34.450000',
      longitud: '-58.910000',
      tipoVisita: 'SERVICE',
      descripcion: 'Mantenimiento preventivo de red interna',
      estado: 'COMPLETADA',
      fechaProgramada: new Date(hoy.getTime() + 5 * 60 * 60 * 1000),
      fechaAsignacion: new Date(hoy.getTime() - 8 * 60 * 60 * 1000),
      fechaInicio: new Date(hoy.getTime() - 6 * 60 * 60 * 1000),
      fechaCompletada: new Date(hoy.getTime() - 2 * 60 * 60 * 1000),
      tecnicoId: tecnico1.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 7: CANCELADA
  const visita7 = await prisma.visita.create({
    data: {
      clienteNombre: 'Juan Carlos Benitez',
      clienteTelefono: '+54 11 5555-7777',
      clienteEmail: null,
      direccion: 'Calle Florida 500, Microcentro, CABA, Argentina',
      latitud: '-34.600000',
      longitud: '-58.375000',
      tipoVisita: 'INSTALACION',
      descripcion: 'Instalacion de fibra optica',
      estado: 'CANCELADA',
      fechaProgramada: new Date(ayer.getTime() + 10 * 60 * 60 * 1000),
      telefonistaId: telefonista.id,
    },
  });

  // Visita 8: PENDIENTE_REPUESTO
  const visita8 = await prisma.visita.create({
    data: {
      clienteNombre: 'Escuela Tecnica N° 12',
      clienteTelefono: '+54 11 4444-8888',
      clienteEmail: 'directivo@et12.edu.ar',
      direccion: 'Av. Rivadavia 8900, Flores, CABA, Argentina',
      latitud: '-34.635000',
      longitud: '-58.480000',
      tipoVisita: 'SERVICE',
      descripcion: 'Reparacion de switch principal',
      notasTelefonista: 'Esperando repuesto de switch, cliente avisado',
      estado: 'PENDIENTE_REPUESTO',
      fechaProgramada: new Date(manana.getTime() + 9 * 60 * 60 * 1000),
      tecnicoId: tecnico2.id,
      telefonistaId: telefonista.id,
    },
  });

  // Visita 9: PENDIENTE (manana)
  const visita9 = await prisma.visita.create({
    data: {
      clienteNombre: 'Farmacia Central',
      clienteTelefono: '+54 11 5555-9999',
      clienteEmail: 'farmacia@central.com',
      direccion: 'Av. Cordoba 2100, Recoleta, CABA, Argentina',
      latitud: '-34.595000',
      longitud: '-58.395000',
      tipoVisita: 'INSTALACION',
      descripcion: 'Instalacion de red para sistema de farmacia',
      estado: 'PENDIENTE',
      fechaProgramada: new Date(manana.getTime() + 14 * 60 * 60 * 1000), // 14:00 manana
      telefonistaId: telefonista.id,
    },
  });

  // Visita 10: ASIGNADA (pasado manana)
  const visita10 = await prisma.visita.create({
    data: {
      clienteNombre: 'Consultorio Dr. Garcia',
      clienteTelefono: '+54 11 5555-1010',
      clienteEmail: 'drgarcia@gmail.com',
      direccion: 'Av. Las Heras 1800, Recoleta, CABA, Argentina',
      latitud: '-34.585000',
      longitud: '-58.390000',
      tipoVisita: 'SERVICE',
      descripcion: 'Optimizacion de red WiFi para consultorio medico',
      estado: 'ASIGNADA',
      fechaProgramada: new Date(pasadoManana.getTime() + 11 * 60 * 60 * 1000),
      fechaAsignacion: new Date(),
      tecnicoId: tecnico3.id,
      telefonistaId: telefonista.id,
    },
  });

  console.log('✅ Visitas creadas:', 10);

  // ============================================
  // MATERIALES ASIGNADOS A VISITAS
  // ============================================

  await prisma.visitaMaterial.createMany({
    data: [
      { visitaId: visita2.id, materialId: matRouter.id, cantidadAsignada: 1, cantidadUsada: 0 },
      { visitaId: visita2.id, materialId: matRJ45.id, cantidadAsignada: 10, cantidadUsada: 0 },
      { visitaId: visita3.id, materialId: matONT.id, cantidadAsignada: 2, cantidadUsada: 0 },
      { visitaId: visita3.id, materialId: matCable.id, cantidadAsignada: 1, cantidadUsada: 0 },
      { visitaId: visita4.id, materialId: matONT.id, cantidadAsignada: 1, cantidadUsada: 1 },
      { visitaId: visita5.id, materialId: matRouter.id, cantidadAsignada: 1, cantidadUsada: 1 },
      { visitaId: visita5.id, materialId: matCable.id, cantidadAsignada: 1, cantidadUsada: 1 },
      { visitaId: visita6.id, materialId: matRJ45.id, cantidadAsignada: 50, cantidadUsada: 45 },
    ],
  });

  console.log('✅ Materiales asignados:', 8);

  // ============================================
  // RESULTADOS DE VISITAS COMPLETADAS
  // ============================================

  await prisma.resultadoVisita.create({
    data: {
      visitaId: visita5.id,
      trabajoRealizado: 'Instalacion completa de fibra optica y configuracion de router WiFi 6. Velocidad contratada: 300Mbps. Prueba de velocidad: 312Mbps download / 150Mbps upload.',
      diagnostico: 'No aplica - instalacion nueva',
      recomendaciones: 'Recomendar al cliente posicionar el router en zona central de la casa para mejor cobertura WiFi',
      equipoFuncionando: true,
      clienteCapacitado: true,
      firmaCliente: null,
      nombreFirma: 'Laura Martinez',
    },
  });

  await prisma.resultadoVisita.create({
    data: {
      visitaId: visita6.id,
      trabajoRealizado: 'Mantenimiento preventivo completo. Se reemplazaron 15 conectores RJ45 deteriorados. Se actualizo firmware de switches. Se realizo limpieza de rack de comunicaciones.',
      diagnostico: 'Conectores RJ45 oxidados por humedad en rack. Switches con firmware desactualizado.',
      recomendaciones: 'Instalar ventilacion en rack. Programar mantenimiento trimestral.',
      equipoFuncionando: true,
      clienteCapacitado: false,
      firmaCliente: null,
      nombreFirma: 'Ing. Roberto Diaz',
    },
  });

  console.log('✅ Resultados de visita creados:', 2);

  console.log('\n🎉 Seed completado exitosamente!');
  console.log('\n📋 RESUMEN:');
  console.log('   • Usuarios: 5 (1 supervisor, 1 telefonista, 3 tecnicos)');
  console.log('   • Materiales: 8');
  console.log('   • Visitas: 10 (1 PENDIENTE, 2 ASIGNADA, 1 EN_CAMINO, 1 EN_SITIO, 2 COMPLETADA, 1 CANCELADA, 1 PENDIENTE_REPUESTO, 1 PENDIENTE futura)');
  console.log('   • Materiales asignados: 8');
  console.log('   • Resultados: 2');
  console.log('\n🔑 CREDENCIALES DE PRUEBA:');
  console.log('   Supervisor:  supervisor@ntc.com / password123');
  console.log('   Telefonista: telefonista@ntc.com / password123');
  console.log('   Tecnico 1:   tecnico1@ntc.com / password123');
  console.log('   Tecnico 2:   tecnico2@ntc.com / password123');
  console.log('   Tecnico 3:   tecnico3@ntc.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });