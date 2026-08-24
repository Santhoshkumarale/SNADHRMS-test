import { StoryblokComponent } from '@storyblok/react'
import BlogCard from '../components/BlogCard'
import PageStatus from '../components/PageStatus'
import { useLanguage } from '../i18n/LanguageProvider'
import { useBlogPosts, useCmsStory } from '../services/storyblok'

export default function Blog() {
  const { language } = useLanguage()
  const { story, status } = useCmsStory('blog', language)
  const { posts, status: postsStatus } = useBlogPosts(language)

  if (status === 'loading' || postsStatus === 'loading') {
    return <PageStatus status="loading" />
  }

  if (postsStatus === 'error' && (status === 'error' || status === 'notfound')) {
    return <PageStatus status="error" />
  }

  if (postsStatus === 'notfound' && posts.length === 0) {
    return <PageStatus status="notfound" />
  }

  return (
    <>
      {story?.content ? <StoryblokComponent blok={story.content} /> : (
        <section className="section">
          <div className="container narrow">
            <h1 className="section-title">Blog</h1>
          </div>
        </section>
      )}
      <section className="section blog-list">
        <div className="container">
          {postsStatus === 'error' ? (
            <p className="section-copy">Unable to load content.</p>
          ) : posts.length === 0 ? (
            <p className="section-copy">No articles yet.</p>
          ) : (
            <div className="card-grid blog-grid">
              {posts.map((post, index) => (
                <BlogCard key={post.uuid || post.id} story={post} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
