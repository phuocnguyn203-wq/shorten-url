import * as z from "zod"

const OriginalUrl = z.object({
  originalUrl: z.url({
    protocol: /^https?$/
  })
})

export {
  OriginalUrl,
}