import React, { useState } from 'react';
import { BNBC_RULE_DATABASE } from '../data/bnbcRules';
import { BookOpen, Search, Filter, ExternalLink, Shield } from 'lucide-react';

export const RulesReference: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'FAR', 'Setbacks', 'Coverage', 'Height', 'Parking', 'Fire Safety'];

  const filteredRules = BNBC_RULE_DATABASE.filter((rule) => {
    const matchesSearch =
      rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rule.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rule.fullText.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || rule.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">BNBC 2020 & RAJUK Rules Library</h1>
          <p className="text-sm text-slate-600">
            Official building bylaws, zoning regulations, and structural guidelines for architects and engineers in Bangladesh.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-emerald-50 text-emerald-700 font-semibold px-3 py-1.5 rounded-xl border border-emerald-200">
            Bangladesh National Building Code 2020
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Search & Filters Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search rules, clauses, FAR..."
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Filter by Category
              </label>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                      selectedCategory === cat
                        ? 'bg-emerald-600 text-white font-semibold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div className="flex items-center space-x-2 text-slate-900 font-semibold text-xs mb-1">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Official Compliance Note</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                All calculations and rule references adhere to the Bangladesh National Building Code (BNBC) and RAJUK Detailed Area Plan (DAP) guidelines.
              </p>
            </div>
          </div>
        </div>

        {/* Rules Cards List */}
        <div className="lg:col-span-8 space-y-4">
          {filteredRules.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
              No matching building rules found. Try searching for another term.
            </div>
          ) : (
            filteredRules.map((rule) => (
              <div
                key={rule.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 hover:border-emerald-500 transition-colors space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-mono">
                    {rule.chapter}
                  </span>
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded">
                    {rule.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{rule.title}</h3>
                <p className="text-sm font-medium text-slate-700">{rule.summary}</p>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {rule.fullText}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
