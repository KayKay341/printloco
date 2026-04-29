// Service for pricing engine and freelancer matching

import prisma from './prisma'

// Service category base multipliers
const SERVICE_CATEGORY_MULTIPLIERS: Record<string, number> = {
  'DESIGN': 1.2,
  'WRITING': 1.0,
  'PROGRAMMING': 1.5,
  'MARKETING': 1.1,
  'VIDEO': 1.4,
  'DEFAULT': 1.0
}

// Expertise level multipliers
const EXPERTISE_MULTIPLIERS: Record<string, number> = {
  'BEGINNER': 0.8,
  'INTERMEDIATE': 1.0,
  'EXPERT': 1.5,
  'PRO': 2.5
}

// Urgency/Speed multipliers
const URGENCY_MULTIPLIERS: Record<string, number> = {
  'BUDGET': 0.8,    // Slower delivery
  'STANDARD': 1.0,
  'FAST': 1.5       // Express delivery
}

// Complexity multipliers
const COMPLEXITY_MULTIPLIERS: Record<string, number> = {
  'SIMPLE': 0.7,
  'STANDARD': 1.0,
  'COMPLEX': 1.5,
  'ENTERPRISE': 2.5
}

/**
 * Detect required service category from description or file
 */
export function detectServiceCategory(
  fileName: string | undefined,
  description: string | undefined
): string {
  const textToAnalyze = `${fileName || ''} ${description || ''}`.toLowerCase()

  if (textToAnalyze.includes('logo') || textToAnalyze.includes('design') || textToAnalyze.includes('graphic')) return 'DESIGN'
  if (textToAnalyze.includes('code') || textToAnalyze.includes('website') || textToAnalyze.includes('app') || textToAnalyze.includes('bug')) return 'PROGRAMMING'
  if (textToAnalyze.includes('write') || textToAnalyze.includes('article') || textToAnalyze.includes('blog') || textToAnalyze.includes('copy')) return 'WRITING'
  if (textToAnalyze.includes('video') || textToAnalyze.includes('edit') || textToAnalyze.includes('animation')) return 'VIDEO'
  if (textToAnalyze.includes('ad') || textToAnalyze.includes('seo') || textToAnalyze.includes('social')) return 'MARKETING'

  return 'DESIGN' // Default to Design
}

/**
 * Estimate delivery time in days
 */
export function estimateDeliveryDays(
  serviceCategory: string,
  complexity: string = 'STANDARD',
  urgency: string = 'STANDARD'
): number {
  let baseDays = 3
  
  // Adjust by category
  if (serviceCategory === 'PROGRAMMING') baseDays = 5
  if (serviceCategory === 'WRITING') baseDays = 2
  if (serviceCategory === 'VIDEO') baseDays = 4

  // Adjust by complexity
  if (complexity === 'SIMPLE') baseDays *= 0.5
  if (complexity === 'COMPLEX') baseDays *= 1.5
  if (complexity === 'ENTERPRISE') baseDays *= 3

  // Adjust by urgency
  if (urgency === 'FAST') baseDays *= 0.5
  if (urgency === 'BUDGET') baseDays *= 2

  return Math.max(1, Math.round(baseDays))
}

/**
 * Calculate service price
 */
export function calculateServicePrice(params: {
  serviceCategory: string,
  expertiseLevel: string,
  complexity: string,
  urgency: string,
  revisions: number,
  quantity: number
}): number {
  const BASE_RATE = 2000 // $20.00 base starting price
  
  const multipliers = [
    SERVICE_CATEGORY_MULTIPLIERS[params.serviceCategory] || 1.0,
    EXPERTISE_MULTIPLIERS[params.expertiseLevel] || 1.0,
    COMPLEXITY_MULTIPLIERS[params.complexity] || 1.0,
    URGENCY_MULTIPLIERS[params.urgency] || 1.0,
  ]

  const totalMultiplier = multipliers.reduce((acc, curr) => acc * curr, 1.0)
  
  let price = BASE_RATE * totalMultiplier * params.quantity
  
  // Add price for revisions (e.g., $5 per extra revision)
  if (params.revisions > 0) {
    price += (params.revisions * 500)
  }

  price *= 1.15 // 15% Platform fee

  return Math.round(price)
}

/**
 * Find the best freelancer for the job
 */
export async function findBestFreelancer(serviceCategory: string) {
  // In a real app, we'd search by skills in the JSON field
  // For MVP, we'll fetch available freelancers and sort by rating
  const freelancers = await prisma.freelancerProfile.findMany({
    where: { availability: true },
    include: { user: { select: { id: true, name: true, rating: true } } }
  })

  if (freelancers.length === 0) return null
  
  // Sort by rating descending
  return freelancers.sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))[0]
}

/**
 * Create a job with service configuration
 */
export async function createServiceJob(data: {
  customerId: string,
  inputType: 'FILE' | 'TEXT',
  fileUrl?: string,
  description?: string,
  serviceCategory: string,
  price: number,
  estimatedDays: number,
  requirements: any
}) {
  const bestFreelancer = await findBestFreelancer(data.serviceCategory)

  const job = await prisma.job.create({
    data: {
      inputType: data.inputType,
      fileUrl: data.fileUrl,
      description: data.description,
      serviceCategory: data.serviceCategory,
      status: bestFreelancer ? 'ASSIGNED' : 'PENDING',
      price: data.price,
      estimatedDays: data.estimatedDays,
      customerId: data.customerId,
      assignedFreelancerProfileId: bestFreelancer?.id || null,
      freelancerId: bestFreelancer?.userId || null,
      requirements: data.requirements
    }
  })

  return { job, assignedFreelancer: bestFreelancer }
}
