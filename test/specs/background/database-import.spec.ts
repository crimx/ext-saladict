import { newWord, Word } from '@/_helpers/record-manager'

const mockStores = {
  notebook: new Map<number, Word>(),
  history: new Map<number, Word>()
}

function mockMakeTable(area: 'notebook' | 'history') {
  return {
    toCollection: () => ({
      primaryKeys: async () => Array.from(mockStores[area].keys())
    }),
    clear: async () => {
      mockStores[area].clear()
    },
    bulkPut: async (words: Word[]) => {
      words.forEach(w => mockStores[area].set(w.date, w))
    },
    put: async (word: Word) => {
      mockStores[area].set(word.date, word)
    },
    bulkDelete: async (dates: number[]) => {
      dates.forEach(d => mockStores[area].delete(d))
    }
  }
}

const mockSyncServiceUpload = jest.fn()

jest.mock('@/background/database/core', () => ({
  getDB: jest.fn(async () => ({
    notebook: mockMakeTable('notebook'),
    history: mockMakeTable('history'),
    transaction: (_mode: string, _table: any, cb: () => Promise<any>) => cb()
  }))
}))

jest.mock('@/background/sync-manager', () => ({
  syncServiceUpload: (...args: any[]) => mockSyncServiceUpload(...args)
}))

import { importWords as writeImportWords } from '@/background/database/write'
import { importWords } from '@/background/database'

describe('database importWords', () => {
  beforeEach(() => {
    mockStores.notebook.clear()
    mockStores.history.clear()
    mockSyncServiceUpload.mockClear()
  })

  it('skips existing date keys and inserts only new records in merge mode', async () => {
    const existing = newWord({ date: 100, text: 'old', note: 'keep-local' })
    mockStores.notebook.set(existing.date, existing)

    const incoming = [
      newWord({ date: 100, text: 'old-overwritten', note: 'from-file' }),
      newWord({ date: 200, text: 'new-1' }),
      newWord({ date: 300, text: 'new-2' })
    ]

    const result = await writeImportWords({
      area: 'notebook',
      words: incoming,
      mode: 'merge'
    })

    expect(result.added).toBe(2)
    expect(result.skipped).toBe(1)
    expect(result.total).toBe(3)
    expect(result.addedWords.map(w => w.date)).toEqual([200, 300])
    expect(mockStores.notebook.get(100)?.note).toBe('keep-local')
    expect(mockStores.notebook.get(200)?.text).toBe('new-1')
    expect(mockStores.notebook.get(300)?.text).toBe('new-2')
  })

  it('clears and replaces all records in replace mode', async () => {
    mockStores.notebook.set(100, newWord({ date: 100, text: 'old' }))

    const incoming = [newWord({ date: 200, text: 'replaced' })]
    const result = await writeImportWords({
      area: 'notebook',
      words: incoming,
      mode: 'replace'
    })

    expect(result.added).toBe(1)
    expect(result.skipped).toBe(0)
    expect(result.total).toBe(1)
    expect(mockStores.notebook.has(100)).toBe(false)
    expect(mockStores.notebook.get(200)?.text).toBe('replaced')
  })

  it('uploads only newly added words to sync services for notebook', async () => {
    mockStores.notebook.set(100, newWord({ date: 100, text: 'existing' }))

    const incoming = [
      newWord({ date: 100, text: 'existing' }),
      newWord({ date: 200, text: 'fresh' })
    ]

    const summary = await importWords({
      area: 'notebook',
      words: incoming,
      mode: 'merge'
    })

    expect(summary).toEqual({ added: 1, skipped: 1, total: 2 })
    expect(mockSyncServiceUpload).toHaveBeenCalledTimes(1)
    expect(mockSyncServiceUpload).toHaveBeenCalledWith({
      action: 'ADD',
      words: [expect.objectContaining({ date: 200, text: 'fresh' })]
    })
  })

  it('does not trigger syncServiceUpload for history or when added is 0', async () => {
    mockStores.notebook.set(100, newWord({ date: 100, text: 'existing' }))

    const notebookSummary = await importWords({
      area: 'notebook',
      words: [newWord({ date: 100, text: 'existing' })],
      mode: 'merge'
    })
    expect(notebookSummary).toEqual({ added: 0, skipped: 1, total: 1 })
    expect(mockSyncServiceUpload).not.toHaveBeenCalled()

    const historySummary = await importWords({
      area: 'history',
      words: [newWord({ date: 300, text: 'history-word' })],
      mode: 'merge'
    })
    expect(historySummary).toEqual({ added: 1, skipped: 0, total: 1 })
    expect(mockSyncServiceUpload).not.toHaveBeenCalled()
    expect(mockStores.history.get(300)?.text).toBe('history-word')
  })
})
