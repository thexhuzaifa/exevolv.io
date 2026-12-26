import ProfileImage from '@/components/ui/ProfileImage'
import ContactForm from '@/components/ui/ContactForm'
import { 
  Mail, 
  Smartphone, 
  DollarSign, 
  ShieldAlert, 
  Bug, 

  Code2,
  Award,
  Briefcase,
  CheckCircle2
} from 'lucide-react'

export const metadata = {
  alternates: { canonical: '/services' },
  title: 'Services & Portfolio - Md Huzaifa',
  description: 'Professional Android Developer, Play Console Policy Fixer, and Web App Monetization Expert. Hire me for commercial apps, ad mediation, and bug fixing.',
}

export default function ServicesPage() {
  const services = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Ad Monetization & Web Apps',
      description: 'Expert in maximizing your app revenue with high eCPM setups.',
      points: [
        'AdMob, Google AdX & MCM setups',
        'Google AdSense integration',
        'Unity Ads & AppLovin',
        'Advanced Ad Mediation setups'
      ]
    },
    {
      icon: <ShieldAlert className="w-6 h-6" />,
      title: 'Google Play Console Policy Fixation',
      description: 'Getting your suspended or rejected apps back on the Play Store.',
      points: [
        'App rejection & suspension appeals',
        'Data Safety & Privacy policy forms',
        'Permission declaration fixes',
        'Compliance with latest Google policies'
      ]
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Commercial App Development',
      description: 'End-to-end mobile application development tailored for businesses.',
      points: [
        'High-performance Android Apps',
        'E-commerce & SaaS mobile solutions',
        'Scalable and clean architecture',
        'UI/UX implementation'
      ]
    },
    {
      icon: <Bug className="w-6 h-6" />,
      title: 'App Bug Fixes (Flutter & Kotlin)',
      description: 'Deep diving into the code to resolve both common and extremely rare issues.',
      points: [
        'Common: Gradle build errors, UI overflows, State management issues',
        'Rare: Memory leaks in Platform Channels, NDK/JNI native crashes',
        'ProGuard/R8 obfuscation crashes',
        'Dependency resolution conflicts'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-50/50 to-transparent dark:from-primary-900/10 dark:to-transparent" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-primary/10 dark:bg-primary/20 blur-3xl rounded-full pointer-events-none" />
        
        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary font-medium text-sm mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Available for Projects
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-dark-900 dark:text-white mb-6 leading-tight">
                Hi, I&apos;m <span className="text-primary">Md Huzaifa</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-dark-600 dark:text-dark-300 font-medium mb-6">
                Professional Android Developer | Play Console Policy Fixer | Web App Monetization Expert
              </p>
              
              <p className="text-lg text-dark-500 dark:text-dark-400 mb-8 max-w-2xl leading-relaxed">
                With over <strong>5+ years of experience</strong>, I help businesses build robust commercial apps, maximize their revenue through smart ad mediation, and keep their apps compliant with Google Play Console policies.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href="#contact" className="btn-primary py-3 px-8 text-lg flex items-center gap-2">
                  Hire Me <Briefcase className="w-5 h-5" />
                </a>
                <a href="mailto:thexhuzaifa@gmail.com" className="btn-outline bg-white dark:bg-dark-900 py-3 px-8 text-lg flex items-center gap-2 hover:text-primary">
                  <Mail className="w-5 h-5" /> thexhuzaifa@gmail.com
                </a>
              </div>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200 dark:border-dark-800">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-1">5+</div>
                  <div className="text-dark-500 text-sm">Years Experience</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-1">Kotlin · Flutter</div>
                  <div className="text-dark-500 text-sm">Native &amp; cross-platform apps</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-dark-900 dark:text-white mb-1">AdMob · AdX</div>
                  <div className="text-dark-500 text-sm">Ad monetization setups</div>
                </div>
              </div>
            </div>

            {/* Profile Image */}
            <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-72 h-72 md:w-96 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary to-primary-400 rounded-[2rem] rotate-3 scale-105 opacity-20 dark:opacity-40 animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-white dark:bg-dark-800 rounded-[2rem] shadow-2xl overflow-hidden border-4 border-white dark:border-dark-800">
                  <ProfileImage
                    src="/Assets/MdHuzaifa.png"
                    alt="Md Huzaifa"
                    fallbackName="Md Huzaifa"
                  />
                </div>
                
                {/* Floating Badges */}
                <a
                  href="https://www.fiverr.com/s/Keroy22"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -bottom-6 -left-6 bg-white dark:bg-dark-900 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-dark-800 flex items-center gap-3 hover:border-primary transition-colors"
                >
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-dark-900 dark:text-white">Hire on Fiverr</div>
                    <div className="text-xs text-dark-500">@thexhuzaifa</div>
                  </div>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white dark:bg-dark-900">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 dark:text-white mb-4">
              My Core Expertise
            </h2>
            <p className="text-lg text-dark-600 dark:text-dark-400">
              Delivering industry-standard solutions to enhance your app&apos;s performance, revenue, and compliance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="card p-8 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-14 h-14 bg-primary-50 dark:bg-primary-900/20 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-dark-900 dark:text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-400 mb-6 line-clamp-2">
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-dark-700 dark:text-dark-300 text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-gray-50 dark:bg-dark-950">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto bg-white dark:bg-dark-900 rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 dark:border-dark-800">
            <div className="grid md:grid-cols-5 h-full">
              {/* Contact Info */}
              <div className="md:col-span-2 bg-gradient-to-br from-primary-700 to-primary-900 p-8 md:p-10 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-bold mb-4">Let&apos;s Talk</h3>
                  <p className="text-white/85 mb-10 leading-relaxed">
                    Have a project in mind, facing a tough app bug, or dealing with a policy violation? Reach out today!
                  </p>
                  
                  <div className="space-y-6">
                    <a href="mailto:thexhuzaifa@gmail.com" className="flex items-center gap-4 hover:text-primary-100 transition-colors">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-white/80">Email me at</div>
                        <div className="font-semibold text-lg break-all">thexhuzaifa@gmail.com</div>
                      </div>
                    </a>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                        <Code2 className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-sm text-white/80">Tech stack</div>
                        <div className="font-semibold text-lg">Android, Flutter, Web</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <a href="https://www.fiverr.com/s/Keroy22" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold bg-white/15 hover:bg-white/25 transition-colors rounded-xl px-4 py-2">
                    Prefer Fiverr? Order there
                  </a>
                </div>
              </div>
              
              {/* Contact Form */}
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
