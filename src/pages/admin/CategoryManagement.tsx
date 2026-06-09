import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Tag, X, Link as LinkIcon } from 'lucide-react';
import { categoriesData as initialCategories } from '../../data/adminMockData';
import type { Category } from '../../types/admin';

const generateSlug = (name: string): string => {
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
};

const CategoryManagement: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<Category | null>(null);
  const [formName, setFormName] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [deleteItem, setDeleteItem] = useState<Category | null>(null);

  const openAdd = () => {
    setEditItem(null);
    setFormName('');
    setFormSlug('');
    setModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditItem(cat);
    setFormName(cat.name);
    setFormSlug(cat.slug);
    setModalOpen(true);
  };

  const handleNameChange = (val: string) => {
    setFormName(val);
    if (!editItem) {
      setFormSlug(generateSlug(val));
    }
  };

  const handleSave = () => {
    if (!formName.trim()) return;
    if (editItem) {
      setCategories(prev => prev.map(c => c.id === editItem.id ? { ...c, name: formName, slug: formSlug || generateSlug(formName) } : c));
    } else {
      const newCat: Category = {
        id: `cat${Date.now()}`,
        name: formName,
        slug: formSlug || generateSlug(formName),
        courseCount: 0,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setCategories(prev => [...prev, newCat]);
    }
    setModalOpen(false);
    setFormName('');
    setFormSlug('');
  };

  const handleDelete = (cat: Category) => {
    setCategories(prev => prev.filter(c => c.id !== cat.id));
    setDeleteItem(null);
  };

  return (
    <div className="p-4 lg:p-8 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-text-muted">{categories.length} categories total</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-accent/20"
        >
          <Plus size={18} /> Add Category
        </button>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <div
            key={cat.id}
            className="bg-white rounded-2xl border border-border p-5 card-hover animate-fade-in group"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Tag size={18} className="text-primary" />
              </div>
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEdit(cat)}
                  className="p-1.5 hover:bg-surface-input rounded-lg transition-colors"
                  title="Edit"
                >
                  <Edit2 size={14} className="text-text-muted" />
                </button>
                <button
                  onClick={() => setDeleteItem(cat)}
                  className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} className="text-error" />
                </button>
              </div>
            </div>
            <h3 className="text-base font-heading font-bold text-text-primary mb-1">{cat.name}</h3>
            <div className="flex items-center gap-1.5 text-xs text-text-muted mb-3">
              <LinkIcon size={12} />
              <code className="bg-surface-input px-1.5 py-0.5 rounded font-mono">/{cat.slug}</code>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-muted">{cat.courseCount} courses</span>
              <span className="text-text-muted">Created {cat.createdAt}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ===== Add/Edit Modal ===== */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalOpen(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-heading font-bold text-text-primary">
                {editItem ? 'Edit Category' : 'Add Category'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="p-1 hover:bg-surface-input rounded-lg transition-colors">
                <X size={18} className="text-text-muted" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">
                  Category Name <span className="text-error">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Artificial Intelligence"
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-text-primary mb-1.5 block">
                  Slug <span className="text-xs text-text-muted font-normal">(auto-generated)</span>
                </label>
                <input
                  type="text"
                  value={formSlug}
                  onChange={(e) => setFormSlug(e.target.value)}
                  placeholder="auto-generated-slug"
                  className="w-full px-4 py-2.5 bg-surface-input border border-border rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => setModalOpen(false)} className="flex-1 py-2.5 text-sm font-semibold text-text-secondary bg-surface-input rounded-xl hover:bg-border transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!formName.trim()}
                className="flex-1 py-2.5 text-sm font-semibold text-white bg-accent hover:bg-accent-dark rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {editItem ? 'Save Changes' : 'Create Category'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteItem && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDeleteItem(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-in" onClick={(e) => e.stopPropagation()}>
            <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trash2 size={28} className="text-error" />
            </div>
            <h3 className="text-lg font-heading font-bold text-text-primary text-center mb-2">Delete Category?</h3>
            <p className="text-sm text-text-secondary text-center mb-6">
              Delete <strong>"{deleteItem.name}"</strong>? This category has {deleteItem.courseCount} courses.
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

export default CategoryManagement;
