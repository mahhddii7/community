import {NavLink} from 'react-router-dom'
import {LayoutDashboard,CalendarDays,Trophy,Users,Settings} from 'lucide-react'
import {navItems} from '../../utils/constants'
const icons={LayoutDashboard,CalendarDays,Trophy,Users,Settings}
export default function Sidebar({community}){return <aside className="sidebar"><div className="brand"><div className="brand-logo">{community.logo}</div><div><b>{community.name}</b><span>Community Platform</span></div></div><nav>{navItems.map(item=>{const Icon=icons[item.icon];return <NavLink key={item.to} to={item.to} className={({isActive})=>isActive?'nav-item active':'nav-item'}><Icon size={19}/><span>{item.label}</span></NavLink>})}</nav><div className="sidebar-footer"><span>انجمن فعال</span><strong>{community.short}</strong></div></aside>}
