import { StoryblokRichText, storyblokEditable } from '@storyblok/react'
import type { SbBlokData, StoryblokRichTextInput } from '@storyblok/react'
import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, reducedFade, viewportOnce } from '../animations/variants'
import { cmsText, cmsValue } from '../services/storyblok'
import type { RichTextBlok } from '../types/storyblok'

type Props = {
  blok: SbBlokData
}

function splitPlainText(value: string): { title: string; paragraphs: string[] } {
  const parts = value
    .split(/\n{2,}|\s{2,}/)
    .map((part) => part.trim())
    .filter(Boolean)

  if (parts.length === 0) return { title: '', paragraphs: [] }

  const first = parts[0]
  const looksLikeTitle = first.length <= 80 && !/[.!?]$/.test(first)
  if (looksLikeTitle && parts.length > 1) {
    return { title: first, paragraphs: parts.slice(1) }
  }

  return { title: '', paragraphs: parts }
}

export default function RichText({ blok }: Props) {
  const content = blok as RichTextBlok & Record<string, unknown>
  const document = cmsValue(content, 'content', 'text', 'body', 'richtext', 'rich_text')
  const fromString = typeof document === 'string' ? splitPlainText(document) : null
  const title = cmsText(content, 'title', 'heading', 'headline') || fromString?.title || ''
  const paragraphs = fromString?.paragraphs ?? []
  const reduceMotion = useReducedMotion()

  return (
    <motion.section
      className="section richtext-section"
      variants={reduceMotion ? reducedFade : fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      {...storyblokEditable(blok)}
    >
      <div className="container narrow">
        {title ? <h2 className="section-title">{title}</h2> : null}
        {fromString ? (
          <div className="richtext">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : document ? (
          <div className="richtext">
            <StoryblokRichText document={document as StoryblokRichTextInput} />
          </div>
        ) : null}
      </div>
    </motion.section>
  )
}
