import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { detectRequiredMachineType, estimateProductionTime, calculatePrice, createJob } from '@/lib/services'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const {
      fileUrl,
      description,
      machineType,
      materialCategory,
      specificMaterial,
      color,
      quality,
      infill,
      strength,
      surface,
      quantity,
      sizeCategory,
      speed
    } = body

    // Detect or use provided machine type
    const requiredMachineType = machineType || detectRequiredMachineType(
      fileUrl ? fileUrl.split('/').pop() : undefined,
      description
    )

    // Estimate production time
    const fileSize = fileUrl ? 1024 * 1024 : undefined
    const descriptionLength = description ? description.length : undefined
    const estimatedTime = estimateProductionTime(fileSize, descriptionLength, requiredMachineType, quality)

    // Calculate real price
    const price = calculatePrice({
      machineType: requiredMachineType,
      productionTimeMinutes: estimatedTime,
      materialCategory,
      speed,
      quality,
      infill,
      strength,
      surface,
      quantity: parseInt(quantity) || 1
    })

    const customerId = 'placeholder-user-id' // TODO: Replace with auth

    // Create job with full configuration
    const { job, assignedMachine } = await createJob({
      customerId,
      inputType: fileUrl ? 'FILE' : 'TEXT',
      fileUrl,
      description,
      requiredMachineType,
      price,
      estimatedTime,
      configuration: {
        specificMaterial,
        color,
        quality,
        infill,
        strength,
        surface,
        quantity,
        sizeCategory,
        speed
      }
    })

    return NextResponse.json({ job, assignedMachine }, { status: 201 })
  } catch (error) {
    console.error('Error creating job:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const customerId = searchParams.get('customerId')
    const makerId = searchParams.get('makerId')
    const status = searchParams.get('status')

    if (id) {
      const job = await prisma.job.findUnique({
        where: { id },
        include: {
          customer: { select: { id: true, name: true } },
          assignedMachine: { include: { owner: { select: { id: true, name: true, rating: true } } } }
        }
      })
      return NextResponse.json({ job })
    }

    const where: any = {}
    if (customerId) where.customerId = customerId
    if (makerId) where.makerId = makerId
    if (status) where.status = status

    const jobs = await prisma.job.findMany({
      where,
      include: {
        customer: { select: { id: true, name: true } },
        assignedMachine: { include: { owner: { select: { id: true, name: true, rating: true } } } }
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json({ jobs })
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
