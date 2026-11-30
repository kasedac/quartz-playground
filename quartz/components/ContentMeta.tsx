import { QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { formatDate } from "./Date"
import { classNames } from "../util/lang"

interface ContentMetaOptions {
  showReadingTime?: boolean
}

function toValidDate(raw: unknown): Date | undefined {
  if (raw instanceof Date) return isNaN(raw.getTime()) ? undefined : raw
  if (typeof raw === "string" || typeof raw === "number") {
    const d = new globalThis.Date(raw)
    return isNaN(d.getTime()) ? undefined : d
  }
  return undefined
}

export default ((_userOpts?: Partial<ContentMetaOptions>) => {
  function ContentMetadata({ cfg, fileData, displayClass }: QuartzComponentProps) {
    const text = fileData.text
    if (text) {
      const segments: string[] = []
      const fm = fileData.frontmatter

      // 1. 投稿日 (Hugo-style priority)
      // published > date > created > system creation date
      const createdRaw = fm?.published ?? fm?.date ?? fm?.created ?? fileData.dates?.created
      const createdDate = toValidDate(createdRaw)

      // 2. 更新日 (Hugo-style priority)
      // updated > lastmod > (createdRaw) > system modified date
      const modifiedRaw = fm?.updated ?? fm?.lastmod ?? createdRaw ?? fileData.dates?.modified
      const modifiedDate = toValidDate(modifiedRaw)

      // 投稿日の追加
      if (createdDate) {
        segments.push(`投稿: ${formatDate(createdDate, cfg.locale)}`)
      }

      // 更新日の追加 (投稿日より新しい場合のみ表示)
      if (modifiedDate && createdDate) {
        if (modifiedDate.getTime() > createdDate.getTime()) {
          segments.push(`更新: ${formatDate(modifiedDate, cfg.locale)}`)
        }
      }

      return <p class={classNames(displayClass, "content-meta")}>{segments.join(" , ")}</p>
    } else {
      return null
    }
  }

  ContentMetadata.css = `
  .content-meta {
    margin-top: 0;
    color: var(--gray);
  }
  `

  return ContentMetadata
}) satisfies QuartzComponentConstructor
