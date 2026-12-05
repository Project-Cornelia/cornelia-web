import { NextResponse } from 'next/server'
import { getOpenPositions } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function GET() {
  const positions = await getOpenPositions()
  return NextResponse.json(positions)
}
