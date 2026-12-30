import { EOL } from 'node:os';
import { escapeData, escapeProperty } from './utils';

class Command {
    public constructor(
        private readonly command: string,
        private readonly properties: Record<string, unknown>,
        private readonly message: string,
    ) {}

    public toString(): string {
        let cmdStr = `::${this.command}`;
        const properties = Object.entries(this.properties)
            .filter(([, val]) => val !== undefined && val !== null && val !== '')
            .map(([key, val]) => `${key}=${escapeProperty(val)}`)
            .join(',');

        if (properties.length > 0) {
            cmdStr += ` ${properties}`;
        }

        cmdStr += `::${escapeData(this.message)}`;
        return cmdStr;
    }
}

export function issueCommand(command: string, properties: Record<string, unknown> = {}, message = ''): string {
    const cmd = new Command(command, properties, message);
    return cmd.toString() + EOL;
}
