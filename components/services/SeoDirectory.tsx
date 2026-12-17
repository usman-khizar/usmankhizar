import Link from 'next/link'
import './seo-directory.css'
import { industryPages } from '@/lib/service-content/industries'
import { locationPages } from '@/lib/service-content/locations'
import { healthcarePages } from '@/lib/service-content/healthcare'

const short = (name: string) => name.replace(/^SEO Consultant for /, '').replace(/ Businesses$/, '')

/** Links to every industry and city SEO page, so visitors and search engines can reach them. */
export default function SeoDirectory() {
  return (
    <section className="seo-dir" aria-labelledby="seo-dir-heading">
      <div className="seo-dir-wrap">
        <h2 id="seo-dir-heading">SEO by industry and city</h2>
        <p>Every industry searches differently. Pick yours to see what SEO looks like for it.</p>
        <div className="seo-dir-cols">
          <div>
            <h3>Industries</h3>
            <ul>{[...healthcarePages, ...industryPages].map((p) => <li key={p.slug}><Link href={`/services/${p.slug}`}>{p.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Cities (remote)</h3>
            <ul>{locationPages.map((p) => <li key={p.slug}><Link href={`/services/${p.slug}`}>SEO consultant, {short(p.name)}</Link></li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
