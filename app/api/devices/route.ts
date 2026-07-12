import { NextResponse } from 'next/server'
import { IOT_DEVICES, NETWORK_DEVICES, ACCESS_DEVICES } from '@/lib/mock/devices'

export async function GET() {
  // In production, merge with real IoT/BMS API responses
  return NextResponse.json({
    iot: IOT_DEVICES,
    networking: NETWORK_DEVICES,
    access: ACCESS_DEVICES,
  })
}
