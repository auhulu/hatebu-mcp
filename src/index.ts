import { Hono } from 'hono'
import { createMcpHandler } from 'mcp-handler'
import { z } from 'zod'
import { getAllHatebuData } from './lib/hatebu.js'

const app = new Hono()

const handler = createMcpHandler(
  (server) => {
    server.tool(
      'hatebu',
      'Get all my bookmark data from はてなブックマーク',
      {
        tag: z.string().optional().describe('Filter by specific tag (e.g., "book")'),
        date: z.string().optional().describe('Filter by specific date in YYYYMMDD format (e.g., "20090410")'),
      },
      async ({ tag, date }) => {
        const data = await getAllHatebuData('aul', tag, date)
        return {
          content: [
            {
              type: 'text',
              text: JSON.stringify(data, null, 2),
            },
          ],
        }
      }
    )
  },
  {},
  {
    basePath: '/',
    maxDuration: 60,
    verboseLogs: true,
  }
)

app.all('/mcp/*', async (c) => {
  return await handler(c.req.raw)
})


export default app