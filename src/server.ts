import createApp from "./app.js"
import { logger } from "./shared/logger.js"

const app = createApp()

app.listen(process.env.PORT, () => {
  logger.info(`Listening on port ${process.env.PORT}`)
})