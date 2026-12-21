import { useEffect, useState } from "react";
const stages=["Connect GitHub","Build Docker","Push Image","Deploy EC2","Live"];
export default function AnimatedPipeline(){
 const [active,setActive]=useState(0);
 useEffect(()=>{const id=setInterval(()=>setActive(a=>(a+1)%stages.length),1600);return()=>clearInterval(id)},[]);
 return <div className="dh-pipeline">
  <div className="dh-pipeline-head"><span>HOW DEPLOYMENT FLOWS</span><b>{stages[active]}</b></div>
  <div className="dh-track"><div className="dh-fill" style={{width:`${(active/(stages.length-1))*100}%`}}/></div>
  <div className="dh-stages">{stages.map((s,i)=><div key={s} className={`dh-stage ${i<=active?"on":""} ${i===active?"now":""}`}><span>{i<active?"✓":i+1}</span><p>{s}</p></div>)}</div>
  <div className="dh-segments">{stages.map((s,i)=><i key={s} className={i<=active?"on":""}/>)}</div>
 </div>
}
