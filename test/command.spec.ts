import { equal } from 'node:assert/strict';
import { EOL } from 'node:os';
import { describe, test } from 'node:test';
import { issueCommand } from '../src/command';

void describe('command', async () => {
    await describe('issueCommand', async () => {
        await test('without properties, with message', () => {
            const command = 'group';
            const message = 'ESLint Annotations';
            const expected = `::${command}::${message}${EOL}`;
            const actual = issueCommand(command, {}, message);
            equal(actual, expected);
        });

        await test('without properties and message', () => {
            const input = 'endgroup';
            const expected = `::${input}::${EOL}`;
            const actual = issueCommand(input);
            equal(actual, expected);
        });

        await test('keep the Toolkit separator when all supplied properties are omitted', () => {
            equal(issueCommand('error', { line: undefined }, 'msg'), `::error ::msg${EOL}`);
        });

        await test('omit falsy properties alongside a truthy property', () => {
            const properties = { file: 'src.ts', line: 0, endLine: null, title: '', flag: false };
            equal(issueCommand('warning', properties, 'msg'), `::warning file=src.ts::msg${EOL}`);
        });

        await test('omit inherited enumerable properties', () => {
            const properties = { file: 'src.ts' };
            Object.setPrototypeOf(properties, { inherited: 'ignored' });
            equal(issueCommand('warning', properties, 'msg'), `::warning file=src.ts::msg${EOL}`);
        });

        await test('use the Toolkit fallback for an empty command name', () => {
            equal(issueCommand('', {}, 'msg'), `::missing.command::msg${EOL}`);
        });

        await test('JSON-serialize non-string properties and messages before escaping', () => {
            const properties = { data: ['a', 'b'] };
            equal(
                issueCommand('warning', properties, { ratio: '100%' }),
                `::warning data=["a"%2C"b"]::{"ratio":"100%25"}${EOL}`,
            );
        });

        await test('serialize a null message as empty', () => {
            equal(issueCommand('warning', {}, null), `::warning::${EOL}`);
        });

        await test('ignore empty properties', () => {
            const command = 'warning';
            const message = 'Unexpected console statement.';
            const properties = { title: '', file: 'eslint-gha-formatter/src/index.ts', line: 36, col: 9 };
            const expected = `::${command} file=${properties.file},line=${properties.line},col=${properties.col}::${message}${EOL}`;
            const actual = issueCommand(command, properties, message);
            equal(actual, expected);
        });
    });
});
