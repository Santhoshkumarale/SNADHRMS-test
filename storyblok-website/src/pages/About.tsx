import { StoryblokComponent } from '@storyblok/react'
import PageStatus from '../components/PageStatus'
import { useCmsStory } from '../services/storyblok'

export default function About() {
  const { story, status } = useCmsStory('about')

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
