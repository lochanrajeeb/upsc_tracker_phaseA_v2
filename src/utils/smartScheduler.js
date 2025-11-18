export function generateDailyPlan(plan, preferences={}) {
  // Simple algorithm: prioritize subjects with least completed days this week
  const subjects = [...new Set(plan.map(p=>p.subject))];
  const doneCount = {};
  subjects.forEach(s=> doneCount[s]=0);
  plan.forEach(p=> { if(p.status==='Done') doneCount[p.subject]++; });
  subjects.sort((a,b)=> doneCount[a]-doneCount[b]);
  if(preferences.historyFirst && subjects.includes('History')) {
    subjects.splice(subjects.indexOf('History'),1);
    subjects.unshift('History');
  }
  const todaySlots = subjects.slice(0,3).map((s,i)=>({
    subject: s,
    topic: `Smart topic ${i+1} for ${s}`,
    mcqs: 40 + i*10
  }));
  return todaySlots;
}
