export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-white dark:bg-surface-dark transition-colors duration-500" />
      <div className="blob bg-primary w-[420px] h-[420px] -top-32 -left-32 animate-blob" />
      <div className="blob bg-accent w-[380px] h-[380px] top-1/3 -right-20 animate-blob [animation-delay:2s]" />
      <div className="blob bg-primary-300 w-[320px] h-[320px] bottom-0 left-1/4 animate-blob [animation-delay:4s]" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#EC4899 1px, transparent 1px), linear-gradient(90deg, #EC4899 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
    </div>
  )
}
