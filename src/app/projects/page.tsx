import { ScrambleText } from "@/components/scramble-text"
import { ProjectCard } from "@/components/project-card"
import { Metadata } from "next"

const projects = [
  {
    title: "MediPro: Clinic Management System",
    role: "Freelance · Commercial product",
    period: "Feb 2025 - Present",
    description:
      "A commercial clinic management suite for doctors: an Electron desktop app with its own Express backend and an Android companion app, sold to and used daily by several private clinics to replace paper-based management.",
    infos: [
      "Took the product from requirements to delivery for paying clients, working directly with doctors and clinic staff",
      "Full consultation workflow: vitals, exam, diagnosis, prescription, lab requests, and payment, saved in progress and resumable",
      "Bilingual French/Arabic printable prescriptions with templates, a medication catalog, drug interaction warnings, and psychotropic numbering",
      "Lab requests from a catalog of ~450 tests, lab results, medical certificates, referrals, appointments, and expenses",
      "Role-based access for doctors, receptionists, and admins, with JWT authentication",
      "Multi-workstation editions: a reception desk and the doctor's office share one clinic database over the local network",
      "Android companion app (Expo, React Native) that pairs with the desk by QR code and reads ID card and passport MRZ live with ML Kit to register patients",
      "Offline-first on a local LibSQL database, with automatic backups and retention, safe restores, and licensing",
    ],
    technologies: [
      "Electron",
      "TypeScript",
      "React",
      "Express",
      "Drizzle ORM",
      "LibSQL",
      "React Native",
      "Expo",
      "Tailwind CSS",
    ],
  },
  {
    title: "ERPNext Companion",
    role: "Android app",
    period: "Nov 2026 - Present",
    description:
      "An Android app for clinic staff who work in ERPNext all day. It answers the questions they ask most, like \"do we have it?\" and \"what's on this patient's order?\", without going back to a desktop.",
    infos: [
      "Stock search and barcode scanning, with quantities across every warehouse and clear low and out-of-stock marks",
      "Sales orders: browse by status, submit or cancel, and build new ones with live prices and stock, saved on the phone until sent",
      "Patient pages with lifetime sales, unpaid invoices, and recent orders, plus one-tap call, WhatsApp, or email",
      "ID card scanner that reads the MRZ on the phone with ML Kit and opens the matching ERPNext form on the reception PC",
      "Sales dashboard for 7, 30, or 90 days compared with the period before",
      "Tested with Vitest unit tests and Playwright end-to-end tests against a made-up ERPNext",
    ],
    technologies: [
      "Angular",
      "Ionic",
      "Capacitor",
      "TypeScript",
      "ERPNext",
      "ML Kit",
      "Vitest",
      "Playwright",
    ],
    href: "https://github.com/AkramRamoul/erpnext-companion",
  },
  {
    title: "Multi-Tenant Store",
    role: "Nov 2025",
    description:
      "A multi-tenant e-commerce platform that lets anyone create and run their own independent online store, with built-in payments and payouts.",
    infos: [
      "Multi-tenant architecture with data isolation between independent merchant stores",
      "Dynamic subdomain routing, giving each merchant a personalized storefront",
      "Stripe Connect integration for secure multi-party payments and automated payouts",
      "Merchant dashboard for product management, order tracking, and store configuration",
    ],
    technologies: [
      "Next.js",
      "React",
      "Stripe Connect",
      "Payload CMS",
      "TypeScript",
      "Tailwind CSS",
    ],
    href: "https://ecommerce-ecru-nu-50.vercel.app/",
  },
  {
    title: "Online Docs Editor",
    role: "Jan 2025",
    description:
      "A Google Docs-style collaborative rich text editor with real-time multi-user editing, comments, and team workspaces.",
    infos: [
      "Real-time collaboration with live cursors and selection highlights",
      "Comments, mentions, and a notification system for document updates",
      "Organization workspaces with secure invitation-based access",
      "Rich formatting tools, margin controls, and formatting preservation",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "Clerk",
      "Convex",
      "Shadcn UI",
      "Tailwind CSS",
    ],
    href: "https://docs-psi-azure-94.vercel.app/",
  },
  {
    title: "Messaging App",
    role: "Sep 2024",
    description:
      "A real-time chat application for one-on-one and group conversations with authentication and media sharing.",
    infos: [
      "Real-time messaging with Pusher for group and one-on-one chats",
      "Google sign-in via NextAuth with profile management",
      "Online/offline presence and read receipts",
      "Image and file sharing through Cloudinary CDN",
      "Validated forms with React Hook Form and real-time error feedback",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Prisma",
      "NextAuth",
      "MongoDB",
      "Pusher",
      "Cloudinary",
    ],
    href: "https://realtime-chat-app-1-alpha.vercel.app",
  },
  {
    title: "Digital Marketplace",
    role: "Nov 2024",
    description:
      "An e-commerce marketplace for buying and selling digital products, with secure file uploads and authentication.",
    infos: [
      "Smooth, responsive marketplace UI built with Next.js and TypeScript",
      "Secure file upload and delivery for digital products",
      "Optimized database queries with Prisma and secure authentication with Kinde",
      "Client-side cart state management with Zustand",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "Kinde",
      "PostgreSQL",
      "Zustand",
    ],
    href: "https://marketplace-orpin-two.vercel.app/",
  },
  {
    title: "Form Builder",
    role: "Aug 2024",
    description:
      "A dynamic form builder with a drag-and-drop interface, real-time preview, and customizable fields.",
    infos: [
      "Drag-and-drop interface for building forms without code",
      "Real-time preview of every change",
      "Customizable field options including validation rules",
    ],
    technologies: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    href: "https://formbuilder-xcuz.vercel.app/",
  },
  {
    title: "Image & Design Tools",
    role: "Dec 2024",
    description:
      "A collection of lightweight, browser-based tools for designers and developers, including an SVG → PNG converter and a corner radius generator.",
    infos: [
      "Fast, client-side tools with no uploads or sign-up required",
      "SVG to PNG converter, corner radius generator, and more",
    ],
    technologies: ["TypeScript", "Next.js", "Tailwind CSS"],
    href: "https://image-tools-sandy.vercel.app/",
  },
]

export default function ProjectsPage() {
  return (
    <main className="animate-fade-in-up">
      <h1 className="text-4xl font-bold mb-8 text-white">
        <span className="text-accent mr-2">*</span>
        <ScrambleText text="projects" />
      </h1>

      <p className="text-gray-400 mb-12 leading-relaxed">
        from commercial software used by real clinics to full-stack web apps,
        here are some of the things i&apos;ve built. i love building tools
        and exploring new technologies along the way.
      </p>

      <div className="space-y-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </main>
  )
}

export const metadata: Metadata = {
  title: "Projects",
  description: "Some of the projects I've worked on.",
}
