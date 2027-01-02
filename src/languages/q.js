/*
Language: Q
Description: Q is a vector-based functional paradigm programming language built into the kdb+ database.
             (K/Q/Kdb+ from Kx Systems)
Website: https://kx.com/connect-with-us/developers/
Category: enterprise, functional, database
*/

/** @type LanguageFn */
export default function(hljs) {
  // Keyword groups keyed by scope, each a plain array handed straight to
  // the compiler (no join/split round-trip). Order is preserved from the
  // original single-string form; word-based matching makes order inert.
  //
  // $pattern widens identifier matching to allow an optional backtick
  // prefix, so typed symbols like `long$ still tokenize as single words.
  const KEYWORDS = {
    $pattern: /(`?)[A-Za-z0-9_]+\b/,
    keyword: [
      'do',
      'while',
      'select',
      'delete',
      'by',
      'update',
      'from'
    ],
    built_in: [
      'neg',
      'not',
      'null',
      'string',
      'reciprocal',
      'floor',
      'ceiling',
      'signum',
      'mod',
      'xbar',
      'xlog',
      'and',
      'or',
      'each',
      'scan',
      'over',
      'prior',
      'mmu',
      'lsq',
      'inv',
      'md5',
      'ltime',
      'gtime',
      'count',
      'first',
      'var',
      'dev',
      'med',
      'cov',
      'cor',
      'all',
      'any',
      'rand',
      'sums',
      'prds',
      'mins',
      'maxs',
      'fills',
      'deltas',
      'ratios',
      'avgs',
      'differ',
      'prev',
      'next',
      'rank',
      'reverse',
      'iasc',
      'idesc',
      'asc',
      'desc',
      'msum',
      'mcount',
      'mavg',
      'mdev',
      'xrank',
      'mmin',
      'mmax',
      'xprev',
      'rotate',
      'distinct',
      'group',
      'where',
      'flip',
      'type',
      'key',
      'til',
      'get',
      'value',
      'attr',
      'cut',
      'set',
      'upsert',
      'raze',
      'union',
      'inter',
      'except',
      'cross',
      'sv',
      'vs',
      'sublist',
      'enlist',
      'read0',
      'read1',
      'hopen',
      'hclose',
      'hdel',
      'hsym',
      'hcount',
      'peach',
      'system',
      'ltrim',
      'rtrim',
      'trim',
      'lower',
      'upper',
      'ssr',
      'view',
      'tables',
      'views',
      'cols',
      'xcols',
      'keys',
      'xkey',
      'xcol',
      'xasc',
      'xdesc',
      'fkeys',
      'meta',
      'lj',
      'aj',
      'aj0',
      'ij',
      'pj',
      'asof',
      'uj',
      'ww',
      'wj',
      'wj1',
      'fby',
      'xgroup',
      'ungroup',
      'ej',
      'save',
      'load',
      'rsave',
      'rload',
      'show',
      'csv',
      'parse',
      'eval',
      'min',
      'max',
      'avg',
      'wavg',
      'wsum',
      'sin',
      'cos',
      'tan',
      'sum'
    ],
    type: [
      '`float',
      '`double',
      'int',
      '`timestamp',
      '`timespan',
      '`datetime',
      '`time',
      '`boolean',
      '`symbol',
      '`char',
      '`byte',
      '`short',
      '`long',
      '`real',
      '`month',
      '`date',
      '`minute',
      '`second',
      '`guid'
    ]
  };

  // Q numeric atoms can carry a type suffix (`1f`, `42j`, `-7h`). The standard
  // C_NUMBER mode stopped at the digits, leaving the suffix bare, so match the
  // suffixed atom whole.
  const DATE = {
    className: 'number',
    relevance: 0,
    variants: [
      // datetime / timestamp: 2020.01.01T12:34:56.789, 2020.01.01D12:34:56.789
      { begin: /-?\b\d{4}\.\d{2}\.\d{2}[DT]\d{2}:\d{2}:\d{2}(\.\d+)?(?![A-Za-z0-9])/ },
      // date: 2020.01.01
      { begin: /-?\b\d{4}\.\d{2}\.\d{2}(?![A-Za-z0-9])/ },
      // timespan: 0D12:34:56.000
      { begin: /-?\b0D\d{2}:\d{2}:\d{2}(\.\d+)?(?![A-Za-z0-9])/ }
    ]
  };

  const NUMBER = {
    className: 'number',
    relevance: 0,
    variants: [
      // hexadecimal integer: 0x1a
      { begin: /-?\b0[xX][0-9a-fA-F]+(?![A-Za-z0-9])/ },
      // null and infinity atoms, optionally typed: 0N, 0Nh, 0Ni, 0Np, 0W, -0W
      { begin: /-?\b0[NW][ghijefpmdzuntv]?(?![A-Za-z0-9])/ },
      // integer or float with optional exponent and type suffix:
      // 42, 1.5, 1e3, 42j, -7h, 1z (datetime), 1n (timespan), 1v (second)
      { begin: /-?\b\d+(\.\d*)?([eE][-+]?\d+)?[bhijefmdzuvtn]?(?![A-Za-z0-9])/ },
      // float with no integer part: .5, .5f
      { begin: /-?\.\d+([eE][-+]?\d+)?[bhijefmdzuvtn]?(?![A-Za-z0-9])/ }
    ]
  };

  // Boolean atoms (`0b`, `1b`) are literal keywords. Keep them ahead of
  // NUMBER so they highlight as literals rather than a number plus suffix.
  const BOOLEAN = {
    className: 'literal',
    relevance: 0,
    begin: /\b[01]b(?![A-Za-z0-9])/
  };

  return {
    name: 'Q',
    aliases: [
      'k',
      'kdb'
    ],
    keywords: KEYWORDS,
    contains: [
      hljs.modes.C_LINE_COMMENT,
      hljs.modes.DOUBLE_QUOTED_STRING,
      BOOLEAN,
      DATE,
      NUMBER
    ]
  };
}
