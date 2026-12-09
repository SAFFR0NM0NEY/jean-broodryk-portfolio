import { PageHeader } from '../components/PageHeader'
import { certifications } from '../data/certifications'
import { formatDate, recordedValidity, todayInSouthAfrica } from '../utils/dates'

export function CertificationsPage() {
  const today = todayInSouthAfrica()
  return <div className="page-entry section-stack"><PageHeader title="Certifications" description={`${certifications.length} completed technology certifications across cloud, DevOps, programming, Microsoft Office and artificial intelligence.`} />
    <div className="prose"><p>Validity is calculated from the owner-recorded expiry dates, including the expiry day, as of {formatDate(today)} (South Africa). Provider status has not been independently verified.</p><p>Azure Developer Associate remains in this register with its recorded expiry date. Examination retirement does not invalidate the recorded active credential.</p></div>
    {[...new Set(certifications.map(item => item.group))].map(group => <section className="stack" key={group}><h2>{group}</h2><div className="directory-grid">{certifications.filter(item => item.group === group).map(item => <article className="panel prose" key={item.id}>
      <h3>{item.name}</h3><p>{item.provider}{item.exam && ` · ${item.exam}`}</p><dl className="record-meta"><div><dt>Awarded</dt><dd><time dateTime={item.awarded}>{formatDate(item.awarded)}</time></dd></div><div><dt>Expires</dt><dd>{item.expires ? <time dateTime={item.expires}>{formatDate(item.expires)}</time> : 'No expiry'}</dd></div></dl><p className="validity">{recordedValidity(item.expires, today)}</p>{item.verificationUrl && <a href={item.verificationUrl}>Official verification</a>}
    </article>)}</div></section>)}
  </div>
}
