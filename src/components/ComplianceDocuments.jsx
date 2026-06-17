import { motion } from 'framer-motion';
import { BadgeCheck, FileCheck, ExternalLink, Shield } from 'lucide-react';
import { COMPANY } from '../content/company';
import './ComplianceDocuments.css';

const DOCUMENT_PREVIEW =
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=900&q=80';

const DocumentCard = ({
  eyebrow,
  title,
  description,
  previewSrc,
  documentHref,
  viewLabel,
  verifiedLabel,
  regulatoryLabel,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="compliance-doc-card glass-panel"
  >
    <div className="compliance-doc-copy">
      <span className="compliance-doc-eyebrow">{eyebrow}</span>
      <h3 className="compliance-doc-title">{title}</h3>
      <p className="compliance-doc-desc">{description}</p>
      <div className="compliance-doc-badges">
        <span className="compliance-badge">
          <BadgeCheck size={14} />
          {verifiedLabel}
        </span>
        <span className="compliance-badge compliance-badge-muted">
          <Shield size={14} />
          {regulatoryLabel}
        </span>
      </div>
    </div>

    <div className="compliance-doc-display">
      <p className="compliance-display-label">Secure Document Display</p>
      <div className="compliance-doc-frame">
        <img src={previewSrc || DOCUMENT_PREVIEW} alt="" className="compliance-doc-preview" />
        <div className="compliance-doc-overlay">
          <FileCheck size={28} />
          <span>Official record on file</span>
        </div>
      </div>
      <a
        href={documentHref}
        target="_blank"
        rel="noopener noreferrer"
        className="compliance-doc-cta"
      >
        {viewLabel}
        <ExternalLink size={16} />
      </a>
    </div>
  </motion.article>
);

const ComplianceDocuments = ({ showIntro = true, className = '' }) => (
  <section className={`mkt-section compliance-documents-section ${className}`.trim()}>
    <div className="mkt-container">
      {showIntro && (
        <div className="compliance-documents-intro">
          <span className="mkt-eyebrow">Corporate registry &amp; compliance</span>
          <h2 className="mkt-title">Verification you can review</h2>
          <p className="mkt-lead">
            {COMPANY.jurisdictionLong} We publish registration and compliance materials so clients
            and partners can confirm our legal standing before engaging with the platform.
          </p>
        </div>
      )}

      <div className="compliance-documents-grid">
        <DocumentCard
          eyebrow="Certificate of Registration"
          title="New Zealand company registration"
          description="This certificate confirms that Evalrex Portfolio is registered with the New Zealand Companies Office. It establishes our legal entity, registered name, and incorporation details—foundational evidence that we operate as a formally constituted business under New Zealand law."
          previewSrc={COMPANY.documents.certificatePreview}
          documentHref={COMPANY.documents.certificateOfRegistration}
          viewLabel="View Certificate"
          verifiedLabel="Verified Registration"
          regulatoryLabel="Regulatory Documentation"
        />
        <DocumentCard
          eyebrow="Compliance & Verification Documents"
          title="Supporting compliance records"
          description="These materials document policies, identity verification standards, and operational controls aligned with our client onboarding and risk framework. They support due diligence and demonstrate our commitment to accountable, transparent service."
          previewSrc={COMPANY.documents.compliancePreview}
          documentHref={COMPANY.documents.complianceVerification}
          viewLabel="View Compliance Pack"
          verifiedLabel="Verified Registration"
          regulatoryLabel="Regulatory Documentation"
        />
      </div>


    </div>
  </section>
);

export default ComplianceDocuments;
