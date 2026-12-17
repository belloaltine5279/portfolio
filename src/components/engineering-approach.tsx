export const EngineeringApproachSection = () => {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="prose prose-dark max-w-none">
        <h2 className="text-4xl font-bold tracking-tight mb-12">Engineering Approach</h2>

        <div className="grid flow-none grid-cols-2 gap-8">

          {/* Step 01: Discover */}
          <div>
            <h3 className="text-3xl font-bold text-electric-blue mb-4">01</h3>
            <h4 className="text-xl font-medium mb-4">Discover</h4>
            <p className="text-muted-foreground leading-relaxed">
              Understand the business problem. I immerse myself in the requirements, identify
              constraints, and map out the landscape before writing a single line of code.
            </p>
          </div>

          {/* Step 02: Architect */}
          <div>
            <h3 className="text-3xl font-bold text-electric-blue mb-3">02</h3>
            <h4 className="text-xl font-medium mb-4">Architect</h4>
            <p className="text-muted-foreground leading-relaxed">
              Design the technical solution. I create scalable architectures that balance
              robustness, maintainability, and performance, selecting the right technologies
              for the job at hand.
            </p>
          </div>

          {/* Step 03: Build */}
          <div>
            <h3 className="text-3xl font-bold text-electric-blue mb-3">03</h3>
            <h4 className="text-xl font-medium mb-4">Build</h4>
            <p className="text-muted-foreground leading-relaxed">
              Develop the application and integrations. From data pipelines to APIs to
              user interfaces, I implement with clean code, proper testing, and attention
              to detail.
            </p>
          </div>

          {/* Step 04: Deploy */}
          <div>
            <h3 className="text-3xl font-bold text-electric-blue mb-3">04</h3>
            <h4 className="text-xl font-medium mb-4">Deploy</h4>
            <p className="text-muted-foreground leading-relaxed">
              Deliver production-ready systems. I ensure everything is containerized, monitored,
              and scalable, with CI/CD pipelines and proper observability.
            </p>
          </div>

          {/* Step 05: Iterate */}
          <div>
            <h3 className="text-3xl font-bold text-electric-blue mb-3">05</h3>
            <h4 className="text-xl font-medium mb-4">Iterate</h4>
            <p className="text-muted-foreground leading-relaxed">
              Monitor, optimize and improve. I set up feedback loops, track performance metrics,
              and continuously refine the system based on real-world usage and evolving requirements.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
