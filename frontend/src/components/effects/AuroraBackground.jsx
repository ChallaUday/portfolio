export function AuroraBackground() {
    return (<div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="aurora-blob-1 absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full blur-[120px] opacity-25 dark:opacity-30" style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}/>
      <div className="aurora-blob-2 absolute top-[35%] -right-40 w-[560px] h-[560px] rounded-full blur-[130px] opacity-20 dark:opacity-25" style={{ background: 'radial-gradient(circle, #6366f1 0%, transparent 70%)' }}/>
      <div className="absolute -bottom-48 left-1/3 w-[480px] h-[480px] rounded-full blur-[130px] opacity-15" style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}/>
    </div>);
}
