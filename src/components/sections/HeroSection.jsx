import { createElement } from 'react'
import { motion as Motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { profile, stats } from '../../data/profile'
import { socials } from '../../data/socials'
import Button from '../ui/Button'

export default function HeroSection() {
  return (
    <section id="hero" className="section-shell overflow-hidden pt-10 sm:pt-16 lg:pt-24">
      <div className="absolute inset-x-0 top-0 -z-10 h-[34rem] bg-hero-grid bg-[size:40px_40px] opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <Motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            {profile.availability}
          </Motion.span>
          <Motion.h1
            className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            {profile.headline}
          </Motion.h1>
          <Motion.p
            className="mt-6 max-w-2xl text-lg leading-8 text-muted"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            {profile.subheadline}
          </Motion.p>

          <Motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <Button href={profile.primaryCta.href}>
              {profile.primaryCta.label}
              <FiArrowRight className="ml-2" />
            </Button>
            <Button href={profile.secondaryCta.href} variant="secondary">
              {profile.secondaryCta.label}
              <FiArrowRight className="ml-2" />
            </Button>
          </Motion.div>

          <Motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            {socials.map(({ label, href, icon: SocialIcon }) => (
              <a
                key={label}
                href={href}
                className="chip transition hover:-translate-y-0.5 hover:border-brand/30 hover:text-text"
                target="_blank"
                rel="noreferrer"
              >
                {createElement(SocialIcon, { className: 'mr-2' })}
                {label}
              </a>
            ))}
          </Motion.div>
        </div>

        <Motion.div
          className="panel relative overflow-hidden p-6 sm:p-8"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand/15 via-transparent to-accent/10" />
          <div className="relative flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-muted">Based in</p>
                <p className="mt-2 text-lg font-semibold text-text">{profile.location}</p>
              </div>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                Open to work
              </span>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-white/20 bg-slate-950/90 shadow-halo dark:bg-slate-900">
              <img
                src={profile.profileImage}
                alt="Placeholder portrait for customizable portfolio profile"
                className="h-[22rem] w-full object-cover sm:h-[28rem]"
                loading="eager"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-line/70 bg-surface/65 p-4">
                  <p className="text-2xl font-semibold text-text">{stat.value}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}