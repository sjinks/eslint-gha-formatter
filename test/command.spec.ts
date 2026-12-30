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

        await test('omit the property separator when every property is undefined', () => {
            equal(issueCommand('error', { file: undefined, line: undefined }, 'msg'), `::error::msg${EOL}`);
        });

        await test('preserve zero and false while omitting nullish and empty values', () => {
            const properties = { file: undefined, line: 0, endLine: null, col: 0, title: '', flag: false };
            equal(issueCommand('warning', properties, 'msg'), `::warning line=0,col=0,flag=false::msg${EOL}`);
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
