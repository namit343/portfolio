'use client'

import Image from 'next/image'
import { Github, Linkedin, Mail, ExternalLink, Award, BookOpen, Code, Server } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navbar } from '../components/navbar'

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#121212]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 gradient-subtle" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="serif-heading text-6xl lg:text-7xl font-medium mb-8 rainbow-gradient">
                Building digital experiences with purpose
              </h1>
              <p className="sans-text text-xl text-gray-300 mb-8 max-w-xl">
                Information Technology Student & Web Developer crafting efficient, user-centric solutions
              </p>
              <div className="flex gap-6">
                <a href="https://linkedin.com/in/namit343" className="p-2 rounded-full hover:bg-gray-800 transition-colors">
                  <Linkedin className="w-6 h-6 text-gray-300" />
                </a>
                <a href="mailto:namitd@namit.dev" className="p-2 rounded-full hover:bg-gray-800 transition-colors">
                  <Mail className="w-6 h-6 text-gray-300" />
                </a>
                <a href="https://github.com/namit343" className="p-2 rounded-full hover:bg-gray-800 transition-colors">
                  <Github className="w-6 h-6 text-gray-300" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="float-animation">
                <div className="rounded-2xl overflow-hidden rainbow-border">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2024-04-06%20(1).jpg-zyceQhpf7yuYqFt45V8OBagZH83cJa.jpeg"
                    alt="Namit Dasappanavar"
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section id="about" className="py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <h2 className="serif-heading text-4xl lg:text-5xl font-medium rainbow-gradient">
              Passionate about creating meaningful digital solutions
            </h2>
            <div className="space-y-6 text-gray-300">
              <p className="sans-text text-lg">
                I'm a passionate Information Technology student at Vellore Institute of Technology, set to graduate in 2025. 
                I combine technical expertise with leadership skills to create efficient and user-friendly solutions.
              </p>
              <p className="sans-text text-lg">
                My focus spans web development, machine learning, and cloud computing, always aiming to deliver solutions 
                that make a real difference.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="py-24 border-t border-gray-800">
          <h2 className="serif-heading text-4xl lg:text-5xl font-medium mb-16 rainbow-gradient">
            Skills & Technologies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Code className="w-8 h-8 text-gray-300" />,
                title: "Web Development",
                skills: ["React.js", "Next.js", "HTML5", "CSS", "JavaScript"]
              },
              {
                icon: <Server className="w-8 h-8 text-gray-300" />,
                title: "Cloud & DevOps",
                skills: ["Google Cloud", "Kubernetes", "BigQuery"]
              },
              {
                icon: <BookOpen className="w-8 h-8 text-gray-300" />,
                title: "Machine Learning",
                skills: ["TensorFlow", "Python", "Deep Learning"]
              },
              {
                icon: <Award className="w-8 h-8 text-gray-300" />,
                title: "Databases",
                skills: ["PostgreSQL", "MongoDB", "OracleSQL"]
              }
            ].map((category, idx) => (
              <Card key={idx} className="card-gradient rainbow-border">
                <CardHeader>
                  {category.icon}
                  <CardTitle className="serif-heading text-xl text-white">{category.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="py-24 border-t border-gray-800">
          <h2 className="serif-heading text-4xl lg:text-5xl font-medium mb-16 rainbow-gradient">
            Research & Projects
          </h2>
          <div className="grid gap-8">
            <Card className="card-gradient rainbow-border">
              <CardHeader>
                <CardTitle className="serif-heading text-2xl text-white">Traffic Signal Optimization using Deep Reinforcement Learning</CardTitle>
                <CardDescription className="sans-text text-gray-400">Research Paper & Implementation</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="sans-text text-gray-300 mb-4">
                  Developed a traffic signal optimization system using Deep Q-Network, achieving:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>35% reduction in waiting time</li>
                  <li>25% improvement in throughput</li>
                  <li>Integration with SUMO simulation environment</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="card-gradient rainbow-border">
              <CardHeader>
                <CardTitle className="serif-heading text-2xl text-white">Computational Offloading Research</CardTitle>
                <CardDescription className="sans-text text-gray-400">Android Platform Applications</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="sans-text text-gray-300">
                  Research focused on computation offloading strategies in mobile environments, 
                  optimizing performance through edge and cloud server utilization.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="certifications" className="py-24 border-t border-gray-800">
          <h2 className="serif-heading text-4xl lg:text-5xl font-medium mb-16 rainbow-gradient">
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Cloud Digital Leader",
              "Machine Learning A-Z",
              "Web Development Bootcamp",
              "Data Catalog Fundamentals",
              "TensorFlow on Google Cloud",
              "Kubernetes in Google Cloud"
            ].map((cert) => (
              <Card key={cert} className="card-gradient rainbow-border">
                <CardHeader>
                  <CardTitle className="serif-heading text-xl text-white">{cert}</CardTitle>
                  <CardDescription className="sans-text text-gray-400">
                    {cert === "Machine Learning A-Z" || cert === "Web Development Bootcamp" ? "Udemy" : "Google"}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p className="sans-text">© 2025 Namit Dasappanavar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

