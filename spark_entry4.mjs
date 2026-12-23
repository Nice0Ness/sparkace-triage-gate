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
        const conv = await engine.conversations.create({ workspace: WS, title: 'ticket-triage-4-gate' })
        // Ambiguous / failed case for the demo: a ticket with conflicting cues
        fs.writeFileSync(WS + '/tickets_ambiguous.json', JSON.stringify([
          {"id":"T-2001","channel":"email","subject":"not sure who to ask","body":"My card was charged but I also never got the order, is that billing or shipping? Order ORD-31245. Also the tracking link 404s.","order_id":"ORD-31245","customer_tier":"standard","age_hours":5},
            {"id":"T-2002","channel":"chat","subject":"","body":"","order_id":"","customer_tier":"premium","age_hours":1}
            ], null, 2))
            const prompt = fs.readFileSync('/data/tmp/opencode/spark-entry/task_prompt3.md', 'utf8')
            let n = 0
            const events = []
            for await (const event of engine.send({ conversationId: conv.id, text: prompt })) {
              const s = JSON.stringify(event)
                events.push(s)
                  if (/run\.finished|error/.test(s)) console.log('EVT', s.slice(0, 300))
                    n++
                    }
                    console.log('total events:', n)
                    fs.writeFileSync('/data/tmp/opencode/spark-entry/events4.jsonl', events.join('\n'))
                    await engine.close()
                    
