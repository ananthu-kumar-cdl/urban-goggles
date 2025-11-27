/**
 * Unit tests for glossary filtering functionality
 */

const { glossaryEntries, filterGlossaryEntries } = require('./glossary.js');

describe('filterGlossaryEntries', () => {
    test('returns all entries when query is empty', () => {
        const result = filterGlossaryEntries('');
        expect(result).toHaveLength(glossaryEntries.length);
        expect(result).toEqual(glossaryEntries);
    });

    test('returns all entries when query is only whitespace', () => {
        const result = filterGlossaryEntries('   ');
        expect(result).toHaveLength(glossaryEntries.length);
    });

    test('filters by term/title (case-insensitive)', () => {
        const result = filterGlossaryEntries('javascript');
        expect(result.length).toBeGreaterThan(0);
        expect(result.some(entry => entry.term.includes('JavaScript'))).toBe(true);
        
        // Test case-insensitive
        const resultUpper = filterGlossaryEntries('JAVASCRIPT');
        expect(resultUpper.length).toBeGreaterThan(0);
    });

    test('filters by tags/keywords (case-insensitive)', () => {
        const result = filterGlossaryEntries('frontend');
        expect(result.length).toBeGreaterThan(0);
        expect(result.some(entry => 
            entry.tags.some(tag => tag.toLowerCase().includes('frontend'))
        )).toBe(true);
        
        // Test case-insensitive
        const resultUpper = filterGlossaryEntries('FRONTEND');
        expect(resultUpper.length).toBeGreaterThan(0);
    });

    test('filters by description (case-insensitive)', () => {
        const result = filterGlossaryEntries('containerization');
        expect(result.length).toBeGreaterThan(0);
        expect(result.some(entry => 
            entry.description.toLowerCase().includes('containerization')
        )).toBe(true);
    });

    test('returns empty array when no matches found', () => {
        const result = filterGlossaryEntries('nonexistentterm12345');
        expect(result).toHaveLength(0);
        expect(result).toEqual([]);
    });

    test('handles partial matches correctly', () => {
        const result = filterGlossaryEntries('api');
        expect(result.length).toBeGreaterThan(0);
        // Should match "API" in term and "GraphQL" which has "API" in tags
        expect(result.some(entry => entry.term.includes('API'))).toBe(true);
    });

    test('trims whitespace from query', () => {
        const result1 = filterGlossaryEntries('  javascript  ');
        const result2 = filterGlossaryEntries('javascript');
        expect(result1).toEqual(result2);
    });
});

