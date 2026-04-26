const codeSnippets = [
  'docker compose up',
  'latency < 5ms',
  'open5gs::attach()',
  'telemetry.stream()',
  'flask api /deploy',
  'git push origin main',
];

function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-90" />
      <div className="code-grid absolute inset-0 animate-pulseGrid opacity-30" />

      <div className="absolute left-[-12rem] top-24 h-72 w-72 animate-float rounded-full bg-neonBlue/15 blur-3xl" />
      <div className="absolute right-[-10rem] top-32 h-80 w-80 animate-drift rounded-full bg-neonPurple/15 blur-3xl" />
      <div className="absolute bottom-[-8rem] left-1/3 h-64 w-64 animate-float rounded-full bg-neonPink/10 blur-3xl" />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neonBlue/50 to-transparent" />

      <div className="absolute inset-0 opacity-40">
        {codeSnippets.map((snippet, index) => (
          <div
            key={snippet}
            className="absolute font-mono text-xs uppercase tracking-[0.35em] text-neonBlue/30"
            style={{
              top: `${14 + index * 13}%`,
              left: `${index % 2 === 0 ? 6 : 62}%`,
            }}
          >
            {snippet}
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnimatedBackground;
