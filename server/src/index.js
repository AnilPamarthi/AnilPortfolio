import { createApp } from './app.js'

const port = Number.parseInt(process.env.PORT || '3001', 10)
const app = createApp()

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a valid TCP port between 1 and 65535.')
}

app.listen(port, () => {
  console.log(`Contact API listening on port ${port}`)
})
