import { useState } from 'react';
import { SKILLS, TRANSLATIONS, type Locale, type SkillCategory, type TranslationKey } from './data';
import { TechGlyph } from './techIcons';
import { MotionGallery } from './MotionGallery';

const headings = {
  pt: { database: 'Bancos de dados', testing: 'Testes e qualidade' },
  en: { database: 'Databases', testing: 'Testing and quality' },
  es: { database: 'Bases de datos', testing: 'Pruebas y calidad' },
  fr: { database: 'Bases de données', testing: 'Tests et qualité' },
};

const views = {
  pt: ['Demonstrações', 'Por categoria'],
  en: ['Demos', 'By category'],
  es: ['Demostraciones', 'Por categoría'],
  fr: ['Démonstrations', 'Par catégorie'],
};

export function SkillsLab({ lang }: { lang: Locale }) {
  const [view, setView] = useState<'demo' | 'controls'>('demo');
  const [expandedGroup, setExpandedGroup] = useState<number | null>(0);
  const t = (key: TranslationKey) => TRANSLATIONS[lang][key];
  const categories: Record<SkillCategory, string> = {
    language: t('skillCategoryLanguages'), frontend: 'Front-end', backend: 'Back-end',
    database: headings[lang].database, dev: t('skillCategoryTools'),
    ai: t('labAI'), testing: headings[lang].testing,
  };
  const groups: { title: string; items: string[]; category?: SkillCategory }[] = [
    { title: t('labImplementation'), items: [...SKILLS.language, ...SKILLS.frontend, ...SKILLS.backend].map(entry => entry.name) },
    ...Object.entries(SKILLS).filter(([key]) => !['language', 'frontend', 'backend'].includes(key)).map(([key, entries]) => {
      const category = key as SkillCategory;
      return { category, title: categories[category], items: entries.map(entry => entry.name) };
    }),
    { title: t('labDesign'), items: ['Personas', t('labArchitecture'), t('labPrototype'), t('labAccessibility'), t('labUsability'), t('labTesting'), 'MVP & Roadmaps'] },
    { title: t('labSoft'), items: [t('labCritical'), t('labProblem'), t('labProduct'), t('labDetail'), t('labAdapt')] },
  ];

  const stack = new Map((['language', 'frontend', 'backend'] as const).flatMap(key => SKILLS[key].map(entry => [entry.name, key] as const)));
  return <div className="skills-lab" data-view={view}>
    <h2 id="skills-heading">{t('navSkills')}</h2>
    <div className="lab-switch" role="group" aria-labelledby="skills-heading">
      {(['demo', 'controls'] as const).map((panel, index) =>
        <button key={panel} type="button" aria-pressed={view === panel} onClick={() => setView(panel)}>
          {views[lang][index]}
        </button>
      )}
    </div>
    <MotionGallery lang={lang} />
    <div className="lab-controls">
      {groups.map(({ title, items, category }, index) => <div className="lab-group" key={title} data-expanded={expandedGroup === index}>
        <h3>
          <span>{title}</span>
          <button type="button" aria-expanded={expandedGroup === index} aria-controls={`skills-group-${index}`}
            onClick={() => setExpandedGroup(current => current === index ? null : index)}>{title}</button>
        </h3>
        <ul id={`skills-group-${index}`}>{items.map(name => <li key={name}>
          {(category || stack.has(name)) && <TechGlyph name={name} category={category ?? stack.get(name)!} />}
          {name === 'Autenticação' ? t('authentication') : name === 'REST API' ? 'APIs REST & CRUD' : name}
        </li>)}</ul>
      </div>)}
    </div>
  </div>;
}
