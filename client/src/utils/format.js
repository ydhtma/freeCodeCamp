import { inspect } from 'util/util';

export function format(x) {
  return formatValue(x, false, new Set());
}

function formatValue(x, nested, seen) {
  // we're trying to mimic console.log, so we avoid wrapping top-level
  // strings in quotes. Strings inside a Set or Map are quoted, as
  // console.log does, so that e.g. new Set(['a,b']) is not read as
  // two entries.
  if (typeof x === 'string') return nested ? inspect(x) : x;
  else if (x instanceof Set) {
    if (seen.has(x)) return '[Circular]';
    seen.add(x);
    const entries = Array.from(x, value => formatValue(value, true, seen));
    seen.delete(x);
    return `Set(${x.size}) {${entries.join(', ')}}`;
  } else if (x instanceof Map) {
    if (seen.has(x)) return '[Circular]';
    seen.add(x);
    const entries = Array.from(
      x.entries(),
      ([k, v]) =>
        `${formatValue(k, true, seen)} => ${formatValue(v, true, seen)}`
    );
    seen.delete(x);
    return `Map(${x.size}) {${entries.join(', ')}}`;
  } else if (typeof x === 'bigint') {
    return x.toString() + 'n';
  } else if (typeof x === 'symbol') {
    return x.toString();
  }
  return inspect(x);
}
