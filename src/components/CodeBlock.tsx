interface CodeBlockProps {
  title?: string;
  children: string;
}

export default function CodeBlock({ title = 'example.tsx', children }: CodeBlockProps) {
  return (
    <div className="code-block">
      <div className="code-block-header">
        <div className="code-block-dots">
          <span className="code-block-dot"></span>
          <span className="code-block-dot"></span>
          <span className="code-block-dot"></span>
        </div>
        <span className="code-block-title">{title}</span>
      </div>
      <pre>{children}</pre>
    </div>
  );
}
