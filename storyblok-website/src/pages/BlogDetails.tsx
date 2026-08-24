import { StoryblokComponent } from '@storyblok/react'
import { useParams } from 'react-router-dom'
import PageStatus from '../components/PageStatus'
import { useBlogPost } from '../services/storyblok'

export default function BlogDetails() {
  const { slug } = useParams()
  const { story, status } = useBlogPost(slug)

  if (status !== 'ready' || !story?.content) {
    return <PageStatus status={status === 'ready' ? 'error' : status} />
  }

  return <StoryblokComponent blok={story.content} />
}
