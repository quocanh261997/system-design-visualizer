import { useLayoutEffect } from 'react'
import { LandingNav } from './landing-nav'
import { LandingHeroSection } from './landing-hero-section'
import { LandingValuePropsSection } from './landing-value-props-section'
import { LandingFeatureSection } from './landing-feature-section'
import { LandingWorkflowSection } from './landing-workflow-section'
import { LandingPricingSection } from './landing-pricing-section'
import { LandingCtaSection } from './landing-cta-section'
import { LandingFooter } from './landing-footer'

interface LandingPageProps {
  onStartApp: () => void
}

export function LandingPage({ onStartApp }: LandingPageProps) {
  useLayoutEffect(() => {
    const scrollToHash = () => {
      if (!window.location.hash) return
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }

    requestAnimationFrame(scrollToHash)
    const hashScrollTimeout = window.setTimeout(scrollToHash, 120)
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      window.clearTimeout(hashScrollTimeout)
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [])

  return (
    <div className="sdv-landing min-h-[100dvh] overflow-x-hidden bg-[#020202] text-[#f3f0e8]">
      <LandingNav onStartApp={onStartApp} />
      <LandingHeroSection onStartApp={onStartApp} />
      <LandingValuePropsSection />
      <LandingFeatureSection onStartApp={onStartApp} />
      <LandingWorkflowSection onStartApp={onStartApp} />
      <LandingPricingSection onStartApp={onStartApp} />
      <LandingCtaSection onStartApp={onStartApp} />
      <LandingFooter />
    </div>
  )
}
