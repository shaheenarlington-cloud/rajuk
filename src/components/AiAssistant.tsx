import React, { useState } from 'react';
import { ProjectData, CalculationResult } from '../types';
import { Bot, Send, Sparkles, User, AlertCircle, RefreshCw } from 'lucide-react';

interface AiAssistantProps {
  project: ProjectData;
  result: CalculationResult;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ project, result }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: `Hello! I am your BNBC & RAJUK AI Architectural Advisor. I have loaded your current project **"${project.projectName}"** in **${project.location}** (${project.landArea} ${project.landUnit}, ${project.frontRoadWidth}ft road). Ask me anything about FAR calculations, setback exemptions, fire safety regulations, parking bay requirements, or RAJUK DAP bylaws!`,
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userText = inputMessage.trim();
    setInputMessage('');
    setMessages((prev) => [...prev, { role: 'user', content: userText }]);
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: messages.map((item) => ({
            role: item.role === "assistant" ? "model" : "user",
            content: item.content,
          })),
          contextData: { project, result },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response from AI assistant.');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.text }]);
    } catch (err: any) {
      setError(err.message || 'An error occurred while communicating with Gemini.');
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'How can I optimize FAR for this plot?',
    'What are the mandatory fire safety requirements for this building?',
    'Explain the front road width setback rules in RAJUK area.',
    'What is the rule for basement parking ramp slope?',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">AI BNBC & RAJUK Code Expert</h1>
          <p className="text-sm text-slate-600">
            Powered by Gemini AI. Ask complex zoning questions and receive instant professional architectural guidance.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Gemini AI Enabled</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Quick Prompts Sidebar (Left 4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm uppercase tracking-wider">Suggested Queries</h3>
            <div className="space-y-2">
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputMessage(prompt)}
                  className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-emerald-50 hover:text-emerald-900 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 mt-6">
              <div className="flex items-center space-x-2 text-emerald-900 font-semibold text-xs mb-1">
                <Bot className="w-4 h-4 text-emerald-600" />
                <span>Context Aware</span>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                The AI automatically knows your active project specs ({project.landArea} {project.landUnit}, {project.zoneType} zone) and applies Bangladesh building bylaws.
              </p>
            </div>
          </div>
        </div>

        {/* Chat Interface (Right 8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[600px]">
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start space-x-3 ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user' ? 'bg-slate-900 text-white' : 'bg-emerald-600 text-white shadow-md'
                  }`}
                >
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-slate-900 text-white rounded-tr-none'
                      : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-tl-none px-4 py-3 text-sm text-slate-600 flex items-center space-x-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                  <span>Analyzing BNBC bylaws and formulating expert advice...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-xs text-red-700 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200 bg-white rounded-b-2xl flex items-center space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask about FAR, setbacks, parking, or BNBC clauses..."
              className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 text-white font-medium text-sm hover:bg-emerald-700 transition-colors disabled:opacity-50 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
