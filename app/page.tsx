'use client'

import Image from 'next/image'
import { Mail, Github, Linkedin, Phone, MapPin, Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '../components/navbar'

const skillGroups = [
  {
    title: 'Languages',
    items: ['Python', 'SQL', 'JavaScript', 'HTML5/CSS'],
  },
  {
    title: 'Business & Analytics',
    items: ['Requirement Gathering', 'BRD Documentation', 'UAT Validation', 'Dashboarding'],
  },
  {
    title: 'Platforms & Tools',
    items: ['Salesforce (Sales Cloud)', 'Excel', 'Google Sheets', 'Power BI', 'MySQL'],
  },
  {
    title: 'Automation & Cloud',
    items: ['n8n', 'Slack Integrations', 'Google Cloud Platform', 'Linux'],
  },
]

const certifications = [
  'Machine Learning A-Z: AI, Python & R (Udemy)',
  'The Complete 2024 Web Development Bootcamp (Udemy)',
  'IEEE-ITS Board (Vice-Chairperson) Certificate',
  'Cloud Digital Leader (Google)',
  'Data Catalog Fundamentals (Google)',
  'Insights from Data with BigQuery (Google)',
  'Perform Foundational Data, ML, and AI Tasks in Google Cloud (Google)',
  'Store, Process, and Manage Data on Google Cloud (Google)',
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-4 pb-16 pt-24 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/60">Portfolio</p>
          <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">Namit Dasappanavar</h1>
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Analytical and detail-oriented Business Analyst focused on SaaS implementations, structured requirement
            gathering, and workflow automation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/80">
            <a href="mailto:namit.dev@outlook.com" className="inline-flex items-center gap-2 hover:text-white">
              <Mail className="h-4 w-4" /> namit.dev@outlook.com
            </a>
            <a href="tel:+918123400602" className="inline-flex items-center gap-2 hover:text-white">
              <Phone className="h-4 w-4" /> +91 81234 00602
            </a>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a href="https://linkedin.com/in/namit343" className="rounded-full border border-white/20 p-2 hover:border-white/60">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://github.com/namit343" className="rounded-full border border-white/20 p-2 hover:border-white/60">
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/5 p-2">
            <Image
              src="/placeholder-user.jpg"
              alt="Namit Dasappanavar"
              width={600}
              height={600}
              className="h-full w-full rounded-xl object-cover grayscale"
              priority
            />
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-24 px-4 pb-20 sm:px-6">
        <section id="about" className="grid gap-6 border-t border-white/15 pt-16 lg:grid-cols-3">
          <h2 className="text-3xl font-semibold">About</h2>
          <div className="space-y-4 text-white/80 lg:col-span-2">
            <p>
              Currently a Business Analyst Intern at WarpDrive Tech Works, supporting Salesforce workflows,
              cross-functional requirement analysis, documentation, and process automation through n8n and Slack.
            </p>
            <p className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Bengaluru, Karnataka
            </p>
          </div>
        </section>

        <section id="experience" className="space-y-8 border-t border-white/15 pt-16">
          <h2 className="text-3xl font-semibold">Experience</h2>
          <Card className="border-white/15 bg-white/5 text-white">
            <CardHeader>
              <CardTitle className="inline-flex items-center gap-2 text-xl">
                <Briefcase className="h-5 w-5" /> Business Analyst Intern · WarpDrive Tech Works
              </CardTitle>
              <CardDescription className="text-white/70">Sep 2025 – Present · Bengaluru</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-white/85">
                <li>Gather and document business requirements with stakeholders, sales teams, and engineering teams.</li>
                <li>Analyze Salesforce sales workflows, incentive-linked metrics, and reporting requirements.</li>
                <li>Prepare BRDs, functional flows, assumptions, validations, and edge-case scenarios.</li>
                <li>Support UAT cycles through scenario-based validation and re-validation coordination.</li>
                <li>Build automation workflows using n8n and operational alerting integrations via Slack.</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/15 bg-white/5 text-white">
            <CardHeader>
              <CardTitle className="text-xl">Vice-Chairperson · IEEE-ITS Chapter, VIT Vellore</CardTitle>
              <CardDescription className="text-white/70">Jan 2023 – Jan 2024 · Vellore</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-white/85">
                <li>Organized technical workshops, hackathons, and knowledge-sharing sessions.</li>
                <li>Contributed to chapter strategy and annual roadmap planning.</li>
                <li>Developed tutorials and guides to support peer learning outcomes.</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section id="skills" className="space-y-8 border-t border-white/15 pt-16">
          <h2 className="text-3xl font-semibold">Skills</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <Card key={group.title} className="border-white/15 bg-white/5 text-white">
                <CardHeader>
                  <CardTitle className="text-xl">{group.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="bg-white text-black hover:bg-white/90">
                      {item}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-8 border-t border-white/15 pt-16">
          <h2 className="text-3xl font-semibold">Projects & Research</h2>
          <Card className="border-white/15 bg-white/5 text-white">
            <CardHeader>
              <CardTitle className="text-xl">Optimizing Traffic Signal Control Using Reinforcement Learning</CardTitle>
              <CardDescription className="text-white/70">Python · SUMO · TraCI · NumPy · Matplotlib</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc space-y-2 pl-5 text-white/85">
                <li>Implemented a Deep Q-Network model for adaptive traffic signal control.</li>
                <li>Simulated real-world traffic conditions with SUMO to validate performance.</li>
                <li>Achieved a 44.4% reduction in waiting time and 43.8% increase in throughput.</li>
                <li>Designed a real-time state-action-reward framework for dynamic signal decisions.</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-8 border-t border-white/15 pt-16 lg:grid-cols-2">
          <div id="education" className="space-y-4">
            <h2 className="inline-flex items-center gap-2 text-3xl font-semibold">
              <GraduationCap className="h-6 w-6" /> Education
            </h2>
            <Card className="border-white/15 bg-white/5 text-white">
              <CardHeader>
                <CardTitle className="text-xl">VIT Vellore, Vellore Campus</CardTitle>
                <CardDescription className="text-white/70">B.Tech in Information Technology · Sep 2021 – Aug 2025</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div id="certifications" className="space-y-4">
            <h2 className="text-3xl font-semibold">Certifications</h2>
            <div className="grid gap-3">
              {certifications.map((cert) => (
                <Card key={cert} className="border-white/15 bg-white/5 text-white">
                  <CardContent className="py-4 text-sm text-white/85">{cert}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="plan" className="space-y-6 border-t border-white/15 pt-16">
          <h2 className="inline-flex items-center gap-2 text-3xl font-semibold">
            <Sparkles className="h-6 w-6" /> Website Improvement Plan
          </h2>
          <Card className="border-white/15 bg-white/5 text-white">
            <CardContent className="py-6">
              <ol className="list-decimal space-y-3 pl-5 text-white/85">
                <li>Introduce a reusable shadcn/ui section system to keep spacing, typography, and cards consistent.</li>
                <li>Add project case-study pages with measurable outcomes and links to artifacts.</li>
                <li>Set up a CMS or markdown content layer so resume updates can be published quickly.</li>
                <li>Improve conversion by adding a focused CTA section and downloadable PDF resume.</li>
                <li>Optimize SEO and performance (metadata, OpenGraph image, image compression, lighthouse audits).</li>
              </ol>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
