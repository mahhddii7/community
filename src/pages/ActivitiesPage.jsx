import {useState} from 'react'
import {Plus} from 'lucide-react'
import {useActivities} from '../hooks/useActivities'
import Button from '../components/common/Button'
import ActivityList from '../components/activities/ActivityList'
import CreateActivityModal from '../components/activities/CreateActivityModal'
export default function ActivitiesPage(){const {activities,create}=useActivities();const [open,setOpen]=useState(false);return <div><div className="page-head"><div><span className="eyebrow">مدیریت مشارکت</span><h2>فعالیت‌ها</h2><p>فعالیت‌هایی که اعضا می‌توانند در آن‌ها مشارکت کنند.</p></div><Button onClick={()=>setOpen(true)}><Plus size={18}/> فعالیت جدید</Button></div><ActivityList activities={activities}/><CreateActivityModal open={open} onClose={()=>setOpen(false)} onCreate={create}/></div>}
