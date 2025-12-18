
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Technical Insights</h2>
            <p className="text-slate-400">Notes on model optimization and system design.</p>
          </div>
          <a href="#" className="text-blue-400 hover:text-blue-300 font-medium hidden sm:block">View all articles →</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
          {BLOG_POSTS.map((post, i) => (
            <div key={i} className="group glass p-8 rounded-3xl border border-slate-800 hover:border-blue-500/40 transition-all cursor-pointer w-full max-w-xl">
              <div className="flex justify-between items-start mb-6">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-mono border border-blue-500/20">
                  {post.readTime}
                </span>
                <span className="text-slate-600 text-xs font-mono">{post.date}</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 text-sm text-blue-500 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                Read Full Insight 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
