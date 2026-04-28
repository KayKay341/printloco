import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// GET: List machines (with optional filters)
// POST: Register a new machine (for makers)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')
    const lat = parseFloat(searchParams.get('lat') || '')
    const lng = parseFloat(searchParams.get('lng') || '')
    const radius = parseFloat(searchParams.get('radius') || '10') // default 10km

    // Build where clause
    const where: any = {}
    if (type) where.type = type

    // For simplicity, we're not doing geo-spatial queries in this MVP.
    // In a real app, we would use PostGIS or similar for location-based filtering.
    // We'll just return all machines of the given type (if specified) for now.
    // Note: This is a placeholder for the routing logic.

    const machines = await prisma.machine.findMany({
      where,
      include: {
        owner: {
          select: {
            id: true,
            name: true,
            rating: true
          }
        }
      }
    })

    return NextResponse.json({ machines })
  } catch (error) {
    console.error('Error fetching machines:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    // In a real app, we would authenticate the maker here (via JWT).
    // For MVP, we'll assume the maker is authenticated and we get userId from token.
    // We'll skip authentication for brevity in this example.

    const {
      type,
      capabilities,
      locationLat,
      locationLng,
      availability,
      autoAccept
    } = await request.json()

    // Validate required fields
    if (!type || !capabilities || locationLat === undefined || locationLng === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: type, capabilities, locationLat, locationLng' },
        { status: 400 }
      )
    }

    // In a real app, we would get the ownerId from the authenticated user.
    // For now, we'll use a placeholder. This should be replaced with auth middleware.
    const ownerId = 'placeholder-user-id' // TODO: Replace with actual user ID from auth

    const machine = await prisma.machine.create({
      data: {
        ownerId,
        type,
        capabilities, // This is a JSON field
        locationLat,
        locationLng,
        availability: availability ?? true,
        autoAccept: autoAccept ?? false
      }
    })

    return NextResponse.json({ machine }, { status: 201 })
  } catch (error) {
    console.error('Error registering machine:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}