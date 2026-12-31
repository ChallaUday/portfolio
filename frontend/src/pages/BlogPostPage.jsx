import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { api } from '../lib/api';
import { AuroraBackground } from '../components/effects/AuroraBackground';
import { GlassCard } from '../components/ui/GlassCard';
export function BlogPostPage() {
    const { slug } = useParams();
    const { data: post, isLoading, isError } = useQuery({
        queryKey: ['blog', slug],
        queryFn: async () => (await api.get(`/public/blog/${slug}`)).data,
        enabled: Boolean(slug),
    });
    if (isLoading) {
        return (<div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-7 h-7 animate-spin accent-text"/>
      </div>);
    }
    if (isError || !post) {
        return (<div className="min-h-screen flex flex-col items-center justify-center px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <Link to="/" className="accent-text text-sm hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4"/> Back to portfolio
        </Link>
      </div>);
    }
    return (<div className="min-h-screen py-14 px-4 relative">
      <AuroraBackground />
      <article className="max-w-3xl mx-auto space-y-8">
        <Link to="/#blog" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-[var(--accent)]">
          <ArrowLeft className="w-4 h-4"/> Back to Blog
        </Link>

        <header className="space-y-4">
          {post.publishedAt && (<p className="font-mono-code text-xs text-[var(--text-soft)]">
              Published {new Date(post.publishedAt).toLocaleDateString()}
            </p>)}
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text leading-tight">{post.title}</h1>
          {post.tags.length > 0 && (<div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (<span key={t} className="text-xs px-3 py-1 rounded-full glass">
                  #{t}
                </span>))}
            </div>)}
        </header>

        {post.coverImageUrl && (<div className="glass rounded-3xl p-2 overflow-hidden">
            <img src={post.coverImageUrl} alt={post.title} className="w-full max-h-[420px] object-cover rounded-2xl"/>
          </div>)}

        <GlassCard className="p-6 sm:p-10 md-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.contentMd || ''}</ReactMarkdown>
        </GlassCard>
      </article>
    </div>);
}
