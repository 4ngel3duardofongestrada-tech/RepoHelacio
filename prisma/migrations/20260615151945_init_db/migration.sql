-- CreateEnum
CREATE TYPE "Plantel" AS ENUM ('UMAD_ZAVALETA', 'IMM_ZAVALETA', 'IMM_CENTRO');

-- CreateEnum
CREATE TYPE "EventStatus" AS ENUM ('PENDIENTE', 'APROBADO', 'CANCELADO', 'FINALIZADO');

-- CreateEnum
CREATE TYPE "Prioridad" AS ENUM ('BAJA', 'MEDIA', 'ALTA');

-- CreateTable
CREATE TABLE "Solicitud" (
    "id" TEXT NOT NULL,
    "areaDepartamento" TEXT NOT NULL,
    "responsable" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "nombreEvento" TEXT NOT NULL,
    "fechaEvento" TIMESTAMP(3) NOT NULL,
    "horaInicio" TIMESTAMP(3) NOT NULL,
    "horaTermino" TIMESTAMP(3) NOT NULL,
    "lugar" TEXT NOT NULL,
    "publicoObjetivo" TEXT NOT NULL,
    "autoridades" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "objetivoCobertura" TEXT NOT NULL,
    "materiales" TEXT[],
    "fechaEnvio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "plantel" "Plantel" NOT NULL,
    "status" "EventStatus" NOT NULL DEFAULT 'PENDIENTE',
    "prioridad" "Prioridad" NOT NULL DEFAULT 'MEDIA',
    "googleCalendarId" TEXT,

    CONSTRAINT "Solicitud_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Proveedor" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "correo" TEXT NOT NULL,
    "rol" TEXT NOT NULL,

    CONSTRAINT "Proveedor_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProveedorOnEvent" (
    "solicitudId" TEXT NOT NULL,
    "proveedorId" TEXT NOT NULL,

    CONSTRAINT "ProveedorOnEvent_pkey" PRIMARY KEY ("solicitudId","proveedorId")
);

-- CreateTable
CREATE TABLE "Encuesta" (
    "id" TEXT NOT NULL,
    "solicitudId" TEXT NOT NULL,
    "satisfaccion" INTEGER NOT NULL,
    "comentarios" TEXT,
    "creadoEn" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Encuesta_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Proveedor_correo_key" ON "Proveedor"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "Encuesta_solicitudId_key" ON "Encuesta"("solicitudId");

-- AddForeignKey
ALTER TABLE "ProveedorOnEvent" ADD CONSTRAINT "ProveedorOnEvent_solicitudId_fkey" FOREIGN KEY ("solicitudId") REFERENCES "Solicitud"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProveedorOnEvent" ADD CONSTRAINT "ProveedorOnEvent_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Encuesta" ADD CONSTRAINT "Encuesta_solicitudId_fkey" FOREIGN KEY ("solicitudId") REFERENCES "Solicitud"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
