import React, {useState, useMemo, useEffect} from 'react'
import { ResponsiveContainer, BarChart, Bar, Tooltip } from 'recharts'
import { generateDailyPlan } from '../utils/smartScheduler'

export default function DashboardPage({plan,setPlan}){
  const [query,setQuery]=useState('')
  const summary = useMemo(()=>{ const total=plan.length; const done=plan.filter(p=>p.status==='Done').length; const bySub={}; plan.forEach(p=> bySub[p.subject]=(bySub[p.subject]||0)+(p.status==='Done'?1:0)); return {total,done,percent: Math.round(done/total*100)||0,bySub}} , [plan])
  const prelimDate = new Date('2026-05-25')
  const daysLeft = Math.ceil((prelimDate - new Date())/(1000*60*60*24))
  const [pomodoroOn,setPomodoroOn]=useState(false)
  const [timer,setTimer]=useState(25*60)
  const [slots, setSlots] = useState([])

  useEffect(()=> {
    let t;
    if(pomodoroOn) {
      t = setInterval(()=> setTimer(prev => prev>0?prev-1:25*60), 1000)
    }
    return ()=> clearInterval(t)
  },[pomodoroOn])

  function requestNotifications() {
    if(!('Notification' in window)) return alert('Notifications not supported by browser.')
    Notification.requestPermission().then(p=> alert('Permission: '+p))
  }

  function scheduleDailyNotification(hour=7,minute=0) {
    if(Notification.permission === 'granted') {
      new Notification('UPSC Tracker Reminder', {body:'Time to study — open your UPSC Tracker.'})
    } else {
      alert('Please allow notifications first.')
    }
  }

  function generateToday() {
    const generated = generateDailyPlan(plan, {historyFirst: true})
    setSlots(generated)
  }

  return (
    <div>
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-slate-500">Prelims Countdown</div>
          <div className="text-2xl font-semibold">{daysLeft} days</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-slate-500">Overall Progress</div>
          <div className="text-2xl font-semibold">{summary.percent}%</div>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <div className="text-sm text-slate-500">Subject Snapshot</div>
          <div style={{height:120}}>
            <ResponsiveContainer width="100%" height={100}>
              <BarChart data={Object.keys(summary.bySub).map(k=>({name:k,value:summary.bySub[k]}))}>
                <Tooltip/>
                <Bar dataKey="value"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="p-4 bg-white rounded shadow mb-4">
        <div className="flex items-center gap-2 mb-2">
          <input className="p-2 border rounded flex-1" placeholder="Search topics or subjects" value={query} onChange={e=>setQuery(e.target.value)} />
          <button onClick={requestNotifications} className="px-3 py-2 bg-slate-800 text-white rounded">Enable Notifications</button>
          <button onClick={()=>scheduleDailyNotification()} className="px-3 py-2 border rounded">Send Test Notification</button>
        </div>
        <div className="flex gap-2">
          <button onClick={generateToday} className="px-3 py-2 bg-emerald-500 text-white rounded">Generate Today's Plan</button>
          <button onClick={()=>{ navigator.clipboard.writeText(JSON.stringify(slots)); alert('Copied') }} className="px-3 py-2 border rounded">Copy Generated Slots</button>
        </div>
        <div className="mt-3">
          {slots.map((s,i)=> (<div key={i} className="p-2 border rounded mb-1">{s.subject} — {s.topic} • MCQs: {s.mcqs}</div>))}
        </div>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h3 className="font-semibold mb-2">Pomodoro</h3>
        <div className="flex items-center gap-2">
          <div className="text-xl font-mono">{Math.floor(timer/60).toString().padStart(2,'0')}:{(timer%60).toString().padStart(2,'0')}</div>
          {!pomodoroOn ? <button onClick={()=>setPomodoroOn(true)} className="px-3 py-2 bg-slate-800 text-white rounded">Start 25/5</button> : <button onClick={()=>setPomodoroOn(false)} className="px-3 py-2 border rounded">Stop</button>}
        </div>
      </div>
    </div>
  )
}
