import { ChatOpenAI } from '@langchain/openai';
import { ChatPromptTemplate } from '@langchain/core/prompts';

// 構成要素を定義する
const template = ChatPromptTemplate.fromMessages([
  ['system', 'You are a helpful assistant.'],
  ['human', '{question}'],
]);

const model = new ChatOpenAI();

// 関数として組み合わせる
const chatbot = template.pipe(model);

// 実行する
await chatbot.invoke({
  question: 'Which model providers offer LLMs?',
});

//streaming

for await (const token of await chatbot.stream({
  question: 'Which model providers offer LLMs?',
})) {
  console.log(token);
}
