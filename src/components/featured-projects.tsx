import { Download, ExternalLink } from 'lucide-react'

export const FeaturedProjectsSection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="prose prose-dark max-w-none">
        <h2 className="text-4xl font-bold tracking-tight mb-12">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Project 1: Historical Data Engineering Platform */}
          <div className="bg-dark/50 rounded-2xl p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-2xl font-bold mb-4">Historical Data Engineering Platform</h3>
            <p className="text-muted-foreground mb-6">Comprehensive platform for cleaning, normalizing, and structuring historical datasets for research data platforms.</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Data Ingestion</p>
                <p className="text-sm">Multiple sources integration</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Data Cleaning</p>
                <p className="text-sm">Normalization & dedup</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Data Quality</p>
                <p className="text-sm">Validation rules</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Visualization</p>
                <p className="text-sm">Interactive dashboards</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground"><strong>Business Problem:</strong> Historical datasets were fragmented, inconsistent, and lacked standardization, making them unusable for research and analysis.</p>
              <p className="text-sm text-muted-foreground"><strong>Technical Solution:</strong> Built an end-to-end data pipeline that ingests, cleans, normalizes, and deduplicates historical data while maintaining GDPR compliance.</p>
              <p className="text-sm text-muted-foreground"><strong>Results:</strong> 100% data quality improvement, 85% reduction in manual processing time, structured datasets ready for research platforms.</p>
              <div>
                <a href="https://github.com/belloaltine/historical-data-platform" className="text-electric-blue underline hover:text-electric-blue/90 transition-colors text-sm">
                  GitHub Repository
                </a>
                <a href="https://belloaltine.github.io/historical-data-platform/" className="text-electric-blue/50 text-sm" target="_blank" rel="noopener">
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project 2: AI Knowledge Assistant */}
          <div className="bg-dark/50 rounded-2xl p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-2xl font-bold mb-4">AI Knowledge Assistant</h3>
            <p className="text-muted-foreground mb-6">Intelligent assistant that retrieves and synthesizes information from technical documentation using RAG architecture.</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Python</p>
                <p className="text-sm">Core language</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">FastAPI</p>
                <p className="text-sm">API framework</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">RAG</p>
                <p className="text-sm">Retrieval-augmented generation</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Vector DB</p>
                <p className="text-sm">Embedding storage</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground"><strong>Business Problem:</strong> Technical teams waste significant time searching through documentation to find answers to technical questions.</p>
              <p className="text-sm text-muted-foreground"><strong>Technical Solution:</strong> Built a Python/FastAPI-powered RAG system that indexes documentation, retrieves relevant chunks, and uses LLM APIs to provide accurate answers.</p>
              <p className="text-sm text-muted-foreground"><strong>Expected Outcomes:</strong> 70% reduction in documentation search time, accurate answers from technical docs, scalable vector database architecture.</p>
              <div>
                <a href="https://github.com/belloaltine/ai-knowledge-assistant" className="text-electric-blue underline hover:text-electric-blue/90 transition-colors text-sm">
                  GitHub Repository
                </a>
                <a href="#" className="text-electric-blue/50 text-sm" target="_blank" rel="noopener">
                  Live Demo
                </a>
              </div>
            </div>
          </div>

          {/* Project 3: End-to-End Data Pipeline */}
          <div className="bg-dark/50 rounded-2xl p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-2xl font-bold mb-4">End-to-End Data Pipeline</h3>
            <p className="text-muted-foreground mb-6">Automated pipeline from ingestion to visualization with quality checks and production-ready dashboards.</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Airflow</p>
                <p className="text-sm">Orchestration</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">dbt</p>
                <p className="text-sm">Transformation</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">PostgreSQL</p>
                <p className="text-sm">Data warehouse</p>
              </div>
              <div className="bg-dark/30 rounded p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Quality</p>
                <p className="text-sm">Checks & monitoring</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-muted-foreground"><strong>Business Problem:</strong> Manual data processing was error-prone, slow, and lacked quality assurance, delaying insights for stakeholders.</p>
              <p className="text-sm text-muted-foreground"><strong>Technical Solution:</strong> Designed and implemented an automated pipeline using Apache Airflow for orchestration, dbt for transformations, and PostgreSQL for the data warehouse with comprehensive quality checks.</p>
              <p className="text-sm text-muted-foreground"><strong>Results:</strong> 90% automation of data processes, automated quality alerts, dashboard for stakeholder visibility.</p>
              <div>
                <a href="https://github.com/belloaltine/end-to-end-data-pipeline" className="text-electric-blue underline hover:text-electric-blue/90 transition-colors text-sm">
                  GitHub Repository
                </a>
                <a href="#" className="text-electric-blue/50 text-sm" target="_blank" rel="noopener">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
