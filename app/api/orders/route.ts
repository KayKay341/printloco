import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    // In a real app, we would authenticate the user here (via JWT).
    // For MVP, we'll assume the user is authenticated and we get userId from token.
    // We'll skip authentication for brevity in this example.

    const {
      jobId,
      paymentStatus // PENDING, PROCESSING, COMPLETED, FAILED, REFUNDED
    } = await request.json()

    // Validate input
    if (!jobId) {
      return NextResponse.json(
        { error: 'Job ID is required' },
        { status: 400 }
      )
    }

    // Check if job exists
    const job = await prisma.job.findUnique({
      where: { id: jobId }
    })

    if (!job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      )
    }

    // Check if order already exists for this job
    const existingOrder = await prisma.order.findUnique({
      where: { jobId }
    })

    if (existingOrder) {
      return NextResponse.json(
        { error: 'Order already exists for this job' },
        { status: 400 }
      )
    }

    // Create order
    const order = await prisma.order.create({
      data: {
        jobId,
        paymentStatus: paymentStatus || 'PENDING',
        amount: job.price // Use job price
      }
    })

    return NextResponse.json({ order }, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET: List orders (with optional filters)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const jobId = searchParams.get('jobId')
    const paymentStatus = searchParams.get('paymentStatus')

    // Build where clause
    const where: any = {}
    if (jobId) where.jobId = jobId
    if (paymentStatus) where.paymentStatus = paymentStatus

    const orders = await prisma.order.findMany({
      where,
      include: {
        job: {
          include: {
            customer: {
              select: {
                id: true,
                name: true
              }
            },
            assignedMachine: {
              include: {
                owner: {
                  select: {
                    id: true,
                    name: true,
                    rating: true
                  }
                }
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ orders })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// PUT: Update order status (e.g., after payment completion)
export async function PUT(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    const { paymentStatus } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'Order ID is required' },
        { status: 400 }
      )
    }

    const order = await prisma.order.update({
      where: { id },
      data: { paymentStatus }
    })

    return NextResponse.json({ order })
  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}