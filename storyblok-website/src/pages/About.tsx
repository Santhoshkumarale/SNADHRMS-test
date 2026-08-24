import { StoryblokComponent } from '@storyblok/react'
import PageStatus from '../components/PageStatus'
import { useLanguage } from '../i18n/LanguageProvider'
import { useCmsStory } from '../services/storyblok'

export default function About() {
  const { language } = useLanguage()
  const { story, status } = useCmsStory('about', language)

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
