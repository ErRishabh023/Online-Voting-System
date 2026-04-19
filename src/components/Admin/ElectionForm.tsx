import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Plus, 
  Trash2, 
  Calendar, 
  Tag, 
  User, 
  Briefcase, 
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { db, collection, addDoc, serverTimestamp } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';

interface Candidate {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
}

interface NewElection {
  title: string;
  category: string;
  endDate: string;
  candidates: Candidate[];
}

const ElectionForm = ({ onCancel, onSuccess }: { onCancel: () => void, onSuccess: () => void }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState<NewElection>({
    title: '',
    category: 'Corporate',
    endDate: '',
    candidates: []
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addCandidate = () => {
    const newCandidate: Candidate = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      role: '',
      imageUrl: ''
    };
    setFormData({ ...formData, candidates: [...formData.candidates, newCandidate] });
  };

  const removeCandidate = (id: string) => {
    setFormData({
      ...formData,
      candidates: formData.candidates.filter(c => c.id !== id)
    });
  };

  const updateCandidate = (id: string, field: keyof Candidate, value: string) => {
    setFormData({
      ...formData,
      candidates: formData.candidates.map(c => 
        c.id === id ? { ...c, [field]: value } : c
      )
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.role !== 'admin') {
       setError("Permission Denied: Administrator rights required.");
       return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await addDoc(collection(db, 'elections'), {
        ...formData,
        status: 'Live',
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
        voteCount: 0
      });

      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err: any) {
      console.error(err);
      setError("Failed to deploy election. Please verify your admin credentials.");
      setIsSubmitting(false);
    }
  };

  if (showSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center p-12 text-center"
      >
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Election Created!</h3>
        <p className="text-slate-500">The election has been successfully deployed to the ledger.</p>
      </motion.div>
    );
  }

  return (
    <motion.form 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-8"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Create New Election</h2>
        <button 
          type="button" 
          onClick={onCancel}
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 text-left">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Election Title</label>
          <div className="relative">
            <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              required
              type="text" 
              placeholder="e.g. Board of Directors 2026"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:border-brand-orange transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Category</label>
          <div className="relative">
            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <select 
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:border-brand-orange transition-all appearance-none"
            >
              <option>Corporate</option>
              <option>Government</option>
              <option>Non-Profit</option>
              <option>Educational</option>
              <option>Community</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">End Date</label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              required
              type="date" 
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:outline-none focus:border-brand-orange transition-all"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Candidates (Optional)</h3>
          <button 
            type="button"
            onClick={addCandidate}
            className="text-sm font-bold text-brand-orange flex items-center gap-1 hover:underline"
          >
            <Plus className="w-4 h-4" /> Add Candidate
          </button>
        </div>

        <AnimatePresence>
          {formData.candidates.map((candidate, index) => (
            <motion.div 
              key={candidate.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-6 bg-slate-50 rounded-3xl border border-slate-200 relative group overflow-hidden"
            >
              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="Candidate name"
                      value={candidate.name}
                      onChange={(e) => updateCandidate(candidate.id, 'name', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="e.g. CTO"
                      value={candidate.role}
                      onChange={(e) => updateCandidate(candidate.id, 'role', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input 
                      type="text" 
                      placeholder="https://..."
                      value={candidate.imageUrl}
                      onChange={(e) => updateCandidate(candidate.id, 'imageUrl', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm focus:outline-none focus:border-brand-orange"
                    />
                  </div>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => removeCandidate(candidate.id)}
                className="absolute top-2 right-2 p-2 text-slate-300 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>

        {formData.candidates.length === 0 && (
          <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 italic text-sm">
            No candidates added. This will be a "Yes/No" or "Open Topic" ballot.
          </div>
        )}
      </div>

      <div className="flex items-center gap-4 pt-6">
        <button 
          type="submit"
          disabled={isSubmitting}
          className="flex-1 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>Deploy Election <CheckCircle2 className="w-5 h-5" /></>
          )}
        </button>
        <button 
          type="button"
          onClick={onCancel}
          className="px-8 py-4 bg-slate-100 text-slate-600 rounded-full font-bold hover:bg-slate-200 transition-all"
        >
          Cancel
        </button>
      </div>
    </motion.form>
  );
};

export default ElectionForm;
