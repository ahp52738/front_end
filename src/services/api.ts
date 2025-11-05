import axios from 'axios'
import type { DailyRequest, DailyResponse } from '../types'

const API_BASE = 'http://127.0.0.1:8000/api/v1'

export async function calculateFare(payload: DailyRequest): Promise<DailyResponse> {
  const { data } = await axios.post(`${API_BASE}/fare/calculate`, payload)
  return data
}

export async function getZones(): Promise<number[]> {
  const { data } = await axios.get(`${API_BASE}/zones`)
  return data.zones
}
