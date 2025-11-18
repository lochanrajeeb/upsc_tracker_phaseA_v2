import React, {useState, useMemo} from 'react'

export default function PlanPage({plan,setPlan}){
  const [filter,setFilter]=useState('All')
  const [q,setQ]=useState('')

  const filtered = useMemo(()=> plan.filter(p=> (filter==='All'||p.subject===filter) && (p.topic.toLowerCase().includes(q.toLowerCase())||p.subject.toLowerCase().includes(q.toLowerCase())) ), [plan,filter,q])

  function toggleDone(id){
    const copy = plan.map(p=> p.id===id? {...p, status: p.status==='Done'?'':'Done'}:p)
    setPlan(copy)
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <select value={filter} onChange={e=>setFilter(e.target.value)} className="p-2 border rounded">
          <option>All</option><option>History</option><option>Geography</option><option>Polity</option><option>Economy</option><option>Environment</option><option>S&T</option><option>CSAT</option>
        </select>
        <input className="p-2 border rounded flex-1" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full table-auto">
          <thead className="text-sm text-slate-600"><tr><th className="p-2">Date</th><th>Day</th><th>Subject</th><th>Topic</th><th>MCQs</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(r=> (<tr key={r.id} className="border-t"><td className="p-2">{r.date}</td><td>{r.day}</td><td>{r.subject}</td><td>{r.topic}</td><td>{r.mcqs}</td><td><input type="checkbox" checked={r.status==='Done'} onChange={()=>toggleDone(r.id)} /></td></tr>))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
