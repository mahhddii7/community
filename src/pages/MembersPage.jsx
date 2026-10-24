import {useState} from 'react'
import {Plus} from 'lucide-react'
import {useMembers} from '../hooks/useMembers'
import Button from '../components/common/Button'
import MemberList from '../components/members/MemberList'
import AddMemberModal from '../components/members/AddMemberModal'
export default function MembersPage(){const {members,add}=useMembers();const [open,setOpen]=useState(false);return <div><div className="page-head"><div><span className="eyebrow">Community Members</span><h2>اعضای انجمن</h2><p>اعضا و میزان مشارکت آن‌ها را مدیریت کنید.</p></div><Button onClick={()=>setOpen(true)}><Plus size={18}/> افزودن عضو</Button></div><MemberList members={members}/><AddMemberModal open={open} onClose={()=>setOpen(false)} onAdd={add}/></div>}
