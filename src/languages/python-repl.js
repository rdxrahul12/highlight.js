/*
Language: Python REPL
Requires: python.js
Author: Josh Goebel <hello@joshgoebel.com>
Category: common
*/

export default function(hljs) {
  const { regex } = hljs;
  const INPUT_LINE = {
    // Consume one separator space outside Python, or accept a bare prompt.
    begin: [regex.either(/^>>>/, /^\.\.\./), / |(?=$)/],
    beginScope: { 1: "meta.prompt" },
    end: /$/,
    subLanguage: "python"
  };

  return {
    aliases: ["pycon"],
    contains: [INPUT_LINE]
  };
}
