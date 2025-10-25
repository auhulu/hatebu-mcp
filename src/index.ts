import { Hono } from 'hono'
import { createMcpHandler } from 'mcp-handler'
import { getAllHatebuData } from './lib/hatebu.js'

const app = new Hono()

const handler = createMcpHandler(
  (server) => {
    server.tool(
      'get_all_hatebu_data',
      'Get all bookmark data for user aul',
      {},
      async ({}) => {
        const data = await getAllHatebuData('aul')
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