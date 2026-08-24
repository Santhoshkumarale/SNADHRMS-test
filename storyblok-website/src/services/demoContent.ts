import type { ISbStoryData } from '@storyblok/react'
import type {
  BlogPostBlok,
  FeatureBlok,
  HeroBlok,
  PageBlok,
  ServiceBlok,
  TeamMemberBlok,
  TextSectionBlok,
} from '../types/storyblok'

function articleBody(paragraphs: string[], heading?: string) {
  const nodes: Array<Record<string, unknown>> = paragraphs.map((text) => ({
    type: 'paragraph',
    content: [{ type: 'text', text }],
  }))

  if (heading) {
    nodes.splice(1, 0, {
      type: 'heading',
      attrs: { level: 2 },
      content: [{ type: 'text', text: heading }],
    })
  }

  return { type: 'doc', content: nodes }
}

function image(filename: string, alt: string) {
  return { filename, alt, name: alt }
}

function hero(fields: Omit<HeroBlok, '_uid' | 'component'>): HeroBlok {
  return { _uid: `hero-${fields.title}`, component: 'hero', ...fields }
}

function textSection(title: string, description: string): TextSectionBlok {
  return { _uid: `text-${title}`, component: 'text_section', title, description }
}

function service(
  title: string,
  description: string,
  imageUrl: string,
  buttonText = '',
): ServiceBlok {
  return {
    _uid: `service-${title}`,
    component: 'service',
    title,
    description,
    image: image(imageUrl, title),
    buttonText,
    buttonLink: buttonText ? '/contact' : '',
  }
}

function feature(title: string, description: string): FeatureBlok {
  return { _uid: `feature-${title}`, component: 'feature', title, description }
}

function member(
  name: string,
  designation: string,
  description: string,
  imageUrl: string,
): TeamMemberBlok {
  return {
    _uid: `member-${name}`,
    component: 'team_member',
    name,
    designation,
    description,
    image: image(imageUrl, name),
  }
}

const services: ServiceBlok[] = [
  service(
    'Product Strategy',
    'We help you decide what to build, who it is for, and how to ship the first useful version.',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    'Talk to us',
  ),
  service(
    'Brand & Web Design',
    'Clear visual systems, page layouts, and interaction design for marketing websites.',
    'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=80',
  ),
  service(
    'Software Engineering',
    'React front ends connected to a CMS, with simple routing, forms, and production builds.',
    'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    'See services',
  ),
  service(
    'Content & CMS',
    'Storyblok components, editorial workflows, and a structure your team can actually maintain.',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  ),
]

function pageStory(id: number, slug: string, name: string, body: PageBlok['body']): ISbStoryData {
  return {
    id,
    uuid: `demo-${slug}`,
    name,
    slug,
    full_slug: slug,
    created_at: '2026-03-12T09:00:00.000Z',
    published_at: '2026-03-12T09:00:00.000Z',
    first_published_at: '2026-03-12T09:00:00.000Z',
    content: {
      _uid: `page-${slug}`,
      component: 'page',
      body,
    },
  } as unknown as ISbStoryData
}

const home = pageStory(1, 'home', 'Home', [
  hero({
    title: 'Simple websites, shaped by your content.',
    subtitle: 'Northline',
    description:
      'We design and build CMS-driven company websites. Editors update pages in Storyblok. React renders the components.',
    image: image(
      'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
      'Team collaborating around a table',
    ),
    buttonText: 'View our services',
    buttonLink: '/services',
  }),
  textSection(
    'A short introduction',
    'Northline is a small studio for companies that want a clear website, not a complicated platform. We keep the architecture easy to follow: Storyblok stores the content, React components render it, and each route maps to a story.',
  ),
  {
    _uid: 'home-services',
    component: 'services_grid',
    title: 'What we do',
    services,
  },
  {
    _uid: 'home-why',
    component: 'why_choose_us',
    title: 'Why choose us',
    items: [
      feature('Keep the stack small', 'React, TypeScript, Vite, Storyblok, and CSS. Nothing extra to learn on day one.'),
      feature('Content stays editable', 'Heroes, services, team members, and articles live in Storyblok, not in code.'),
      feature('Visual editing', 'Components use storyblokEditable so editors can click a block and change it in place.'),
      feature('Clear page mapping', 'Home, About, Services, and Blog each load a story. Blog posts load by slug.'),
    ],
  },
  {
    _uid: 'home-cta',
    component: 'cta',
    title: 'Have a website in mind?',
    description: 'Tell us what you need. We will reply with a simple plan, not a 40-page proposal.',
    buttonText: 'Contact us',
    buttonLink: '/contact',
  },
])

