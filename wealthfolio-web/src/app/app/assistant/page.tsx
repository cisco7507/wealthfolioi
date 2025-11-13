"use client";

import { useState } from 'react';

export default function AssistantPage() {
  // Placeholder data
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! How can I help you with your financial planning today?' },
    { role: 'user', content: 'How should I prioritize contributions between RRSP and TFSA?' },
    { role: 'assistant', content: 'Based on your income and current savings, I would recommend prioritizing your TFSA contributions first to maximize tax-free growth.' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;
    setMessages([...messages, { role: 'user', content: newMessage }]);
    setNewMessage('');
    // TODO: Add logic to get a response from the AI backend
  };

  const quickPrompts = [
    'Explain my current asset allocation.',
    'Can I afford to retire at 60?',
    'What happens if one of us becomes incapacitated?',
  ];

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-lg rounded-lg px-4 py-2 ${message.role === 'user' ? 'bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900' : 'bg-white dark:bg-zinc-800'}`}>
                  {message.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <div className="border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
           <div className="mb-2 flex flex-wrap gap-2">
            {quickPrompts.map(prompt => (
                <button
                    key={prompt}
                    onClick={() => setNewMessage(prompt)}
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700"
                >
                    {prompt}
                </button>
            ))}
        </div>
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Ask Wealthfolio a question..."
              className="flex-1 rounded-md border border-zinc-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-700"
            />
            <button
              type="submit"
              className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Send
            </button>
          </form>
        </div>
      </div>

      {/* Side Panel for Context */}
      <div className="hidden w-80 border-l border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950 lg:block">
        <h2 className="text-lg font-semibold">Context</h2>

        <div className="mt-6">
            <label htmlFor="scenario" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Active Scenario</label>
            <select id="scenario" className="mt-1 block w-full rounded-md border-zinc-300 py-2 pl-3 pr-10 text-base focus:border-zinc-500 focus:outline-none focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900">
                <option>Base Plan</option>
                <option>Retire at 60</option>
            </select>
        </div>

        <div className="mt-6">
            <h3 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Focus</h3>
            <div className="mt-2 space-y-2">
                <div className="flex items-center">
                    <input id="retirement" name="focus" type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-600 focus:ring-zinc-500" />
                    <label htmlFor="retirement" className="ml-2 block text-sm">Retirement Planning</label>
                </div>
                 <div className="flex items-center">
                    <input id="tax" name="focus" type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-600 focus:ring-zinc-500" />
                    <label htmlFor="tax" className="ml-2 block text-sm">Tax Optimization</label>
                </div>
                 <div className="flex items-center">
                    <input id="survivorship" name="focus" type="checkbox" className="h-4 w-4 rounded border-zinc-300 text-zinc-600 focus:ring-zinc-500" />
                    <label htmlFor="survivorship" className="ml-2 block text-sm">Spouse Survivorship</label>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
