import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand } from './Brand'
import { applicationConfig } from '../config/application'
import { companyDetails } from '../config/company'
import { companyNavigation, legalNavigation, productNavigation } from '../data/sitePages'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>AG Markets is a financial intelligence product operated by {companyDetails.legalName}. This public website provides product information and general education; the terminal is separate.</p>
        </div>
        <div>
          <h3>Platform</h3>
          {productNavigation.map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}
        </div>
        <div>
          <h3>Company</h3>
          {companyNavigation.map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}
        </div>
        <div>
          <h3>Legal</h3>
          {legalNavigation.map((item) => <Link key={item.path} to={item.path}>{item.label}</Link>)}
        </div>
        <div>
          <h3>Terminal</h3>
          <a href={applicationConfig.applicationUrl} target="_blank" rel="noopener noreferrer">
            Access Terminal <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 {companyDetails.legalName}. All rights reserved.</span>
        <span>AG Markets is a product of {companyDetails.legalName}.</span>
        <span>CIPC Registration No. {companyDetails.registrationNumber}.</span>
        <span>Financial markets involve risk. <Link to="/risk-disclosure">Read the risk disclosure.</Link></span>
      </div>
    </footer>
  )
}
