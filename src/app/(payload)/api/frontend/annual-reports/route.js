import { NextResponse } from 'next/server'
import { getAnnualReports } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export async function GET() {
  const reports = await getAnnualReports()
  return NextResponse.json(reports)
}
