import React from 'react'
import type { Journey } from '../types'

type Props = {
  journeys: Journey[]
  setJourneys: (j: Journey[]) => void
  onSubmit: () => void
  loading: boolean
}

const MAX = 20

export default function JourneyForm({ journeys, setJourneys, onSubmit, loading }: Props) {
  const addRow = () => {
    if (journeys.length >= MAX) return
    setJourneys([...journeys, { from_zone: 1, to_zone: 1 }])
  }

  const removeRow = (idx: number) => {
    const next = journeys.filter((_, i) => i !== idx)
    setJourneys(next)
  }

  const updateField = (idx: number, field: 'from_zone' | 'to_zone', value: number) => {
    const next = journeys.map((j, i) => i === idx ? { ...j, [field]: value } : j)
    setJourneys(next)
  }

  return (
    <div className="card">
      <div className="header">
        <h2>Enter up to 20 journeys</h2>
        <div className="actions">
          <button onClick={addRow} disabled={journeys.length >= MAX}>Add Journey</button>
        </div>
      </div>
      <small className="muted">Zones are positive integers (e.g., 1, 2, 3...).</small>
      {journeys.map((j, idx) => (
        <div className="row" key={idx}>
          <span>#{idx + 1}</span>
          <input
            type="number"
            min={1}
            placeholder="From zone (e.g. 1)"
            value={j.from_zone}
            onChange={(e) => updateField(idx, 'from_zone', Math.max(1, Number(e.target.value)))}
          />
          <input
            type="number"
            min={1}
            placeholder="To zone (e.g. 2)"
            value={j.to_zone}
            onChange={(e) => updateField(idx, 'to_zone', Math.max(1, Number(e.target.value)))}
          />
          <button onClick={() => removeRow(idx)} disabled={journeys.length === 1}>Remove</button>
        </div>
      ))}
      <div className="actions">
        <button onClick={onSubmit} disabled={loading}>{loading ? 'Calculating…' : 'Calculate Fares'}</button>
      </div>
    </div>
  )
}
