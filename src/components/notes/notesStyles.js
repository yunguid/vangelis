/**
 * The looks the Notes panel can take: WebGL2 styles in ./styles, loaded one
 * at a time by GlNotesView when picked. Kept free of imports so the home page
 * carries only these names.
 */
export const NOTES_STYLES = Object.freeze([
  { id: 'paper', name: 'Paper roll' },
  { id: 'stars', name: 'Stars' },
  { id: 'rain', name: 'Rain' }
]);

export const DEFAULT_NOTES_STYLE = 'stars';

export const coerceNotesStyle = (value) => (
  NOTES_STYLES.some(({ id }) => id === value) ? value : DEFAULT_NOTES_STYLE
);

export const notesStyleName = (id) => NOTES_STYLES.find((style) => style.id === id)?.name ?? id;
