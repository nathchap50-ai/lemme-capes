import { describe, expect, it } from 'vitest';
import { decouperFiche } from './fiche';

const fiche = `Introduction.

## Définition

Une suite est…

## Exemples et contre-exemples

- un exemple

## Énoncé

Pour tout $n$…

\`\`\`python
## pas un titre
\`\`\`

## Erreurs classiques

- une erreur

## À l'oral

Dire ceci.`;

describe('decouperFiche', () => {
  it('garde définition et énoncé, replie exemples, erreurs et oral dans l’ordre', () => {
    const d = decouperFiche(fiche);
    expect(d.essentiel).toContain('## Définition');
    expect(d.essentiel).toContain('## Énoncé');
    expect(d.essentiel).toContain('Introduction.');
    expect(d.essentiel).toContain('## pas un titre');
    expect(d.essentiel).not.toContain('un exemple');
    expect(d.complements.map((c) => c.titre)).toEqual(['Exemples et contre-exemples', 'Erreurs classiques', "À l'oral"]);
    expect(d.complements[2].corps).toBe('Dire ceci.');
  });

  it('laisse entière une fiche faite seulement de compléments', () => {
    const corps = '## Exemples\n\nRien d’autre.';
    expect(decouperFiche(corps)).toEqual({ essentiel: corps, complements: [] });
  });
});
