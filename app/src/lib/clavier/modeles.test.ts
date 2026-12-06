/* Tests repris de MathPalette (même auteur), sans les exports Word, SVG et MathML propres à MathPalette. */
import { describe, expect, it } from 'vitest';
import { getCatalogEntry } from '$lib/clavier/catalogue';
import { renderLatex, translateKatexError, validateLatex } from '$lib/clavier/katex';
import { checkLatexStructure, escapeLatexText, normalizeMathInput } from '$lib/clavier/saisie';
import { buildTemplate, defaultValues } from '$lib/clavier/modeles';
import type { TemplateDefinition } from '$lib/clavier/types';

function template(id: string): TemplateDefinition {
  const definition = getCatalogEntry(id)?.template;
  if (!definition) throw new Error(`modèle absent : ${id}`);
  return definition;
}

describe('modèles', () => {
  it('génère un angle avec chapeau couvrant les trois lettres', () => {
    expect(buildTemplate(template('geo.angle-hat'), { points: 'ABC' }).latex).toBe('\\widehat{ABC}');
    expect(buildTemplate(template('geo.angle-hat'), { points: 'MNP' }).latex).toBe('\\widehat{MNP}');
  });

  it('génère un segment et un vecteur', () => {
    expect(buildTemplate(template('geo.segment'), { points: 'AB' }).latex).toBe('\\overline{AB}');
    expect(buildTemplate(template('geo.vector'), { points: 'AB' }).latex).toBe('\\overrightarrow{AB}');
  });

  it('génère une fraction et une puissance', () => {
    expect(
      buildTemplate(template('alg.fraction'), {
        numerator: '3',
        denominator: '4'
      }).latex
    ).toBe('\\frac{3}{4}');
    expect(buildTemplate(template('alg.power'), { base: 'x', exponent: '2' }).latex).toBe('{x}^{2}');
  });

  it('gère l’indice facultatif de la racine', () => {
    expect(buildTemplate(template('alg.root'), { radicand: '5', index: '' }).latex).toBe('\\sqrt{5}');
    expect(buildTemplate(template('alg.root'), { radicand: '8', index: '3' }).latex).toBe('\\sqrt[3]{8}');
  });

  it('signale un champ vide sans casser le rendu', () => {
    const build = buildTemplate(template('alg.fraction'), {
      numerator: '',
      denominator: '4'
    });
    expect(build.ready).toBe(false);
    expect(build.missing).toEqual(['numerator']);
    expect(renderLatex(build.latex).ok).toBe(true);
  });

  it('isole une expression incorrecte dans son champ', () => {
    const build = buildTemplate(template('alg.fraction'), {
      numerator: 'x}{y',
      denominator: '4'
    });
    expect(build.ready).toBe(false);
    expect(build.errors[0]?.fieldId).toBe('numerator');
    expect(renderLatex(build.latex).ok).toBe(true);
  });

  it('refuse une injection de commande dans un champ', () => {
    const build = buildTemplate(template('alg.fraction'), {
      numerator: '\\href{https://x.test}{a}',
      denominator: '4'
    });
    expect(build.ready).toBe(false);
    expect(build.errors[0]?.message).toContain('href');
  });

  it('accepte les valeurs par défaut de la racine', () => {
    const definition = template('alg.root');
    expect(buildTemplate(definition, defaultValues(definition)).ready).toBe(true);
  });
});

describe('échappement', () => {
  it('neutralise tous les caractères spéciaux d’un champ texte', () => {
    expect(escapeLatexText('a_b')).toBe('a\\_b');
    expect(escapeLatexText('{x}')).toBe('\\{x\\}');
    expect(escapeLatexText('50%')).toBe('50\\%');
    expect(escapeLatexText('\\def')).toBe('\\backslash{}def');
  });

  it('reste rendu après échappement, y compris dans un modèle', () => {
    for (const value of ['a_b', '{x', '}', '%', '#', '$', '&', '^', '~', '\\', 'é', 'α', '\\href{x}{y}', '}\\def\\a{']) {
      const build = buildTemplate(template('geo.angle-hat'), { points: value });
      expect(build.ready, value).toBe(true);
      expect(renderLatex(build.latex).ok, value).toBe(true);
    }
  });

  it('normalise une saisie naturelle', () => {
    expect(normalizeMathInput('x <= 3')).toBe('x \\leq  3');
    expect(normalizeMathInput('2*x')).toBe('2\\times x');
    expect(normalizeMathInput('pi')).toBe('\\pi ');
    expect(normalizeMathInput('50%')).toBe('50\\%');
    expect(normalizeMathInput('\\frac{1}{2}')).toBe('\\frac{1}{2}');
    expect(normalizeMathInput('\\begin{cases}x\\end{cases}')).toBe('\\begin{cases}x\\end{cases}');
    expect(normalizeMathInput('sinus')).toBe('sinus');
  });

  it('un % ne peut pas transformer la suite de la formule en commentaire', () => {
    const build = buildTemplate(template('alg.fraction'), {
      numerator: '50%',
      denominator: '4'
    });
    expect(build.ready).toBe(true);
    expect(build.latex).toBe('\\frac{50\\%}{4}');
  });
});

describe('validation', () => {
  it('détecte les accolades déséquilibrées et les commandes interdites', () => {
    expect(checkLatexStructure('\\frac{1}{2')).toEqual({
      code: 'unbalanced-open'
    });
    expect(checkLatexStructure('x}')).toEqual({ code: 'unbalanced-close' });
    expect(checkLatexStructure('\\def\\a{b}')).toEqual({
      code: 'forbidden',
      command: 'def'
    });
    expect(checkLatexStructure('\\{x\\}')).toBeNull();
  });

  it('renvoie un message en français sur une erreur de formule', () => {
    const result = validateLatex('\\nimportequoi{x}');
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.error).toContain('\\nimportequoi');
    expect(validateLatex('x^^2').ok).toBe(false);
    expect(translateKatexError('quelque chose d’inattendu')).toContain('interprétée');
  });

  it('refuse les chaînes démesurées', () => {
    expect(validateLatex('x'.repeat(5000)).ok).toBe(false);
  });
});
