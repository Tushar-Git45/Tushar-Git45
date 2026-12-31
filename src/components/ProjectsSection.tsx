import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Database, FileCode2, GitBranch, Github, Layers } from 'lucide-react';
import { RESUME } from '../data/resume';
import Tilt3DCard from './Tilt3DCard';

interface QualityRule {
  id: string;
  label: string;
  yaml: string;
  sql: string;
}

const QUALITY_RULES: QualityRule[] = [
  {
    id: 'not_null_customer',
    label: 'not_null_customer',
    yaml: '  - check: not_null\n    column: CustomerID',
    sql: 'CustomerID IS NOT NULL',
  },
  {
    id: 'positive_qty',
    label: 'positive_quantity',
    yaml: '  - check: range\n    column: Quantity\n    min: 1',
    sql: 'Quantity > 0',
  },
  {
    id: 'valid_price',
    label: 'valid_unit_price',
    yaml: '  - check: range\n    column: UnitPrice\n    min: 0.01',
    sql: 'UnitPrice > 0',
  },
  {
    id: 'valid_invoice',
    label: 'valid_invoice_no',
    yaml: '  - check: not_null\n    column: InvoiceNo',
    sql: "InvoiceNo NOT LIKE 'C%'",
  },
];

type MLModel = 'rf' | 'lr';

const MODEL_DETAILS: Record<
  MLModel,
  { name: string; role: string; summary: string; focus: string[] }
> = {
  rf: {
    name: 'Random Forest',
    role: 'Ensemble Pattern Discovery',
    summary:
      'Captures non-linear feature interactions across preprocessed transport records to model complex demand patterns.',
    focus: ['Non-linear relationships', 'Feature pattern ranking', 'Ensemble stability'],
  },
  lr: {
    name: 'Logistic Regression',
    role: 'Interpretable Baseline Classifier',
    summary:
      'Provides a clean statistical baseline for demand classification and directional insights during exploratory evaluation.',
    focus: ['Interpretable weights', 'Fast baseline iteration', 'Statistical clarity'],
  },
};

