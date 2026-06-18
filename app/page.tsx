"use client"

import { useRef, useState, useEffect } from "react"
import dynamic from "next/dynamic"
import { CTASection } from "@/components/cta-section"
import { PremiumFooter } from "@/components/premium-footer"

const Navbar = dynamic(() => import("@/components/navbar"), { ssr: false })
const HeroSection = dynamic(() => import("@/components/hero-section"), { ssr: false })
const AboutSection = dynamic(() => import("@/components/about-section"), { ssr: false })
const CricketJourneySection = dynamic(() => import("@/components/cricket-journey-section"), { ssr: false })
const PerformanceStatsSection = dynamic(() => import("@/components/performance-stats-section").then(mod => ({ default: mod.PerformanceStatsSection })), { ssr: false })
const AchievementsSection = dynamic(() => import("@/components/achievements-section").then(mod => ({ default: mod.AchievementsSection })), { ssr: false })
const CertificatesSection = dynamic(() => import("@/components/certificates-section").then(mod => ({ default: mod.CertificatesSection })), { ssr: false })
const GallerySection = dynamic(() => import("@/components/gallery-section").then(mod => ({ default: mod.GallerySection })), { ssr: false })

// Lazy-load sections with a placeholder that matches the approximate section height
// This prevents layout shift and triggers rendering early enough to not feel laggy
function LazySection({ children, minHeight = "100vh" }: { children: React.ReactNode; minHeight?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const ob = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShow(true); ob.disconnect() } },
      { rootMargin: '400px' } // Load 400px before element enters viewport
    )
    if (ref.current) ob.observe(ref.current)
    return () => ob.disconnect()
  }, [])
  return (
    <div ref={ref} style={{ minHeight: show ? undefined : minHeight }}>
      {show ? children : null}
    </div>
  )
}

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      
      <LazySection minHeight="100vh">
        <CricketJourneySection />
      </LazySection>
      
      <LazySection minHeight="80vh">
        <PerformanceStatsSection />
      </LazySection>
      
      <LazySection minHeight="80vh">
        <AchievementsSection />
      </LazySection>
      
      <CertificatesSection />
      
      <LazySection minHeight="100vh">
        <GallerySection />
      </LazySection>
      
      <CTASection />
      <PremiumFooter />
    </main>
  )
}

