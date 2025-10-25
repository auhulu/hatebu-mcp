import { Hono } from 'hono'
import { createMcpHandler } from 'mcp-handler'
import { z } from 'zod'

const app = new Hono()

const handler = createMcpHandler(
  (server) => {
    server.tool(
      'add',
      'Add two numbers',
      {
        a: z.number().describe('First number'),
        b: z.number().describe('Second number'),
      },
      async ({ a, b }) => {
        const result = a + b
        return {
          content: [{ type: 'text', text: `${a} + ${b} = ${result}` }],
        }
      }
    )

    server.tool(
      'subtract',
      'Subtract two numbers',
      {
        a: z.number().describe('First number'),
        b: z.number().describe('Second number'),
      },
      async ({ a, b }) => {
        const result = a - b
        return {
          content: [{ type: 'text', text: `${a} - ${b} = ${result}` }],
        }
      }
    )

    server.tool(
      'multiply',
      'Multiply two numbers',
      {
        a: z.number().describe('First number'),
        b: z.number().describe('Second number'),
      },
      async ({ a, b }) => {
        const result = a * b
        return {
          content: [{ type: 'text', text: `${a} × ${b} = ${result}` }],
        }
      }
    )

    server.tool(
      'divide',
      'Divide two numbers',
      {
        a: z.number().describe('Dividend'),
        b: z.number().describe('Divisor (cannot be zero)'),
      },
      async ({ a, b }) => {
        if (b === 0) {
          return {
            content: [
              { type: 'text', text: 'Error: Division by zero is not allowed' },
            ],
          }
        }
        const result = a / b
        return {
          content: [{ type: 'text', text: `${a} ÷ ${b} = ${result}` }],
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