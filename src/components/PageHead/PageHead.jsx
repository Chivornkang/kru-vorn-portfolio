import './PageHead.css'
export default function PageHead({ kicker, title, lead }) {
  return (
    <div className="head">
      <p className="kicker">{kicker}</p>
      <h1><span className="grad">{title}</span></h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}
