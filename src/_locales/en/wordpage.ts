import { locale as _locale } from '../zh-CN/wordpage'

export const locale: typeof _locale = {
  title: {
    history: 'Saladict Search History',
    notebook: 'Saladict Notebook'
  },

  localonly: 'local only',

  column: {
    add: 'Add',
    date: 'Date',
    edit: 'Edit',
    note: 'Note',
    source: 'Source',
    trans: 'Translation',
    word: 'Word'
  },

  delete: {
    title: 'Delete',
    all: 'Delete all',
    confirm: '. Confirm?',
    page: 'Delete page',
    selected: 'Delete selected'
  },

  export: {
    title: 'Export',
    all: 'Export all',
    jsonAll: 'Export all as JSON backup',
    jsonSelected: 'Export selected as JSON backup',
    description: 'Describe the shape of each record: ',
    explain: 'How to export to ANKI and other tools',
    gencontent: 'Generated Content',
    linebreak: {
      default: 'Keep default linebreaks',
      n: 'replace linebreaks with \\n',
      br: 'replace linebreaks with <br>',
      p: 'replace linebreaks with <p>',
      space: 'replace linebreaks with space'
    },
    page: 'Export page',
    placeholder: 'Placeholder',
    htmlescape: {
      title: 'Escape HTML characters in notes',
      text: 'Escape HTML'
    },
    selected: 'Export selected'
  },

  import: {
    title: 'Import',
    successTitle: 'Import Complete',
    errorTitle: 'Import Failed',
    errorParse:
      'Failed to parse file. Please select a valid Saladict JSON backup file.',
    errorEmpty: 'No valid records found to import.',
    added: 'Added: {{count}}',
    skipped: 'Skipped (already exists): {{count}}',
    invalid: 'Ignored invalid records: {{count}}'
  },

  filterWord: {
    chs: 'Chinese',
    eng: 'English',
    word: 'Word',
    phrase: 'Phrase'
  },

  wordCount: {
    selected: '{{count}} item selected',
    selected_plural: '{{count}} item selected',
    total: '{{count}} item total',
    total_plural: '{{count}} item total'
  }
}
