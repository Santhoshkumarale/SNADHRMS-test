import { StoryblokComponent, storyblokEditable } from '@storyblok/react'
import type { SbBlokData } from '@storyblok/react'
import Feature from './Feature'

type Props = {
  blok: SbBlokData
}

type BodyGroup =
  | { type: 'features'; items: SbBlokData[] }
  | { type: 'blok'; item: SbBlokData }

function componentName(blok: SbBlokData): string {
  return String(blok.component ?? '')
    .toLowerCase()
    .replace(/[\s_]/g, '')
}

function groupBody(body: SbBlokData[]): BodyGroup[] {
  const groups: BodyGroup[] = []

  for (const item of body) {
    if (componentName(item) === 'feature') {
      const last = groups[groups.length - 1]
      if (last?.type === 'features') {
        last.items.push(item)
      } else {
        groups.push({ type: 'features', items: [item] })
      }
      continue
    }

    groups.push({ type: 'blok', item })
  }

  return groups
}

export default function Page({ blok }: Props) {
  const body = ((blok.body as SbBlokData[] | undefined) ?? []).filter((nestedBlok) => {
    const name = componentName(nestedBlok)
    return name !== 'header' && name !== 'footer'
  })

  return (
    <div className="page-body" {...storyblokEditable(blok)}>
      {groupBody(body).map((group) => {
        if (group.type === 'features') {
          return (
            <section className="section feature-section" key={group.items[0]._uid}>
              <div className="container feature-grid">
                {group.items.map((item, index) => (
                  <Feature blok={item} index={index} key={item._uid} />
                ))}
              </div>
            </section>
          )
        }

        return <StoryblokComponent blok={group.item} key={group.item._uid} />
      })}
    </div>
  )
}
