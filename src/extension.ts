import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const adhkar: string[] = [
    "سبحان الله وبحمده",
    "سبحان الله العظيم",
    "لا إله إلا الله",
    "الحمد لله",
    "لا حول ولا قوة إلا بالله",
    "أستغفر الله وأتوب إليه",
    "اللهم صل وسلم على نبينا محمد",
  ];

  const showThikr = () => {
    const randomIndex = Math.floor(Math.random() * adhkar.length);
    const message = adhkar[randomIndex];
    vscode.window.showInformationMessage(`تذكير: ${message}`);
  };

  const interval = setInterval(showThikr, 60000);

  context.subscriptions.push({
    dispose: () => clearInterval(interval),
  });

  showThikr();
}
