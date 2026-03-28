import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Star, Trophy, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = useStore((state) => state.user);
  
  const modules = [
    { id: 'nouns', title: 'Nouns', description: 'Names of people, places, and things!', color: 'bg-blue-100', icon: <BookOpen className="text-blue-600" />, path: '/practice/nouns' },
    { id: 'verbs', title: 'Verbs', description: 'Action words that make things move!', color: 'bg-green-100', icon: <Star className="text-green-600" />, path: '/practice/verbs' },
    { id: 'articles', title: 'Articles', description: 'A, An, and The - the little helpers!', color: 'bg-orange-100', icon: <Trophy className="text-orange-600" />, path: '/practice/articles' },
    { id: 'adjectives', title: 'Adjectives', description: 'Describing words that add color!', color: 'bg-pink-100', icon: <Sparkles className="text-pink-600" />, path: '/practice/adjectives' },
    { id: 'prepositions', title: 'Prepositions', description: 'Where is it? In, on, or under!', color: 'bg-purple-100', icon: <GraduationCap className="text-purple-600" />, path: '/practice/prepositions' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white p-8 pt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-100 text-teal-700 text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            Your Learning Journey
          </div>
          <h1 className="text-4xl md:text-5xl font-serif italic text-teal-900 mb-4">
            Welcome back, {user?.username || 'Grammar Hero'}! ✨
          </h1>
          <p className="text-stone-600 text-lg font-medium max-w-2xl mx-auto">
            Choose a module to continue your magical grammar adventure!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => navigate(module.path)}
              className={`${module.color} p-8 rounded-[40px] shadow-xl border-4 border-white cursor-pointer group transition-all relative overflow-hidden`}
            >
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/20 rounded-full blur-2xl" />
              
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:rotate-12 transition-transform">
                {React.cloneElement(module.icon as React.ReactElement, { size: 32 })}
              </div>
              
              <h3 className="text-2xl font-serif italic text-teal-900 mb-2">{module.title}</h3>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">{module.description}</p>
              
              <div className="flex items-center gap-2 text-teal-700 font-bold text-[10px] uppercase tracking-widest bg-white/50 w-fit px-4 py-2 rounded-full">
                Start Learning
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 p-8 bg-stone-900 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
        >
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center">
              <Trophy size={40} className="text-orange-400" />
            </div>
            <div>
              <h4 className="text-2xl font-serif italic mb-1">Grammar Master in Training</h4>
              <p className="text-stone-400 text-sm">You're making great progress. Keep going!</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white/10 rounded-2xl text-center">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">XP Points</p>
              <p className="text-2xl font-bold">1,250</p>
            </div>
            <div className="px-6 py-3 bg-white/10 rounded-2xl text-center">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 mb-1">Streak</p>
              <p className="text-2xl font-bold">3 Days</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
