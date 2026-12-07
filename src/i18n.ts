import * as vscode from 'vscode';

/** UI languages shipped with the extension. */
export type Language = 'en' | 'zh-cn';

/** Values accepted by `projectFileSearch.language`. */
export type LanguageSetting = 'auto' | Language;

const EN = {
    'view.title': 'File Search',
    'search.placeholder.plain': 'Search files by name',
    'search.placeholder.path': 'Search file and folder names',
    'search.placeholder.regex': 'Search files with a regular expression',
    'search.ariaLabel': 'Search files by name',
    'search.clear.title': 'Clear Search',
    'search.clear.aria': 'Clear search',
    'options.aria': 'Search options',
    'toggle.case.title': 'Match Case (Alt+C)',
    'toggle.case.aria': 'Match case',
    'toggle.regex.title': 'Use Regular Expression (Alt+R)',
    'toggle.regex.aria': 'Use regular expression',
    'toggle.path.title': 'Include Folder Names (Alt+P)',
    'toggle.path.aria': 'Include folder names',
    'results.aria': 'Search results',
    'welcome.title': 'Search files by name',
    'welcome.text': 'Type to filter every file in this workspace. File contents are never searched.',
    'welcome.tip.open': 'Open the selected file',
    'welcome.tip.openSide': 'Open to the side',
    'welcome.tip.matchCase': 'Match case',
    'welcome.tip.regex': 'Regular expression',
    'welcome.tip.matchPath': 'Search folder names too',
    'welcome.openSettings': 'Open settings',
    'menu.open': 'Open',
    'menu.openSide': 'Open to the Side',
    'menu.reveal': 'Reveal in Explorer',
    'menu.copyRelative': 'Copy Relative Path',
    'menu.copyAbsolute': 'Copy Absolute Path',
    'status.indexing': 'Indexing workspace files…',
    'status.indexingShort': 'Indexing…',
    'status.indexed.one': '1 file indexed',
    'status.indexed.many': '{count} files indexed',
    'status.noFiles': 'No files found in this workspace.',
    'status.invalidRegex': 'Invalid regular expression.',
    'status.noResults': 'No results',
    'status.firstResult.one': 'First 1 result',
    'status.firstResult.many': 'First {count} results',
    'status.result.one': '1 result',
    'status.result.many': '{count} results',
    'message.noMatchingFiles': 'No matching files.',
    'message.truncated': 'Showing the first {count} files. Refine the search to narrow the list.',
    'host.noWorkspace': 'File Search: open a folder before searching for files.',
    'host.openFailed': 'File Search: unable to open "{path}". {error}',
    'host.revealFailed': 'File Search: unable to reveal "{path}". {error}',
    'host.indexFailed':
        'File Search: failed to index workspace files. See the "File Search" output channel for details.',
} as const;

export type MessageKey = keyof typeof EN;
export type Strings = Record<MessageKey, string>;

const ZH_CN: Strings = {
    'view.title': '文件搜索',
    'search.placeholder.plain': '按文件名搜索',
    'search.placeholder.path': '搜索文件和文件夹名称',
    'search.placeholder.regex': '使用正则表达式搜索文件',
    'search.ariaLabel': '按文件名搜索文件',
    'search.clear.title': '清除搜索',
    'search.clear.aria': '清除搜索',
    'options.aria': '搜索选项',
    'toggle.case.title': '区分大小写 (Alt+C)',
    'toggle.case.aria': '区分大小写',
    'toggle.regex.title': '使用正则表达式 (Alt+R)',
    'toggle.regex.aria': '使用正则表达式',
    'toggle.path.title': '包含文件夹名称 (Alt+P)',
    'toggle.path.aria': '包含文件夹名称',
    'results.aria': '搜索结果',
    'welcome.title': '按文件名搜索',
    'welcome.text': '输入内容即可筛选此工作区中的全部文件，不会搜索文件内容。',
    'welcome.tip.open': '打开选中的文件',
    'welcome.tip.openSide': '在侧边打开',
    'welcome.tip.matchCase': '区分大小写',
    'welcome.tip.regex': '使用正则表达式',
    'welcome.tip.matchPath': '同时搜索文件夹名称',
    'welcome.openSettings': '打开设置',
    'menu.open': '打开',
    'menu.openSide': '在侧边打开',
    'menu.reveal': '在资源管理器中显示',
    'menu.copyRelative': '复制相对路径',
    'menu.copyAbsolute': '复制绝对路径',
    'status.indexing': '正在索引工作区文件…',
    'status.indexingShort': '正在索引…',
    'status.indexed.one': '已索引 {count} 个文件',
    'status.indexed.many': '已索引 {count} 个文件',
    'status.noFiles': '此工作区中未找到文件。',
    'status.invalidRegex': '正则表达式无效。',
    'status.noResults': '无结果',
    'status.firstResult.one': '前 1 个结果',
    'status.firstResult.many': '前 {count} 个结果',
    'status.result.one': '{count} 个结果',
    'status.result.many': '{count} 个结果',
    'message.noMatchingFiles': '没有匹配的文件。',
    'message.truncated': '仅显示前 {count} 个文件。请细化搜索条件以缩小范围。',
    'host.noWorkspace': 'File Search：请先打开一个文件夹，再搜索文件。',
    'host.openFailed': 'File Search：无法打开“{path}”。{error}',
    'host.revealFailed': 'File Search：无法在资源管理器中显示“{path}”。{error}',
    'host.indexFailed': 'File Search：索引工作区文件失败。详情请查看“File Search”输出通道。',
};

/** Returns the string table for a language. */
export function stringsFor(language: Language): Strings {
    return language === 'zh-cn' ? ZH_CN : EN;
}

/**
 * Resolves the configured value. `auto` follows the VS Code display language;
 * Chinese locales map to Simplified Chinese and everything else maps to English.
 */
export function resolveLanguage(setting: string | undefined): Language {
    const value = (setting ?? 'auto').toLowerCase();
    if (value === 'en') {
        return 'en';
    }
    if (value === 'zh-cn' || value === 'zh') {
        return 'zh-cn';
    }
    return (vscode.env.language || 'en').toLowerCase().startsWith('zh') ? 'zh-cn' : 'en';
}

/** Reads and resolves `projectFileSearch.language`. */
export function currentLanguage(): Language {
    const setting = vscode.workspace
        .getConfiguration('projectFileSearch')
        .get<string>('language', 'auto');
    return resolveLanguage(setting);
}

/** Formats a string in the configured language. */
export function t(key: MessageKey, values?: Record<string, string | number>): string {
    return format(stringsFor(currentLanguage())[key], values);
}

/** Formats a string in an explicit language. */
export function tFor(
    language: Language,
    key: MessageKey,
    values?: Record<string, string | number>,
): string {
    return format(stringsFor(language)[key], values);
}

function format(template: string, values?: Record<string, string | number>): string {
    if (!values) {
        return template;
    }
    return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match,
    );
}
