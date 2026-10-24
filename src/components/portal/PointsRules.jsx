import { Award, Info } from 'lucide-react'
import { pointsRules } from '../../data/pointsRules'
export default function PointsRules() {
 return <section className="surface rules-panel"><div className="panel-heading"><div><span className="eyebrow">شفاف و مشخص</span><h3>امتیاز چطور محاسبه می‌شه؟</h3></div><span className="rules-icon"><Award size={19}/></span></div><div className="rules-list">{pointsRules.map((rule,i)=><div className="rule-row" key={rule.label}><div className="rule-number">{String(i+1).padStart(2,'0')}</div><div className="rule-text"><b>{rule.label}</b><small>{rule.note}</small></div><strong>+{rule.points.toLocaleString('fa-IR')}</strong></div>)}</div><div className="rules-note"><Info size={15}/><span>امتیاز نهایی پس از بررسی و ثبت توسط نماینده انجمن به‌روزرسانی می‌شود.</span></div></section>
}
