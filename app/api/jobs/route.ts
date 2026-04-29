import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { detectServiceCategory, estimateDeliveryDays, calculateServicePrice, createServiceJob } from '@/lib/services'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      fileUrl,
      description,
      serviceCategory,
      expertiseLevel,
      complexity,
      urgency,
      revisions,
      quantity,
      requirements
    } = body

    // Detect or use provided service category
    const finalCategory = serviceCategory || detectServiceCategory(
      fileUrl ? fileUrl.split('/').pop() : undefined,
      description
    )

    // Estimate delivery days
    const estimatedDays = estimateDeliveryDays(finalCategory, complexity, urgency)

    // Calculate real price
    const price = calculateServicePrice({
      serviceCategory: finalCategory,
      expertiseLevel: expertiseLevel || 'INTERMEDIATE',
      complexity: complexity || 'STANDARD',
      urgency: urgency || 'STANDARD',
      revisions: parseInt(revisions) || 0,
      quantity: parseInt(quantity) || 1
    })

    const customerId = 'placeholder-user-id' // TODO: Replace with auth

    // Create job with service configuration
    const { job, assignedFreelancer } = await createServiceJob({
      customerId,
      inputType: fileUrl ? 'FILE' : 'TEXT',
      fileUrl,
      description,
      serviceCategory: finalCategory,
      price,
      estimatedDays,
      requirements: {
        ...requirements,
        expertiseLevel,
        complexity,
        urgency,
        revisions,
        quantity
      }
    })

    return NextResponse.json({ job, assignedFreelancer }, { status: 201 })
  } catch (error) {
    console.error('Error creating service job:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const customerId = searchParams.get('customerId')
    const freelancerId = searchParams.get('freelancerId')
    const status = searchParams.get('status')

    if (id) {
      const job = await prisma.job.findUnique({
        where: { id },
        include: {
          customer: { select: { id: true, name: true } },
          assignedFreelancer: { include: { user: { select: { id: true, name: true, rating: true } } } }
        }
      })
      return NextResponse.json({ job })
    }

    const where: any = {}
    if (customerId) where.customerId = customerId
    if (freelancerId) where.freelancerId = freelancerId
    if (status) where.status = status

    const jobs = await prisma.job.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true } },
        assignedFreelancer: { include: { user: { select: { id: true, name: true, rating: true } } } }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ jobs })
  } catch (error) {
    console.error('Error fetching jobs:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
