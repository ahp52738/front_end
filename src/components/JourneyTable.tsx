import React from 'react'
import type { JourneyWithFare } from '../types'

type Props = {
  results: JourneyWithFare[]
  total: number
}

export default function JourneyTable({ results, total }: Props) {
  if (results.length === 0) return null
  return (
    <div className="card">
      <h2>Results</h2>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>From Zone</th>
            <th>To Zone</th>
            <th>Fare</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{r.from_zone}</td>
              <td>{r.to_zone}</td>
              <td>{r.fare}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="total" colSpan={3}>Total</td>
            <td className="total">{total}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
