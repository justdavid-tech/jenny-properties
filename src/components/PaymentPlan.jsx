import {useState} from 'react'
import {money} from '../data/properties'
export default function PaymentPlan({p}){const min=Number(p.minDeposit)||0,max=Number(p.maxMonths)
const [deposit,setD]=useState(min),[months,setM]=useState(max)
const valid=deposit>=min&&deposit<=p.price&&months>=1&&months<=max
return <section className="mt-10 rounded-3xl bg-mist p-6"><h2 className="mb-3">Payment plan</h2>{p.paymentPlan&&<p>{p.paymentPlan}</p>}
<div className="my-4 grid gap-3 sm:grid-cols-2"><label className="text-sm font-bold">Deposit (₦)<input type="number" min={min} className="field rounded-xl" value={deposit} onChange={e=>setD(Number(e.target.value))}/></label><label className="text-sm font-bold">Months (up to {max})<input type="number" min="1" max={max} className="field rounded-xl" value={months} onChange={e=>setM(Number(e.target.value))}/></label></div>
<p className="font-serif text-2xl text-navy" role="status">{valid?`${money(Math.ceil((p.price-deposit)/months))} per month`:`Deposit at least ${money(min)} and choose 1 to ${max} months`}</p><p className="mt-2 text-sm">Estimate only. Excludes interest, legal and other fees. Confirm terms in writing.</p></section>}
