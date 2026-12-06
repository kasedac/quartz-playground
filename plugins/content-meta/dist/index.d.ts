import type { QuartzComponentConstructor } from "@quartz-community/types"

export interface ContentMetaOptions {}

declare const ContentMeta: QuartzComponentConstructor<Partial<ContentMetaOptions>>
export { ContentMeta }
export default ContentMeta
