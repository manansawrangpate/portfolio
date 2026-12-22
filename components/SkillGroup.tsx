type DotColor = 'accent' | 'blue' | 'white' | 'purple' | 'yellow' | 'pink' | 'teal';

const DOT_CLASS: Record<DotColor, string> = {
  accent: 'bg-accent',
  blue: 'bg-blue',
  white: 'bg-text',
  purple: 'bg-purple',
  yellow: 'bg-yellow',
  pink: 'bg-pink',
  teal: 'bg-teal',
};

export default function SkillGroup({
  label,
  dot,
  skills,
}: {
  label: string;
  dot: DotColor;
  skills: string[];
}) {
  return (
    <div>
      <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-normal uppercase tracking-wider text-muted">
        <span className={`inline-block h-2 w-2 rounded-full ${DOT_CLASS[dot]}`} aria-hidden="true" />
        {label}
      </h4>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="badge">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