export default function ProjectsSection() {
  const [enabledRules, setEnabledRules] = useState<string[]>([
    'not_null_customer',
    'positive_qty',
    'valid_price',
  ]);
  const [previewMode, setPreviewMode] = useState<'yaml' | 'sql'>('yaml');
  const [selectedModel, setSelectedModel] = useState<MLModel>('rf');

  const toggleRule = (id: string) => {
    setEnabledRules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeRules = useMemo(
    () => QUALITY_RULES.filter((r) => enabledRules.includes(r.id)),
    [enabledRules]
  );

  const generatedYaml = useMemo(() => {
    if (activeRules.length === 0) {
      return `dataset: uci_online_retail\nrecords: 541909\nengine: duckdb\nchecks: [] # Toggle checks above`;
    }
    return `dataset: uci_online_retail\nrecords: 541909\nengine: duckdb\nchecks:\n${activeRules.map((r) => r.yaml).join('\n')}`;
  }, [activeRules]);

  const generatedSql = useMemo(() => {
    if (activeRules.length === 0) {
      return `SELECT COUNT(*) AS total_rows\nFROM online_retail;\n-- Enable rules above to filter anomalies`;
    }
    const whereClause = activeRules.map((r) => `  ${r.sql}`).join('\n  AND ');
    return `SELECT COUNT(*) AS valid_rows\nFROM online_retail\nWHERE\n${whereClause};`;
  }, [activeRules]);

  const datasentinel = RESUME.projects[0];
  const transport = RESUME.projects[1];
  const currentModel = MODEL_DETAILS[selectedModel];

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">
            <span className="dot" /> 03 // Featured Engineering Work
          </span>
          <h2 className="section-title">
            Selected <span className="accent">Projects</span>
          </h2>
          <p className="section-desc">
            Interactive architecture previews highlighting YAML-configurable data quality
            monitoring and predictive machine learning workflows.
          </p>
        </motion.div>

        <div className="projects-stack">
          {/* Project 01 — DataSentinel */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55 }}
          >
            <Tilt3DCard disableTilt>
              <div className="card-pad project-layout">
                <div className="project-info">
                  <div className="project-header-meta">
                    <span className="project-index">PROJECT 01 // PIPELINE MONITOR</span>
                    <span className="project-metric-pill">
                      {datasentinel.metricValue} {datasentinel.metricLabel}
                    </span>
                  </div>

                  <div>
                    <h3 className="project-title">{datasentinel.title}</h3>
                    <div className="project-subtitle">{datasentinel.subtitle}</div>
                  </div>

                  <ul className="bullet-list" style={{ marginBottom: '0.5rem' }}>
                    {datasentinel.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="chip-row">
                    {datasentinel.stack.map((tech) => (
                      <span key={tech} className="chip chip-crimson">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {datasentinel.githubUrl && (
                      <a
                        href={datasentinel.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        <Github size={15} /> View Source on GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Interactive DataSentinel YAML / DuckDB Config Demo */}
                <div className="interactive-panel">
                  <div className="panel-topbar">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <span className="window-dots" aria-hidden="true">
                        <span style={{ background: '#ff1e2d' }} />
                        <span style={{ background: '#7f1d1d' }} />
                        <span style={{ background: '#3f3f46' }} />
                      </span>
                      <span className="panel-tag">Interactive Config Demo</span>
                    </div>
                    <div className="model-switcher">
                      <button
                        type="button"
                        className={`model-tab ${previewMode === 'yaml' ? 'active' : ''}`}
                        onClick={() => setPreviewMode('yaml')}
                      >
                        <FileCode2 size={12} style={{ marginRight: '0.28rem', verticalAlign: '-1px' }} />
                        YAML
                      </button>
                      <button
                        type="button"
                        className={`model-tab ${previewMode === 'sql' ? 'active' : ''}`}
                        onClick={() => setPreviewMode('sql')}
                      >
                        <Database size={12} style={{ marginRight: '0.28rem', verticalAlign: '-1px' }} />
                        DuckDB SQL
                      </button>
                    </div>
                  </div>

                  <div className="rule-grid">
                    {QUALITY_RULES.map((rule) => {
                      const on = enabledRules.includes(rule.id);
                      return (
                        <button
                          key={rule.id}
                          type="button"
                          onClick={() => toggleRule(rule.id)}
                          className={`rule-toggle ${on ? 'on' : ''}`}
                          aria-pressed={on}
                        >
                          <span>{rule.label}</span>
                          <span className="toggle-indicator" />
                        </button>
                      );
                    })}
                  </div>

                  <pre className="code-preview">
                    {previewMode === 'yaml' ? generatedYaml : generatedSql}
                  </pre>

                  <div className="demo-footnote">
                    <span>Active checks: {activeRules.length} / {QUALITY_RULES.length}</span>
                    <span>UCI Online Retail · 541,909 records</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Project 02 — Transport Demand Prediction System */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55 }}
          >
            <Tilt3DCard disableTilt>
              <div className="card-pad project-layout">
                <div className="project-info">
                  <div className="project-header-meta">
                    <span className="project-index">PROJECT 02 // PREDICTIVE ML</span>
                    <span className="project-metric-pill">{transport.metricValue}</span>
                  </div>

                  <div>
                    <h3 className="project-title">{transport.title}</h3>
                    <div className="project-subtitle">{transport.subtitle}</div>
                  </div>

                  <ul className="bullet-list" style={{ marginBottom: '0.5rem' }}>
                    {transport.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  <div className="chip-row">
                    {transport.stack.map((tech) => (
                      <span key={tech} className="chip chip-crimson">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a
                      href={RESUME.githubProfile}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <GitBranch size={15} /> Explore GitHub Profile <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                {/* Interactive ML Pipeline Architecture Explorer */}
                <div className="interactive-panel">
                  <div className="panel-topbar">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <Layers size={15} color="#ff4757" />
                      <span className="panel-tag">ML Workflow Explorer</span>
                    </div>
                    <div className="model-switcher">
                      <button
                        type="button"
                        className={`model-tab ${selectedModel === 'rf' ? 'active' : ''}`}
                        onClick={() => setSelectedModel('rf')}
                      >
                        Random Forest
                      </button>
                      <button
                        type="button"
                        className={`model-tab ${selectedModel === 'lr' ? 'active' : ''}`}
                        onClick={() => setSelectedModel('lr')}
                      >
                        Logistic Reg.
                      </button>
                    </div>
                  </div>

                  <div className="ml-flow">
                    <div className="ml-stage">
                      <span className="ml-stage-label">Step 01</span>
                      <span className="ml-stage-name">Preprocess</span>
                    </div>
                    <div className="ml-stage">
                      <span className="ml-stage-label">Step 02</span>
                      <span className="ml-stage-name">EDA</span>
                    </div>
                    <div className="ml-stage highlight">
                      <span className="ml-stage-label">Model</span>
                      <span className="ml-stage-name">{currentModel.name}</span>
                    </div>
                    <div className="ml-stage">
                      <span className="ml-stage-label">Output</span>
                      <span className="ml-stage-name">Insights</span>
                    </div>
                  </div>

                  <div
                    style={{
                      padding: '1rem',
                      borderRadius: '10px',
                      background: 'rgba(18, 10, 12, 0.55)',
                      border: '1px solid rgba(239, 68, 68, 0.2)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        color: '#ff4757',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {currentModel.role}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {currentModel.summary}
                    </p>
                    <div className="chip-row" style={{ marginTop: '0.2rem' }}>
                      {currentModel.focus.map((f) => (
                        <span key={f} className="chip">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="demo-footnote">
                    <span>Environment: Google Colab · Python</span>
                    <span>Conceptual architecture view</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
