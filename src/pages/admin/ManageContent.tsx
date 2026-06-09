import React, { useState, useEffect } from 'react';
import { Search, Filter, MoreVertical, Star, Eye, EyeOff, Trash2, X } from 'lucide-react';
import { cmsContents as initialContents } from '../../data/adminMockData';
import type { CMSContent } from '../../types/admin';

const ManageContent: React.FC = () => {
  const [contents, setContents] = useState<CMSContent[]>(initialContents);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'article' | 'course'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'live' | 'draft' | 'rejected'>('all');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [deleteItem, setDeleteItem] = useState<CMSContent | null>(null);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const filtered = contents.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(debouncedSearch.toLowerCase()) || c.author.toLowerCase().includes(debouncedSearch.toLowerCase());
    const matchType = typeFilter === 'all' || c.type === typeFilter;
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const handleUnpublish = (id: string) => {
    setContents(prev => prev.map(c => c.id === id ? { ...c, status: 'draft' as const } : c));
    setOpenMenu(null);
  };

  const handleFeature = (id: string) => {
    setContents(prev => prev.map(c => c.id === id ? { ...c, featured: !c.featured } : c));
    setOpenMenu(null);
  };

  const handleDelete = (item: CMSContent) => {
    setContents(prev => prev.filter(c => c.id !== item.id));
    setDeleteItem(null);
    setOpenMenu(null);
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search content or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
              className="pl-8 pr-8 py-2.5 bg-white border border-border rounded-xl text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Types</option>
              <option value="article">Artikel</option>
              <option value="course">Kursus</option>
            </select>
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
            className="px-4 py-2.5 bg-white border border-border rounded-xl text-sm appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Status</option>
            <option value="live">Live</option>
            <option value="draft">Draft</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-text-muted mb-4">{filtered.length} content items found</p>

      {/* Data Grid */}
      <div className="bg-white rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-surface-input border-b border-border">
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Content</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden md:table-cell">Type</th>
                <th className="text-left text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden lg:table-cell">Category</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider">Status</th>
                <th className="text-right text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider hidden md:table-cell">Views</th>
                <th className="text-center text-xs font-semibold text-text-muted px-5 py-3 uppercase tracking-wider w-16">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr
                  key={item.id}
                  className="border-b border-border last:border-0 hover:bg-surface-input/50 transition-colors animate-fade-in"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {item.featured && <Star size={14} className="text-accent fill-accent shrink-0" />}
                      <div>
                        <p className="text-sm font-semibold text-text-primary">{item.title}</p>
                        <p className="text-xs text-text-muted">{item.author} • {item.publishedAt}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      item.type === 'article' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                    }`}>{item.type === 'article' ? 'Artikel' : 'Kursus'}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-text-muted hidden lg:table-cell">{item.category}</td>
                  <td className="px-5 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      item.status === 'live' ? 'bg-green-100 text-green-700' :
                      item.status === 'draft' ? 'bg-gray-100 text-gray-600' :
                      'bg-red-100 text-red-700'
                    }`}>{item.status}</span>
                  </td>
                  <td className="px-5 py-4 text-right text-sm text-text-secondary hidden md:table-cell font-medium">
                    {item.views.toLocaleString('id-ID')}
                  </td>
                  <td className="px-5 py-4 text-center relative">
                    <button
                      onClick={() => setOpenMenu(openMenu === item.id ? null : item.id)}
                      className="p-1.5 hover:bg-surface-input rounded-lg transition-colors"
                    >
                      <MoreVertical size={16} className="text-text-muted" />
                    </button>
                    {openMenu === item.id && (
                      <div className="absolute right-5 top-12 w-44 bg-white rounded-xl shadow-xl border border-border py-1.5 z-20 animate-fade-in">
                        {item.status === 'live' && (
                          <button
                            onClick={() => handleUnpublish(item.id)}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-text-secondary hover:bg-surface-input transition-colors"
                          >
                            <EyeOff size={14} /> Unpublish
                          </button>
                        )}
                        <button
                          onClick={() => handleFeature(item.id)}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-text-secondary hover:bg-surface-input transition-colors"
                        >
                          <Star size={14} /> {item.featured ? 'Unfeature' : 'Feature'}
                        </button>
                        <hr className="my-1 border-border" />
                        <button
                          onClick={() => { setDeleteItem(item); setOpenMenu(null); }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-error hover:bg-red-50 transition-colors"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <Eye size={40} className="mx-auto text-text-muted mb-3" />
            <p className="text-text-secondary font-medium">No content matches your filters</p>
          </div>
        )}
      </div>

      {/* Delete Confirmation */}
      {deleteItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDeleteItem(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trash2 size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Delete Content?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Are you sure you want to delete <strong>"{deleteItem.title}"</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteItem(null)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">Cancel</button>
              <button onClick={() => handleDelete(deleteItem)} className="flex-1 py-2.5 text-sm font-semibold text-white bg-error hover:bg-error/90 rounded-xl transition-colors">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageContent;
