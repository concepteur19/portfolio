// Gallery navigation wraps around in both directions.
export const nextIndex = (index: number, length: number) => (index + 1) % length;

export const previousIndex = (index: number, length: number) => (index - 1 + length) % length;
