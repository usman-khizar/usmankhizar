'use client'

import { useEffect, useState } from 'react'
import type { ResourceChecklist as Data } from '@/lib/resources'

/** Interactive checklist. Ticks are kept in this browser only (localStorage), never sent anywhere. */
export default function ResourceChecklist({ data }: { data: Data }) {
  const key = `uk-checklist-${data.slug}`
  const total = data.groups.reduce((n, g) => n + g.items.length, 0)
  const [done, setDone] = useState<string[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || '[]')
      // Reading saved progress after mount keeps the server and first client render identical.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(saved)) setDone(saved.filter((x) => typeof x === 'string'))
    } catch {}
    setLoaded(true)
  }, [key])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(key, JSON.stringify(done))
    } catch {}
  }, [done, key, loaded])

  function toggle(id: string) {
    setDone((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function reset() {
    if (window.confirm('Clear all ticks on this checklist?')) setDone([])
  }

  const pct = Math.round((done.length / total) * 100)
  const starts = data.groups.map((_, i) => data.groups.slice(0, i).reduce((t, g) => t + g.items.length, 0))

  return (
    <>
      {data.groups.map((group, i) => {
        const groupDone = group.items.filter((_, j) => done.includes(`${i}-${j}`)).length
        return (
          <fieldset key={group.area} className="check-group">
            <legend>
              {group.area} <span className="check-group-count">{groupDone}/{group.items.length}</span>
            </legend>
            {group.items.map((item, j) => {
              const id = `${i}-${j}`
              return (
                <label key={id} htmlFor={`rc-${id}`}>
                  <input id={`rc-${id}`} type="checkbox" checked={done.includes(id)} onChange={() => toggle(id)} />
                  <span>
                    <strong className="check-item-title">{starts[i] + j + 1}. {item.title}</strong>
                    {item.note && <span className="check-item-note">{item.note}</span>}
                  </span>
                </label>
              )
            })}
          </fieldset>
        )
      })}
      <div className="check-score" role="status">
        <p className="check-total">{done.length} of {total}</p>
        <div className="check-bar" aria-hidden="true"><span style={{ width: `${pct}%` }} /></div>
        <p>{done.length === total ? 'All done. Come back and check again each quarter.' : 'Your progress is saved in this browser.'}</p>
        <button type="button" className="check-reset" onClick={reset} disabled={!done.length}>Reset</button>
      </div>
    </>
  )
}
