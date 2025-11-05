import React from 'react'
import JourneyForm from './components/JourneyForm'
import JourneyTable from './components/JourneyTable'
import { calculateFare, getZones } from './services/api'
import type { Journey, JourneyWithFare } from './types'

export default function App() {
  const [journeys, setJourneys] = React.useState<Journey[]>([{ from_zone: 1, to_zone: 1 }])
  const [results, setResults] = React.useState<JourneyWithFare[]>([])
  const [total, setTotal] = React.useState<number>(0)
  const [loading, setLoading] = React.useState(false)
  const [zones, setZones] = React.useState<number[]>([])
  const [error, setError] = React.useState<string>('')

  React.useEffect(() => {
    getZones().then(setZones).catch(() => {})
  }, [])

  const onSubmit = async () => {
    setError('')
    setLoading(true)
    setResults([])
    setTotal(0)
    try {
      // Basic validation
      if (journeys.length === 0 || journeys.length > 20) {
        setError('Please enter between 1 and 20 journeys.')
        return
      }
      for (const j of journeys) {
        if (!(Number.isInteger(j.from_zone) && Number.isInteger(j.to_zone) && j.from_zone > 0 && j.to_zone > 0)) {
          setError('Zones must be positive integers.')
          return
        }
      }
      const data = await calculateFare({ journeys })
      setResults(data.journeys)
      setTotal(data.total_fare)
    } catch (e: any) {
      const msg = e?.response?.data?.detail || 'Something went wrong. Is the backend running on port 8000?'
      setError(String(msg))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>PearlCard Fare Calculator</h1>
        <div><small className="muted">Configured zones: {zones.join(', ') || '…'}</small></div>
      </div>

      <JourneyForm journeys={journeys} setJourneys={setJourneys} onSubmit={onSubmit} loading={loading} />

      {error && <div className="error">{error}</div>}

      <JourneyTable results={results} total={total} />
    </div>
  )
}