const about = pageStory(2, 'about', 'About', [
  hero({
    title: 'A small team that prefers clear work.',
    subtitle: 'About Northline',
    description:
      'We started Northline to make CMS websites that editors can update without waiting on a developer for every headline change.',
    image: image(
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80',
      'Team working together',
    ),
    buttonText: 'Meet the team',
    buttonLink: '#team',
  }),
  textSection(
    'Company description',
    'Northline helps growing companies launch a professional site with a content model they can understand. We work in short cycles: structure the Storyblok components, build the React pages, then hand over a README and a working preview.',
  ),
  {
    _uid: 'about-mission-vision',
    component: 'why_choose_us',
    title: 'Mission & vision',
    items: [
      feature(
        'Mission',
        'Make CMS-driven websites that stay simple after launch — so marketing teams can publish without fear of breaking the page.',
      ),
      feature(
        'Vision',
        'A world where a company website is a set of honest components, not a tangle of templates, plugins, and one-off pages.',
      ),
    ],
  },
  {
    _uid: 'about-team',
    component: 'team_grid',
    title: 'The team',
    members: [
      member(
        'Ava Chen',
        'Founder',
        'Sets the content model and keeps every project small enough to finish.',
        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
      ),
      member(
        'Marcus Reed',
        'Design lead',
        'Turns a page list into a layout that still works on a phone.',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      ),
      member(
        'Priya Shah',
        'Engineer',
        'Connects React routes to Storyblok stories and keeps the build green.',
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      ),
      member(
        'Jonah Hale',
        'Content strategist',
        'Writes the first pages and trains editors on the visual editor.',
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
      ),
    ],
  },
])

const servicesPage = pageStory(3, 'services', 'Services', [
  hero({
    title: 'Services you can actually ship.',
    subtitle: 'What we offer',
    description:
      'Each service is a Storyblok component. Add a card, change the copy, replace the image — the React page updates with it.',
    image: image(
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
      'Laptop with charts',
    ),
    buttonText: 'Start a conversation',
    buttonLink: '/contact',
  }),
  {
    _uid: 'services-grid',
    component: 'services_grid',
    title: 'Our services',
    services,
  },
])

const blogPage = pageStory(4, 'blog', 'Blog', [
  textSection(
    'From the studio',
    'Short notes on CMS structure, React pages, and keeping a company website easy to maintain.',
  ),
])

function blogStory(
  id: number,
  slug: string,
  fields: Omit<BlogPostBlok, '_uid' | 'component'>,
): ISbStoryData {
  return {
    id,
    uuid: `demo-blog-${slug}`,
    name: fields.title ?? slug,
    slug,
    full_slug: `blog/${slug}`,
    created_at: fields.publishedDate,
    published_at: fields.publishedDate,
    first_published_at: fields.publishedDate,
    content: {
      _uid: `blog-${slug}`,
      component: 'blog_post',
      ...fields,
    },
  } as unknown as ISbStoryData
}

const blogPosts: ISbStoryData[] = [
  blogStory(11, 'how-we-approach-a-new-website', {
    title: 'How we approach a new website',
    slug: 'how-we-approach-a-new-website',
    featuredImage: image(
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
      'Desk with laptop and notebook',
    ),
    excerpt: 'Start with pages and components, not with a giant sitemap. Here is the sequence we use with Storyblok.',
    author: 'Ava Chen',
    publishedDate: '2026-04-02 09:00',
    category: 'Process',
    content: articleBody(
      [
        'A company website is easier to build when the content model comes first. We write down the pages, then the repeating blocks: hero, services, team, article, call to action.',
        'In Storyblok those blocks become nestable components. In React they become files in src/components. The page story only stores a body of nested blocks.',
        'This keeps marketing free to reorder sections without a developer changing the route table.',
      ],
      'Start with the body field',
    ),
  }),
  blogStory(12, 'why-a-cms-should-stay-simple', {
    title: 'Why a CMS should stay simple',
    slug: 'why-a-cms-should-stay-simple',
    featuredImage: image(
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1400&q=80',
      'Person writing on a laptop',
    ),
    excerpt: 'If editors need a workshop to publish a heading, the model is too heavy. Fewer fields almost always win.',
    author: 'Jonah Hale',
    publishedDate: '2026-05-18 10:30',
    category: 'CMS',
    content: articleBody(
      [
        'The fastest way to stall a CMS project is to model every possible future. A hero with twelve optional fields is harder to edit than a hero with a title, image, and button.',
        'We keep component schemas close to what the React file actually renders. If the component does not show it, it does not belong in Storyblok.',
      ],
      'Match the schema to the UI',
    ),
  }),
  blogStory(13, 'designing-service-cards-that-scan', {
    title: 'Designing service cards that scan',
    slug: 'designing-service-cards-that-scan',
    featuredImage: image(
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80',
      'Notebooks and planning sheets',
    ),
    excerpt: 'A service card only needs a title, a short description, an image, and an optional button. Anything more is noise.',
    author: 'Marcus Reed',
    publishedDate: '2026-06-09 14:15',
    category: 'Design',
    content: articleBody(
      [
        'People scan services. They do not read a paragraph of positioning on every card. Give each offer a name, one honest sentence, and a picture that matches the work.',
        'If a service needs a longer story, link the optional button to a contact form or a longer page. Do not cram it into the card.',
      ],
      'One idea per card',
    ),
  }),
]

export const demoPages: Record<string, ISbStoryData> = {
  home,
  about,
  services: servicesPage,
  blog: blogPage,
}

export const demoBlogPosts = blogPosts

export function getDemoStory(slug: string): ISbStoryData | null {
  const normalized = slug.replace(/^\/+|\/+$/g, '')
  if (demoPages[normalized]) return demoPages[normalized]

  const blogMatch = normalized.match(/^blog\/(.+)$/)
  if (blogMatch) {
    return demoBlogPosts.find((post) => post.slug === blogMatch[1]) ?? null
  }

  return demoBlogPosts.find((post) => post.slug === normalized) ?? null
}

export function getDemoBlogPosts(): ISbStoryData[] {
  return demoBlogPosts
}
