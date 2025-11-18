import React from 'react'
import { NavLink } from 'react-router-dom'
const subjects = ["Master","History","Geography","Polity","Economy","Environment","S&T","CSAT","Sociology"]
export default function Sidebar(){
  return (
    <aside className="w-64 bg-white p-4 shadow-sm h-full">
      <div className="mb-4"><div className="text-lg font-semibold">UPSC Tracker</div><div className="text-sm text-slate-500">Phase A</div></div>
      <nav className="flex flex-col gap-2">
        <NavLink to="/plan" className={({isActive})=>`p-2 rounded ${isActive? 'bg-slate-100':''}`}>Master</NavLink>
        {subjects.filter(s=>s!=='Master').map(s=> (<NavLink key={s} to={`/subject/${s}`} className={({isActive})=>`p-2 rounded ${isActive? 'bg-slate-100':''}`}>{s}</NavLink>))}
      </nav>
    </aside>
  )
}
