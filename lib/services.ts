// Service for pricing engine and job routing

import prisma from './prisma'

// Machine type multipliers for pricing (relative to a base machine type)
const MACHINE_TYPE_MULTIPLIERS: Record<string, number> = {
  '3D_PRINTER': 1.0,
  'CNC': 1.5,
  'LASER_CUTTER': 1.2,
  'EMBROIDERY_MACHINE': 1.3,
  'VINYL_CUTTER': 1.1,
  // Default for unknown types
  'DEFAULT': 1.0
}

// Base price per minute of production time (in cents)
const BASE_PRICE_PER_MINUTE = 10 // $0.10 per minute

// Material category multipliers
const MATERIAL_MULTIPLIERS: Record<string, number> = {
  'PLA': 1.0,
  'ABS': 1.2,
  'PETG': 1.1,
  'WOOD': 1.5,
  'METAL': 3.0,
  'FABRIC': 1.3,
  'VINYL': 1.1,
  'DEFAULT': 1.0
}

// Speed multipliers
const SPEED_MULTIPLIERS: Record<string, number> = {
  'BUDGET': 0.8,
  'STANDARD': 1.0,
  'FAST': 1.5
}

// Quality multipliers
const QUALITY_MULTIPLIERS: Record<string, number> = {
  'DRAFT': 0.8,
  'STANDARD': 1.0,
  'HIGH': 1.4,
  'ULTRA': 2.0
}

// Infill multipliers
const INFILL_MULTIPLIERS: Record<string, number> = {
  'HOLLOW': 0.7,
  'LIGHT': 0.9,
  'STANDARD': 1.0,
  'DENSE': 1.5,
  'SOLID': 2.5
}

// Strength multipliers
const STRENGTH_MULTIPLIERS: Record<string, number> = {
  'VISUAL': 1.0,
  'LIGHT_USE': 1.1,
  'STRUCTURAL': 1.3,
  'INDUSTRIAL': 1.6
}

// Surface multipliers
const SURFACE_MULTIPLIERS: Record<string, number> = {
  'NONE': 1.0,
  'BASIC': 1.1,
  'POLISHED': 1.4,
  'COATED': 1.8
}

/**
 * Detect required machine type
 */
export function detectRequiredMachineType(
  fileName: string | undefined,
  description: string | undefined
): string {
  if (fileName) {
    const ext = fileName.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'stl':
      case 'obj':
      case '3mf':
        return '3D_PRINTER'
      case 'svg':
      case 'dxf':
        return 'LASER_CUTTER'
      case 'jpg':
      case 'jpeg':
      case 'png':
        return 'LASER_CUTTER'
    }
  }

  if (description) {
    const lowerDesc = description.toLowerCase()
    if (lowerDesc.includes('print') || lowerDesc.includes('3d')) return '3D_PRINTER'
    if (lowerDesc.includes('cut') || lowerDesc.includes('laser')) return 'LASER_CUTTER'
    if (lowerDesc.includes('cnc') || lowerDesc.includes('mill')) return 'CNC'
  }

  return '3D_PRINTER'
}

/**
 * Estimate production time
 */
export function estimateProductionTime(
  fileSize: number | undefined,
  descriptionLength: number | undefined,
  machineType: string,
  quality: string = 'STANDARD'
): number {
  let baseTime = 30
  if (fileSize !== undefined) {
    const sizeInMB = fileSize / (1024 * 1024)
    baseTime = Math.max(15, sizeInMB * 10)
  } else if (descriptionLength !== undefined) {
    baseTime = Math.max(20, descriptionLength / 5)
  }

  const qualityMultiplier = QUALITY_MULTIPLIERS[quality] || 1.0
  baseTime *= qualityMultiplier

  switch (machineType) {
    case 'LASER_CUTTER': baseTime *= 0.5; break
    case 'CNC': baseTime *= 2.0; break
  }

  return Math.round(baseTime)
}

/**
 * Calculate real price based on advanced parameters
 */
export function calculatePrice(params: {
  machineType: string,
  productionTimeMinutes: number,
  materialCategory: string,
  speed: string,
  quality: string,
  infill: string,
  strength: string,
  surface: string,
  quantity: number
}): number {
  const multipliers = [
    MACHINE_TYPE_MULTIPLIERS[params.machineType] || 1.0,
    MATERIAL_MULTIPLIERS[params.materialCategory] || 1.0,
    SPEED_MULTIPLIERS[params.speed] || 1.0,
    QUALITY_MULTIPLIERS[params.quality] || 1.0,
    INFILL_MULTIPLIERS[params.infill] || 1.0,
    STRENGTH_MULTIPLIERS[params.strength] || 1.0,
    SURFACE_MULTIPLIERS[params.surface] || 1.0
  ]

  const totalMultiplier = multipliers.reduce((acc, curr) => acc * curr, 1.0)
  const basePrice = BASE_PRICE_PER_MINUTE * params.productionTimeMinutes
  
  let price = basePrice * totalMultiplier * params.quantity
  price *= 1.2 // Platform fee

  return Math.round(price)
}

/**
 * Find the best machine
 */
export async function findBestMachine(requiredMachineType: string) {
  const machines = await prisma.machine.findMany({
    where: { type: requiredMachineType, availability: true },
    include: { owner: { select: { id: true, name: true, rating: true } } }
  })

  if (machines.length === 0) return null
  return machines.sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))[0]
}

/**
 * Create a job with detailed configuration
 */
export async function createJob(data: {
  customerId: string,
  inputType: 'FILE' | 'TEXT',
  fileUrl?: string,
  description?: string,
  requiredMachineType: string,
  price: number,
  estimatedTime: number,
  configuration: any
}) {
  const bestMachine = await findBestMachine(data.requiredMachineType)

  const job = await prisma.job.create({
    data: {
      inputType: data.inputType,
      fileUrl: data.fileUrl,
      description: data.description,
      requiredMachineType: data.requiredMachineType,
      status: bestMachine ? 'ASSIGNED' : 'PENDING',
      price: data.price,
      estimatedTime: data.estimatedTime,
      customerId: data.customerId,
      assignedMachineId: bestMachine?.id || null,
      makerId: bestMachine?.ownerId || null,
      configuration: data.configuration
    }
  })

  return { job, assignedMachine: bestMachine }
}
