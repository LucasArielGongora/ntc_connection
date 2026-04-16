-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('TECNICO', 'TELEFONISTA', 'SUPERVISOR');

-- CreateEnum
CREATE TYPE "TipoVisita" AS ENUM ('INSTALACION', 'SERVICE');

-- CreateEnum
CREATE TYPE "EstadoVisita" AS ENUM ('PENDIENTE', 'ASIGNADA', 'EN_CAMINO', 'EN_SITIO', 'COMPLETADA', 'CANCELADA', 'PENDIENTE_REPUESTO');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "nombre" VARCHAR(100) NOT NULL,
    "apellido" VARCHAR(100) NOT NULL,
    "telefono" VARCHAR(20),
    "role" "UserRole" NOT NULL DEFAULT 'TECNICO',
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "visitas" (
    "id" TEXT NOT NULL,
    "clienteNombre" VARCHAR(150) NOT NULL,
    "clienteTelefono" VARCHAR(20),
    "clienteEmail" VARCHAR(255),
    "direccion" TEXT NOT NULL,
    "latitud" DECIMAL(10,8),
    "longitud" DECIMAL(11,8),
    "tipoVisita" "TipoVisita" NOT NULL,
    "descripcion" TEXT,
    "notasTelefonista" TEXT,
    "estado" "EstadoVisita" NOT NULL DEFAULT 'PENDIENTE',
    "fechaProgramada" TIMESTAMPTZ(3) NOT NULL,
    "fechaCreacion" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fechaAsignacion" TIMESTAMPTZ(3),
    "fechaInicio" TIMESTAMPTZ(3),
    "fechaCompletada" TIMESTAMPTZ(3),
    "tecnicoId" TEXT,
    "telefonistaId" TEXT NOT NULL,

    CONSTRAINT "visitas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "materiales" (
    "id" TEXT NOT NULL,
    "codigo" VARCHAR(50) NOT NULL,
    "nombre" VARCHAR(150) NOT NULL,
    "descripcion" TEXT,
    "categoria" VARCHAR(50),
    "stock" INTEGER NOT NULL DEFAULT 0,
    "unidad" VARCHAR(20) NOT NULL,
    "precioUnitario" DECIMAL(10,2),
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "materiales_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "visita_materiales" (
    "id" TEXT NOT NULL,
    "visitaId" TEXT NOT NULL,
    "materialId" TEXT NOT NULL,
    "cantidadAsignada" INTEGER NOT NULL DEFAULT 0,
    "cantidadUsada" INTEGER NOT NULL DEFAULT 0,
    "notas" TEXT,

    CONSTRAINT "visita_materiales_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "resultados_visita" (
    "id" TEXT NOT NULL,
    "visitaId" TEXT NOT NULL,
    "trabajoRealizado" TEXT NOT NULL,
    "diagnostico" TEXT,
    "recomendaciones" TEXT,
    "equipoFuncionando" BOOLEAN NOT NULL DEFAULT false,
    "clienteCapacitado" BOOLEAN NOT NULL DEFAULT false,
    "firmaCliente" TEXT,
    "nombreFirma" VARCHAR(150),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "resultados_visita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fotos_visita" (
    "id" TEXT NOT NULL,
    "visitaId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "tipo" VARCHAR(20) NOT NULL,
    "descripcion" TEXT,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fotos_visita_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_email_idx" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_role_idx" ON "users"("role");

-- CreateIndex
CREATE INDEX "users_activo_idx" ON "users"("activo");

-- CreateIndex
CREATE INDEX "visitas_estado_idx" ON "visitas"("estado");

-- CreateIndex
CREATE INDEX "visitas_tecnicoId_idx" ON "visitas"("tecnicoId");

-- CreateIndex
CREATE INDEX "visitas_fechaProgramada_idx" ON "visitas"("fechaProgramada");

-- CreateIndex
CREATE INDEX "visitas_tipoVisita_idx" ON "visitas"("tipoVisita");

-- CreateIndex
CREATE INDEX "visitas_latitud_longitud_idx" ON "visitas"("latitud", "longitud");

-- CreateIndex
CREATE UNIQUE INDEX "materiales_codigo_key" ON "materiales"("codigo");

-- CreateIndex
CREATE INDEX "materiales_codigo_idx" ON "materiales"("codigo");

-- CreateIndex
CREATE INDEX "materiales_categoria_idx" ON "materiales"("categoria");

-- CreateIndex
CREATE INDEX "materiales_activo_idx" ON "materiales"("activo");

-- CreateIndex
CREATE INDEX "visita_materiales_visitaId_idx" ON "visita_materiales"("visitaId");

-- CreateIndex
CREATE INDEX "visita_materiales_materialId_idx" ON "visita_materiales"("materialId");

-- CreateIndex
CREATE UNIQUE INDEX "visita_materiales_visitaId_materialId_key" ON "visita_materiales"("visitaId", "materialId");

-- CreateIndex
CREATE UNIQUE INDEX "resultados_visita_visitaId_key" ON "resultados_visita"("visitaId");

-- CreateIndex
CREATE INDEX "fotos_visita_visitaId_idx" ON "fotos_visita"("visitaId");

-- CreateIndex
CREATE INDEX "fotos_visita_tipo_idx" ON "fotos_visita"("tipo");

-- AddForeignKey
ALTER TABLE "visitas" ADD CONSTRAINT "visitas_tecnicoId_fkey" FOREIGN KEY ("tecnicoId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "visitas" ADD CONSTRAINT "visitas_telefonistaId_fkey" FOREIGN KEY ("telefonistaId") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "visita_materiales" ADD CONSTRAINT "visita_materiales_visitaId_fkey" FOREIGN KEY ("visitaId") REFERENCES "visitas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "visita_materiales" ADD CONSTRAINT "visita_materiales_materialId_fkey" FOREIGN KEY ("materialId") REFERENCES "materiales"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "resultados_visita" ADD CONSTRAINT "resultados_visita_visitaId_fkey" FOREIGN KEY ("visitaId") REFERENCES "visitas"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fotos_visita" ADD CONSTRAINT "fotos_visita_visitaId_fkey" FOREIGN KEY ("visitaId") REFERENCES "visitas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
