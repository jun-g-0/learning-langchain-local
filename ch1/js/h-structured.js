import { ChatOpenAI } from '@langchain/openai';
import { z } from 'zod';

const answerSchema = z
  .object({
    answer: z.string().describe('ユーザーの質問への回答'),
    justification: z.string().describe(`回答の正当性を示す根拠`),
  })
  .describe(`ユーザーの質問への回答と、その回答の正当性（根拠）を含むデータモデル`);

const model = new ChatOpenAI({
  model: 'gpt-4o-mini',
  temperature: 0,
}).withStructuredOutput(answerSchema);
await model.invoke('What weighs more, a pound of bricks or a pound of feathers');
