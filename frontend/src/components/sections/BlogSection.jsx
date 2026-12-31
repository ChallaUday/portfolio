import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHeader } from '../effects/Reveal';
import { GlassCard } from '../ui/GlassCard';
export function BlogSection({ posts }) {
    if (!posts.length)
        return null;
    return (<section id="blog" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal>
          <SectionHeader eyebrow="10 // Blog" title="Writing & Notes"/>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, idx) => (<Reveal key={post.id} delay={idx * 0.05}>
              <Link to={`/blog/${post.slug}`} className="block h-full group">
                <GlassCard className="overflow-hidden h-full flex flex-col">
                  {post.coverImageUrl && (<img src={post.coverImageUrl} alt={post.title} className="w-full h-44 object-cover border-b border-[var(--border)] group-hover:scale-105 transition-transform duration-500"/>)}
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="text-xs font-mono-code text-[var(--text-soft)]">
                      {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : ''}
                    </span>
                    <h3 className="text-lg font-semibold mt-2 group-hover:text-[var(--accent)] transition-colors">
                      {post.title}
                    </h3>
                    {post.excerpt && <p className="text-sm text-[var(--text-muted)] mt-2 line-clamp-3 flex-1">{post.excerpt}</p>}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border)]">
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 2).map((tag) => (<span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-[var(--border)]">
                            #{tag}
                          </span>))}
                      </div>
                      <ArrowUpRight className="w-4 h-4 accent-text"/>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            </Reveal>))}
        </div>
      </div>
    </section>);
}
