import * as vscode from 'vscode';

interface LanguageConfig {
  command: (filePath: string, dir: string) => string;
  name: string;
}

const LANGUAGES: Record<string, LanguageConfig> = {
  // ── Python ──────────────────────────────────────────────
  python: {
    name: 'Python',
    command: (f) => `python -u "${f}"`,
  },

  // ── JavaScript / TypeScript ─────────────────────────────
  javascript: {
    name: 'JavaScript',
    command: (f) => `node "${f}"`,
  },
  typescript: {
    name: 'TypeScript',
    command: (f) => `npx ts-node "${f}"`,
  },
  javascriptreact: {
    name: 'JSX',
    command: (f) => `node "${f}"`,
  },
  typescriptreact: {
    name: 'TSX',
    command: (f) => `npx ts-node "${f}"`,
  },

  // ── Java ────────────────────────────────────────────────
  java: {
    name: 'Java',
    command: (f, dir) => `javac "${f}" ; java -cp "${dir}" "${getClassName(f)}"`,
  },

  // ── C / C++ / C# ───────────────────────────────────────
  c: {
    name: 'C',
    command: (f, dir) => {
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `gcc "${f}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },
  cpp: {
    name: 'C++',
    command: (f, dir) => {
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `g++ "${f}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },
  csharp: {
    name: 'C#',
    command: (f) => `dotnet run "${f}"`,
  },

  // ── Go ──────────────────────────────────────────────────
  go: {
    name: 'Go',
    command: (f) => `go run "${f}"`,
  },

  // ── Rust ────────────────────────────────────────────────
  rust: {
    name: 'Rust',
    command: (f, dir) => {
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `rustc "${f}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },

  // ── Ruby ────────────────────────────────────────────────
  ruby: {
    name: 'Ruby',
    command: (f) => `ruby "${f}"`,
  },

  // ── PHP ─────────────────────────────────────────────────
  php: {
    name: 'PHP',
    command: (f) => `php "${f}"`,
  },

  // ── Swift ───────────────────────────────────────────────
  swift: {
    name: 'Swift',
    command: (f) => `swift "${f}"`,
  },

  // ── Kotlin ──────────────────────────────────────────────
  kotlin: {
    name: 'Kotlin',
    command: (f) => `kotlin "${f}"`,
  },

  // ── R ───────────────────────────────────────────────────
  r: {
    name: 'R',
    command: (f) => `Rscript "${f}"`,
  },

  // ── Scala ───────────────────────────────────────────────
  scala: {
    name: 'Scala',
    command: (f) => `scala "${f}"`,
  },

  // ── Haskell ─────────────────────────────────────────────
  haskell: {
    name: 'Haskell',
    command: (f) => `runhaskell "${f}"`,
  },

  // ── Perl ────────────────────────────────────────────────
  perl: {
    name: 'Perl',
    command: (f) => `perl "${f}"`,
  },

  // ── Lua ─────────────────────────────────────────────────
  lua: {
    name: 'Lua',
    command: (f) => `lua "${f}"`,
  },

  // ── Dart ────────────────────────────────────────────────
  dart: {
    name: 'Dart',
    command: (f) => `dart run "${f}"`,
  },

  // ── Elixir ──────────────────────────────────────────────
  elixir: {
    name: 'Elixir',
    command: (f) => `elixir "${f}"`,
  },

  // ── Erlang ──────────────────────────────────────────────
  erlang: {
    name: 'Erlang',
    command: (f) => `escript "${f}"`,
  },

  // ── Julia ───────────────────────────────────────────────
  julia: {
    name: 'Julia',
    command: (f) => `julia "${f}"`,
  },

  // ── MATLAB-like ─────────────────────────────────────────
  matlab: {
    name: 'MATLAB',
    command: (f) => `matlab -batch "run('${f}')"`,
  },

  // ── Shell / Bash ────────────────────────────────────────
  shellscript: {
    name: 'Shell Script',
    command: (f) => `bash "${f}"`,
  },
  bash: {
    name: 'Bash',
    command: (f) => `bash "${f}"`,
  },
  powershell: {
    name: 'PowerShell',
    command: (f) => `powershell -ExecutionPolicy Bypass -File "${f}"`,
  },
  batch: {
    name: 'Batch',
    command: (f) => `"${f}"`,
  },

  // ── SQL ─────────────────────────────────────────────────
  sql: {
    name: 'SQL',
    command: (f) => `mysql -u root < "${f}"`,
  },

  // ── HTML (open in browser) ──────────────────────────────
  html: {
    name: 'HTML',
    command: (f) => {
      if (process.platform === 'win32') { return `start "" "${f}"`; }
      if (process.platform === 'darwin') { return `open "${f}"`; }
      return `xdg-open "${f}"`;
    },
  },

  // ── CSS / SCSS / Less (open preview) ────────────────────
  css: {
    name: 'CSS',
    command: (f) => {
      if (process.platform === 'win32') { return `start "" "${f}"`; }
      if (process.platform === 'darwin') { return `open "${f}"`; }
      return `xdg-open "${f}"`;
    },
  },
  scss: {
    name: 'SCSS',
    command: (f) => `sass "${f}" ; echo "Compiled successfully"`,
  },
  less: {
    name: 'Less',
    command: (f) => `lessc "${f}" ; echo "Compiled successfully"`,
  },

  // ── Vue / Svelte ────────────────────────────────────────
  vue: {
    name: 'Vue',
    command: (f) => `npx vue-cli-service serve "${f}"`,
  },
  svelte: {
    name: 'Svelte',
    command: (f) => `npx svelte-check "${f}"`,
  },

  // ── Docker ──────────────────────────────────────────────
  dockerfile: {
    name: 'Dockerfile',
    command: (_f, dir) => `docker build -t app "${dir}"`,
  },

  // ── Make / CMake ────────────────────────────────────────
  makefile: {
    name: 'Makefile',
    command: (_f, dir) => `make -C "${dir}"`,
  },
  cmake: {
    name: 'CMake',
    command: (_f, dir) => `cmake -S "${dir}" -B "${dir}/build" ; cmake --build "${dir}/build"`,
  },

  // ── Fortran ─────────────────────────────────────────────
  fortran: {
    name: 'Fortran',
    command: (f, dir) => {
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `gfortran "${f}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },

  // ── Pascal ──────────────────────────────────────────────
  pascal: {
    name: 'Pascal',
    command: (f, dir) => {
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `fpc "${f}" -o"${dir}/${out}" ; "${dir}/${out}"`;
    },
  },

  // ── Assembly (NASM) ────────────────────────────────────
  assembly: {
    name: 'Assembly',
    command: (f, dir) => {
      const obj = process.platform === 'win32' ? 'a.obj' : 'a.o';
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `nasm -f elf64 "${f}" -o "${dir}/${obj}" ; ld "${dir}/${obj}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },
  nasm: {
    name: 'NASM',
    command: (f, dir) => {
      const obj = process.platform === 'win32' ? 'a.obj' : 'a.o';
      const out = process.platform === 'win32' ? 'a.exe' : 'a.out';
      return `nasm -f elf64 "${f}" -o "${dir}/${obj}" ; ld "${dir}/${obj}" -o "${dir}/${out}" ; "${dir}/${out}"`;
    },
  },

  // ── V language ──────────────────────────────────────────
  v: {
    name: 'V',
    command: (f) => `v run "${f}"`,
  },

  // ── Nim ─────────────────────────────────────────────────
  nim: {
    name: 'Nim',
    command: (f) => `nim r "${f}"`,
  },

  // ── Zig ─────────────────────────────────────────────────
  zig: {
    name: 'Zig',
    command: (f) => `zig run "${f}"`,
  },

  // ── Odin ────────────────────────────────────────────────
  odin: {
    name: 'Odin',
    command: (f, dir) => `odin run "${f}" -out:"${dir}/app"`,
  },

  // ── Crystal ─────────────────────────────────────────────
  crystal: {
    name: 'Crystal',
    command: (f) => `crystal run "${f}"`,
  },

  // ── Groovy ──────────────────────────────────────────────
  groovy: {
    name: 'Groovy',
    command: (f) => `groovy "${f}"`,
  },

  // ── JSON (validate) ────────────────────────────────────
  json: {
    name: 'JSON',
    command: (f) => `node -e "JSON.parse(require('fs').readFileSync('${f}','utf8'));console.log('Valid JSON')"`,
  },

  // ── YAML (validate) ────────────────────────────────────
  yaml: {
    name: 'YAML',
    command: (f) => `node -e "const y=require('js-yaml');const fs=require('fs');y.load(fs.readFileSync('${f}','utf8'));console.log('Valid YAML')"`,
  },
};

function getClassName(filePath: string): string {
  const base = filePath.replace(/\\/g, '/').split('/').pop() || '';
  return base.replace(/\.(java|kt|scala)$/, '');
}

function getLanguageConfig(document: vscode.TextDocument): LanguageConfig | null {
  const langId = document.languageId.toLowerCase();
  return LANGUAGES[langId] || null;
}

function getDir(filePath: string): string {
  return filePath.replace(/\\/g, '/').split('/').slice(0, -1).join('/');
}

const TERMINAL_NAME = 'Lightning Runner';

function getTerminal(): vscode.Terminal {
  const active = vscode.window.activeTerminal;
  if (active) {
    return active;
  }

  // After a window reload, a restored terminal can be present in
  // vscode.window.terminals while activeTerminal is still undefined.
  // Prefer our own restored terminal, then fall back to any existing one
  // so we don't create an unnecessary terminal tab.
  const named = vscode.window.terminals.find((t) => t.name === TERMINAL_NAME);
  if (named) {
    return named;
  }

  const existing = vscode.window.terminals[0];
  if (existing) {
    return existing;
  }

  return vscode.window.createTerminal(TERMINAL_NAME);
}

function shouldClearTerminalBeforeRun(): boolean {
  return vscode.workspace
    .getConfiguration('codeplayer')
    .get<boolean>('clearTerminalBeforeRun', false);
}

function isPowerShellTerminal(terminal: vscode.Terminal): boolean {
  const options = terminal.creationOptions;
  const shellPath = 'shellPath' in options ? options.shellPath : undefined;
  const shell = shellPath || vscode.env.shell;
  return /(?:^|[\\/])(?:pwsh|powershell)(?:\.exe)?$/i.test(shell);
}

async function clearTerminal(terminal: vscode.Terminal): Promise<void> {
  await vscode.commands.executeCommand('workbench.action.terminal.clear');

  // VS Code's clear does not notify PowerShell/PSReadLine about the new
  // cursor position, so the next command can be drawn at the old location.
  // Ctrl+L makes PSReadLine redraw and resync before we send the command.
  if (isPowerShellTerminal(terminal)) {
    await vscode.commands.executeCommand(
      'workbench.action.terminal.sendSequence',
      { text: '\u000c' }
    );
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}

async function runFile(): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showInformationMessage('Lightning Runner: No active file.');
    return;
  }

  const document = editor.document;
  const config = getLanguageConfig(document);

  if (!config) {
    vscode.window.showInformationMessage(
      `Lightning Runner: Unsupported language "${document.languageId}".`
    );
    return;
  }

  const filePath = document.fileName;
  const dir = getDir(filePath);

  if (document.isDirty) {
    await document.save();
  }

  const cmd = config.command(filePath, dir);
  const terminal = getTerminal();
  terminal.show(true);

  // workbench.action.terminal.clear targets the active terminal, so show it
  // first and clear right before sending the run command.
  if (shouldClearTerminalBeforeRun()) {
    await clearTerminal(terminal);
  }

  terminal.sendText(cmd, true);
}

export function activate(context: vscode.ExtensionContext): void {
  const runCmd = vscode.commands.registerCommand('codeplayer.run', runFile);
  context.subscriptions.push(runCmd);

  // Update context key so the play button only appears for supported files
  const updateContext = () => {
    const editor = vscode.window.activeTextEditor;
    if (editor && getLanguageConfig(editor.document)) {
      vscode.commands.executeCommand('setContext', 'codeplayer:supported', true);
    } else {
      vscode.commands.executeCommand('setContext', 'codeplayer:supported', false);
    }
  };

  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor(updateContext)
  );
  updateContext();
}

export function deactivate(): void {}
