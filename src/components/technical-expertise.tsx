export const TechnicalExpertiseSection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="prose prose-dark max-w-none">
        <h2 className="text-4xl font-bold tracking-tight mb-12">Technical Expertise</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">

          <div className="bg-dark/50 rounded-lg p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-xl font-medium mb-3">Data Engineering</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Python</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>SQL</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Apache Airflow</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>dbt</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>PySpark</span>
              </li>
            </ul>
          </div>

          <div className="bg-dark/50 rounded-lg p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-xl font-medium mb-3">Software Engineering</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Java</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>JavaScript</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>React</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Angular</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>REST APIs</span>
              </li>
            </ul>
          </div>

          <div className="bg-dark/50 rounded-lg p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-xl font-medium mb-3">AI Engineering</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>LLM Integration</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>RAG Architectures</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Embeddings</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Vector Databases</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>AI Agents</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-dark/50 rounded-lg p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-xl font-medium mb-3">Infrastructure</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Docker</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Linux</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Git</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>CI/CD</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Cloud</span>
              </li>
            </ul>
          </div>

          <div className="bg-dark/50 rounded-lg p-6 border border-white/5 hover:border-electric-blue/20 transition-colors">
            <h3 className="text-xl font-medium mb-3">Data Visualization</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Professional charts</span>
              </li>
              <li className="flex items-start">
                <span className="text-electric-blue flex-shrink-0">●</span>
                <span>Interactive dashboards</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
