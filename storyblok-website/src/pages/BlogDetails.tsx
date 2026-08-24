import { StoryblokComponent } from '@storyblok/react'
import { useParams } from 'react-router-dom'
import PageStatus from '../components/PageStatus'
import { useLanguage } from '../i18n/LanguageProvider'
import { useBlogPost } from '../services/storyblok'

export default function BlogDetails() {
  const { slug } = useParams()
  const { language } = useLanguage()
  const { story, status } = useBlogPost(slug, language)

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
