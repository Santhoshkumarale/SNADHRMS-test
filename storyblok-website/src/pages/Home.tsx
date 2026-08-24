import { StoryblokComponent } from '@storyblok/react'
import PageStatus from '../components/PageStatus'
import { useCmsStory } from '../services/storyblok'

export default function Home() {
  const { story, status } = useCmsStory('home')

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
