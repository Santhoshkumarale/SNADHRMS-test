import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { apiPlugin, storyblokInit } from '@storyblok/react'
import App from './App.tsx'
import BlogPost from './components/BlogPost.tsx'
import CTA from './components/CTA.tsx'
import Hero from './components/Hero.tsx'
import Page from './components/Page.tsx'
import ServiceCard from './components/ServiceCard.tsx'
import ServicesGrid from './components/ServicesGrid.tsx'
import TeamGrid from './components/TeamGrid.tsx'
import TeamMember from './components/TeamMember.tsx'
import TextSection from './components/TextSection.tsx'
import WhyChooseUs from './components/WhyChooseUs.tsx'
import './index.css'

storyblokInit({
  accessToken: import.meta.env.VITE_STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  enableFallbackComponent: true,
  apiOptions: {
    region: import.meta.env.VITE_STORYBLOK_REGION || 'eu',
  },
  components: {
    page: Page,
    hero: Hero,
    service: ServiceCard,
    services_grid: ServicesGrid,
    team_member: TeamMember,
    team_grid: TeamGrid,
    blog_post: BlogPost,
    cta: CTA,
    text_section: TextSection,
    why_choose_us: WhyChooseUs,
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
