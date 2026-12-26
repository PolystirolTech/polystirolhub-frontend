import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Run the actual TypeScript source without requiring a newer Node version.
const source = await readFile(new URL('../src/lib/theme/config.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, {
	compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const { isChristmasSeason } = await import(
	`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`
);

const cases = [
	[new Date(2026, 11, 17, 23, 59), false],
	[new Date(2026, 11, 18, 0, 0), true],
	[new Date(2026, 11, 26, 16, 0), true],
	[new Date(2026, 11, 31, 23, 59), true],
	[new Date(2027, 0, 1, 0, 0), true],
	[new Date(2027, 0, 8, 23, 59), true],
	[new Date(2027, 0, 9, 0, 0), false],
	[new Date(2027, 5, 15, 12, 0), false],
	[new Date(2027, 11, 18, 0, 0), true],
];

for (const [date, expected] of cases) {
	assert.equal(isChristmasSeason(date), expected, date.toString());
}

console.log(`Christmas season: ${cases.length} boundary cases passed.`);
