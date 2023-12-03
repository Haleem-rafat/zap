export function parseVisibilityRuleSet(visibilityRuleSet: string): {
  idStack: string[];
  ruleStack: string[];
} {
  const regex = /\{([a-z0-9]{24})\}\s(notempty|=\s[\da-zA-Z]+)(?:\sand\s)?/g;

  const isId = (id: string): boolean => new RegExp('^[0-9a-f]{24}$').test(id?.toString() ?? '');

  const idStack = [];
  const ruleStack = [];

  let matches: RegExpExecArray | null;
  while ((matches = regex.exec(visibilityRuleSet)) !== null) {
    const [, id, rule] = matches;

    if (isId(id)) {
      idStack.push(id);
      ruleStack.push(rule);
    }
  }

  return {
    idStack,
    ruleStack,
  };
}
