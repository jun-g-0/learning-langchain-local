import { OpenAI } from '@langchain/openai';

const model = new OpenAI({ model: 'gpt-4o-mini' });

await model.invoke('The sky is');
