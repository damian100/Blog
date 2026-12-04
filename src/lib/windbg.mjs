// WinDbg's prompt, symbol names and split 64-bit addresses are distinct from assembly.
export default {
  name: "windbg",
  scopeName: "source.windbg",
  patterns: [
    { match: String.raw`^\s*(?:(?:\d+:\s*)?kd|\d+:\d+(?::\w+)?)>`, name: "keyword.control.prompt" },
    { match: String.raw`^(?:Bugcheck code|Arguments)\b`, name: "variable.other.field" },
    { match: String.raw`\b[\w.-]+![\w?$@.]+`, name: "entity.name.function" },
    { match: "\\b[0-9a-fA-F]{8}`[0-9a-fA-F]{8}\\b", name: "constant.numeric" },
    { match: String.raw`\b(?:0x[0-9a-fA-F]+|[0-9a-fA-F]{8,16})\b`, name: "constant.numeric" },
    { match: String.raw`(?:[!.][a-zA-Z][\w.]*|\b(?:BUGCHECK_CODE|MODULE_NAME|IMAGE_NAME|SYMBOL_NAME)\b)`, name: "keyword.other" },
  ],
};
