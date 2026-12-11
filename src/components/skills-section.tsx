import React from "react"

export function SkillsSection() {
  return (
    <section className="mb-16 animate-fade-in-up">
      <h2 className="text-2xl font-bold mb-6 flex items-center text-white">
        <span className="text-accent mr-2">*</span> {`skills & technologies`}
      </h2>
      <div className="space-y-8">
        <div>
          <h3 className="text-lg font-bold mb-2">Programming Languages</h3>
          <p className="text-gray-300 mb-6">
            TypeScript, JavaScript, Java, Python, HTML, CSS, SCSS, PHP
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Frameworks & Libraries</h3>
          <p className="text-gray-300 mb-6">
            React, Next.js, React Native, Expo, Angular, Ionic, Node.js,
            Express, Jersey (JAX-RS), Electron, Tailwind CSS
          </p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Databases</h3>
          <p className="text-gray-300 mb-6">SQL, MySQL, PostgreSQL, MongoDB</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-2">Tools & Platforms</h3>
          <p className="text-gray-300 mb-6">
            Git, Linux, Jenkins (CI/CD), Docker, Prisma, Drizzle, Compiere ERP,
            ERPNext, Stripe, Payload CMS, Vercel
          </p>
        </div>
      </div>
    </section>
  )
}
