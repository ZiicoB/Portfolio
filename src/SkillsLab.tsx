import { useState } from 'react';
import { SKILLS, TRANSLATIONS, type Locale, type SkillCategory, type TranslationKey } from './data';
import { TechGlyph } from './techIcons';
import { MotionGallery } from './MotionGallery';

const headings: Record<Locale, { database: string; testing: string }> = {
  pt: { database: 'Bancos de dados', testing: 'Testes e qualidade' },
  en: { database: 'Databases', testing: 'Testing & quality' },
};

const views: Record<Locale, [string, string]> = {
  pt: ['Demonstrações', 'Por categoria'],
  en: ['Demos', 'By category'],
};

export function SkillsLab({ lang }: { lang: Locale }) {
  const [view, setView] = useState<'demo' | 'controls'>('demo');
  const [expandedGroup, setExpandedGroup] = useState<number | null>(0);
  const t = (key: TranslationKey) => TRANSLATIONS[lang][key];

  const categories: Record<SkillCategory, string> = {
    frontend: 'Front-end & UI',
    language: t('skillCategoryLanguages'),
    backend: 'Back-end & APIs',
    database: headings[lang].database,
    testing: headings[lang].testing,
    dev: t('skillCategoryTools'),
    ai: t('labAI'),
  };

  const frontAndLangNames = Array.from(
    new Set([...SKILLS.frontend, ...SKILLS.language].map(entry => entry.name)),
  );
  const stackMap = new Map<string, SkillCategory>(
    (['frontend', 'language'] as const).flatMap(cat => SKILLS[cat].map(entry => [entry.name, cat] as const)),
  );

  const groups: { title: string; items: string[]; category?: SkillCategory }[] = [
    { title: t('labImplementation'), items: frontAndLangNames },
    ...(['backend', 'database', 'testing', 'dev', 'ai'] as const).map(category => ({
      category,
      title: categories[category],
      items: SKILLS[category].map(entry => entry.name),
    })),
    {
      title: t('labDesign'),
      items: [t('labArchitecture'), t('labPrototype'), t('labAccessibility'), t('labUsability')],
    },
  ];

  return (
    <div className="skills-lab" data-view={view}>
      <h2 id="skills-heading">{t('navSkills')}</h2>
      <div className="lab-switch" role="group" aria-labelledby="skills-heading">
        {(['demo', 'controls'] as const).map((panel, index) => (
          <button key={panel} type="button" aria-pressed={view === panel} onClick={() => setView(panel)}>
            {views[lang][index]}
          </button>
        ))}
      </div>
      <MotionGallery lang={lang} />
      <div className="lab-controls">
        {groups.map(({ title, items, category }, index) => (
          <div className="lab-group" key={title} data-expanded={expandedGroup === index}>
            <h3>
              <span>{title}</span>
              <button
                type="button"
                aria-expanded={expandedGroup === index}
                aria-controls={`skills-group-${index}`}
                onClick={() => setExpandedGroup(current => (current === index ? null : index))}
              >
                {title}
              </button>
            </h3>
            <ul id={`skills-group-${index}`}>
              {items.map(name => (
                <li key={name}>
                  {(category || stackMap.has(name)) && (
                    <TechGlyph name={name} category={category ?? stackMap.get(name)!} />
                  )}
                  {name === 'Autenticação' ? t('authentication') : name === 'REST API' ? 'APIs REST' : name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
