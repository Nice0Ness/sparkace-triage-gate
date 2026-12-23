import { SparkACEHarness } from './packages/core/src/index.js'
import fs from 'node:fs'

const WS = '/data/tmp/opencode/spark-entry/ws'
const dataDir = '/data/tmp/opencode/sparkace-TO0vJA'
const engine = await SparkACEHarness.open({ dataDir, resourcesDir: '/data/tmp/opencode/spark-harness/resources/' })
await engine.updateSettings({
  model: { source: 'custom', baseUrl: 'http://127.0.0.1:18082/v1', modelId: 'spark-x2.6-1.7b', contextWindow: 16384, outputTokenLimit: 6144,
      sampling: { temperature: 0.3, topP: 0.8, topK: 20, presencePenalty: 1.5 } },
        workspace: WS
        })
        const conv = await engine.conversations.create({ workspace: WS, title: 'ticket-triage-3' })
        const prompt = fs.readFileSync('/data/tmp/opencode/spark-entry/task_prompt2.md', 'utf8')
        let n = 0
        const events = []
        for await (const event of engine.send({ conversationId: conv.id, text: prompt })) {
          const s = JSON.stringify(event)
            events.push(s)
              if (/assistant|tool|artifact|error|finish|run\.finished/.test(s)) console.log('EVT', s.slice(0, 280))
                n++
                  if (n > 600) break
                  }
                  console.log('total events:', n)
                  fs.writeFileSync('/data/tmp/opencode/spark-entry/events3.jsonl', events.join('\n'))
                  await engine.close()
                  
