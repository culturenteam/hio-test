
import React, { useState, useRef, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { processUserCommand, AgentResponse } from '../../services/geminiService';

interface Message {
  sender: 'user' | 'agent';
  text?: string;
  actionConfirmation?: string;
}

const AgentChat: React.FC = () => {
  const { products, updateProduct, addBlogPost, updatePageContent } = useData();
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'agent', text: "Hello! I'm your AI assistant. How can I help you manage your website content today? You can ask me to update prices, add blog posts, or change page text." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newUserMessage: Message = { sender: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
        const agentResponse: AgentResponse = await processUserCommand(userInput);
        handleAgentResponse(agentResponse);
    } catch (error) {
        console.error("Failed to get agent response:", error);
        const errorMessage: Message = { sender: 'agent', text: "I'm sorry, I encountered an error. Please try again." };
        setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  const handleAgentResponse = (response: AgentResponse) => {
    if (response.action) {
        const { name, args } = response.action;
        let confirmation = '';

        if (name === 'updateProductPrice') {
            const productToUpdate = products.find(p => p.name.toLowerCase() === args.productName.toLowerCase());
            if (productToUpdate) {
                updateProduct(productToUpdate.id, { price: args.newPrice });
                confirmation = `Done! I've updated the price of '${productToUpdate.name}' to $${args.newPrice}.`;
            } else {
                confirmation = `I'm sorry, I couldn't find a product named '${args.productName}'.`;
            }
        } else if (name === 'addBlogPost') {
            addBlogPost({ title: args.title, content: args.content, author: args.author });
            confirmation = `Great! I've published a new blog post titled '${args.title}'.`;
        } else if (name === 'updateAboutPage') {
            updatePageContent('about', { content: args.newContent });
            confirmation = `I've updated the content of the 'About Us' page as requested.`;
        } else {
            confirmation = `I received a request to perform an unknown action: ${name}.`;
        }
        
        const agentMessage: Message = { sender: 'agent', actionConfirmation: confirmation };
        setMessages(prev => [...prev, agentMessage]);
    } else if (response.text) {
        const agentMessage: Message = { sender: 'agent', text: response.text };
        setMessages(prev => [...prev, agentMessage]);
    }
  };


  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-lg">
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold text-gray-800">AI Content Agent</h2>
        <p className="text-sm text-gray-500">Manage your site with natural language</p>
      </div>
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-lg p-3 rounded-xl ${msg.sender === 'user' ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                <p>{msg.text || msg.actionConfirmation}</p>
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex justify-start">
                <div className="max-w-lg p-3 rounded-xl bg-gray-200 text-gray-800">
                    <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-75"></div>
                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse delay-150"></div>
                    </div>
                </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="e.g., Change the premium package price to $120"
            className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            disabled={isLoading}
          />
          <button type="submit" className="bg-indigo-600 text-white p-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed flex items-center justify-center w-28" disabled={isLoading}>
            {isLoading ? 'Thinking...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AgentChat;
