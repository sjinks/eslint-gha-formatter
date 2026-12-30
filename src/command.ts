import { EOL } from 'node:os';
import { escapeData, escapeProperty } from './utils';

class Command {
    public constructor(
        private readonly command: string,
        private readonly properties: Record<string, unknown>,
        private readonly message: unknown,
    ) {}

    public toString(): string {
        let cmdStr = `::${this.command || 'missing.command'}`;

        // The Toolkit emits the separator before filtering falsy values.
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition -- Keep the Toolkit guard for JavaScript callers.
        if (this.properties && Object.keys(this.properties).length > 0) {
            const properties: string[] = [];

            for (const key in this.properties) {
                // eslint-disable-next-line no-prototype-builtins -- Match the Toolkit's property lookup.
                if (this.properties.hasOwnProperty(key)) {
                    const value = this.properties[key];
                    if (value) {
                        properties.push(`${key}=${escapeProperty(value)}`);
                    }
                }
            }

            cmdStr += ` ${properties.join(',')}`;
        }

        cmdStr += `::${escapeData(this.message)}`;
        return cmdStr;
    }
}

export function issueCommand(command: string, properties: Record<string, unknown> = {}, message: unknown = ''): string {
    const cmd = new Command(command, properties, message);
    return cmd.toString() + EOL;
}
