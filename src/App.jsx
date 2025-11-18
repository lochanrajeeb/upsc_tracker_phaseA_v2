import React, {useState} from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import PlanPage from './pages/PlanPage'
import SubjectPage from './pages/SubjectPage'
import samplePlan from './sample/samplePlan'

export default function App(){
  const [plan, setPlan] = useState(samplePlan())
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 p-6">
        <Header />
        <Routes>
          <Route path="/" element={<DashboardPage plan={plan} setPlan={setPlan} />} />
          <Route path="/plan" element={<PlanPage plan={plan} setPlan={setPlan} />} />
          <Route path="/subject/:name" element={<SubjectPage plan={plan} setPlan={setPlan} />} />
        </Routes>
      </div>
    </div>
  )
}
