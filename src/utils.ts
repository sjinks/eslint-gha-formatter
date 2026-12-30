const map: Record<string, string> = {
    '\r': '%0D',
    '\n': '%0A',
    '%': '%25',
    ',': '%2C',
    ':': '%3A',
};

const replacer = (match: string): string => map[match]!;

function toCommandValue(value: unknown): string {
    if (value === null || value === undefined) {
        return '';
    }

    if (typeof value === 'string' || value instanceof String) {
        return value as string;
    }

    return JSON.stringify(value);
}

export const escapeData = (s: unknown): string => toCommandValue(s).replace(/[%\r\n]/gu, replacer);
export const escapeProperty = (s: unknown): string => toCommandValue(s).replace(/[%\r\n:,]/gu, replacer);
export const formatMessage = (message: string, ruleId: string | null | undefined): string =>
    ruleId ? `${message} (${ruleId})` : message;
