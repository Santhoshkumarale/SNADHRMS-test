import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { apiPlugin, storyblokInit } from '@storyblok/react'
import App from './App.tsx'
import BlogPost from './components/BlogPost.tsx'
import CTA from './components/CTA.tsx'
import Feature from './components/Feature.tsx'
import Footer from './components/Footer.tsx'
import FooterLink from './components/FooterLink.tsx'
import Grid from './components/Grid.tsx'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import LinkGroup from './components/LinkGroup.tsx'
import Image from './components/Image.tsx'
import Page from './components/Page.tsx'
import RichText from './components/RichText.tsx'
import ServiceCard from './components/ServiceCard.tsx'
import Teaser from './components/Teaser.tsx'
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
    teaser: Teaser,
    grid: Grid,
    header: Header,
    Header: Header,
    footer: Footer,
    Footer: Footer,
    link_group: LinkGroup,
    LinkGroup: LinkGroup,
    Title: LinkGroup,
    footer_link: FooterLink,
    FooterLink: FooterLink,
    'Footer Link': FooterLink,
    feature: Feature,
    Feature: Feature,
    hero: Hero,
    Hero: Hero,
    richtext: RichText,
    rich_text: RichText,
    RichText: RichText,
    'Rich Text': RichText,
    image: Image,
    Image: Image,
    service: ServiceCard,
    services_grid: ServicesGrid,
    team_member: TeamMember,
    team_grid: TeamGrid,
    blog_post: BlogPost,
    cta: CTA,
    CTA: CTA,
    text_section: TextSection,
    why_choose_us: WhyChooseUs,
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
