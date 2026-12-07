import * as vscode from 'vscode';
import { FileSearchViewProvider } from './FileSearchViewProvider';
import { t } from './i18n';
import { ProjectFileIndex } from './ProjectFileIndex';

export function activate(context: vscode.ExtensionContext): void {
    const index = new ProjectFileIndex();
    const provider = new FileSearchViewProvider(context.extensionUri, index, context);

    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(FileSearchViewProvider.viewType, provider, {
            webviewOptions: { retainContextWhenHidden: true },
        }),
        vscode.commands.registerCommand('projectFileSearch.search', () => {
            if (!vscode.workspace.workspaceFolders || vscode.workspace.workspaceFolders.length === 0) {
                void vscode.window.showInformationMessage(t('host.noWorkspace'));
                return;
            }
            void vscode.commands.executeCommand('projectFileSearch.filesView.focus');
            provider.focusInput();
        }),
        vscode.commands.registerCommand('projectFileSearch.refresh', () => {
            void index.rebuild();
        }),
        provider,
        index,
    );

    // The index starts on demand from the view; activation stays cheap.
}

export function deactivate(): void {
    // Nothing to clean up: every disposable is owned by the extension context.
}
