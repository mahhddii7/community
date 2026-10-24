import { Search, ArrowLeft, UserRoundSearch } from 'lucide-react'
import { useMemo, useState } from 'react'
import Avatar from './Avatar'

export default function MemberSearch({ members, onSelect }) {
  const [query, setQuery] = useState('')
  const results = useMemo(() => query.trim() ? members.filter(m => m.name.includes(query.trim())).slice(0, 5) : [], [members, query])
  return <div className="member-search-wrap">
    <div className="member-search-title"><span className="search-icon"><UserRoundSearch size={19}/></span><div><strong>امتیاز خودت رو پیدا کن</strong><small>نامت رو جست‌وجو کن تا خلاصه عملکردت رو ببینی.</small></div></div>
    <div className="search-input-wrap"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="مثلاً علی احمدی" aria-label="جست‌وجوی نام عضو"/><span className="search-hint">جست‌وجو</span></div>
    {query.trim() && <div className="search-results">{results.length ? results.map(member => <button key={member.id} className="search-result" onClick={() => { onSelect(member); setQuery('') }}><Avatar initials={member.initials}/><span><b>{member.name}</b><small>{member.role}</small></span><ArrowLeft size={16}/></button>) : <div className="no-results">عضوی با این نام پیدا نشد.</div>}</div>}
  </div>
}
