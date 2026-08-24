import { StoryblokComponent } from '@storyblok/react'
import PageStatus from '../components/PageStatus'
import { useLanguage } from '../i18n/LanguageProvider'
import { useCmsStory } from '../services/storyblok'

export default function Services() {
  const { language } = useLanguage()
  const { story, status } = useCmsStory('services', language)

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
