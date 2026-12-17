export const ContactSection = () => {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="prose prose-dark max-w-none">
        <h2 className="text-4xl font-bold tracking-tight mb-12">Contact</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-xl">

          <div>
            <p className="text-muted-foreground mb-4">
              <strong>Email:</strong> belloaltine5279@gmail.com
            </p>
            <p className="text-muted-foreground mb-4">
              <strong>LinkedIn:</strong> linkedin.com/in/belloaltine
            </p>
            <p className="text-muted-foreground mb-4">
              <strong>GitHub:</strong> github.com/belloaltine
            </p>
          </div>

          <div>
            <h3 className="text-xl font-medium mb-6">Let's collaborate</h3>

            <p className="text-lg text-muted-foreground mb-8">
              Have a complex problem? Let's engineer a solution.
            </p>

            <div>
              <button className="px-6 py-3 bg-electric-blue text-dark font-medium rounded-lg hover:bg-electric-blue/90 transition-colors">
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
