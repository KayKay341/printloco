import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const skills = searchParams.get('skills')
    
    const where: any = { availability: true }
    // In a more advanced implementation, we would filter by skills JSON field
    
    const freelancers = await prisma.freelancerProfile.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            rating: true
          }
        }
      }
    })

    return NextResponse.json({ freelancers })
  } catch (error) {
    console.error('Error fetching freelancers:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const {
      userId,
      bio,
      skills,
      portfolio,
      baseRate,
      availability
    } = await request.json()

    if (!userId || !skills || baseRate === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, skills, baseRate' },
        { status: 400 }
      )
    }

    const freelancer = await prisma.freelancerProfile.create({
      data: {
        userId,
        bio,
        skills, // This is a JSON field
        portfolio, // This is a JSON field
        baseRate,
        availability: availability ?? true
      }
    })

    // Update user role to FREELANCER
    await prisma.user.update({
      where: { id: userId },
      data: { role: 'FREELANCER' }
    })

    return NextResponse.json({ freelancer }, { status: 201 })
  } catch (error) {
    console.error('Error registering freelancer:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
