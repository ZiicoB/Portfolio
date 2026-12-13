import { techFamily } from './data';

export function ProjectTags({ tags, label }: { tags: string[]; label: string }) {
  return (
    <ul className="project-tags" aria-label={label} role="list">
      {tags.map(tag => <li key={tag} className={`tech-${techFamily(tag)}`}>{tag}</li>)}
    </ul>
  );
}
