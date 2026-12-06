import { newWord } from '@/_helpers/record-manager'
import {
  WORD_BACKUP_FORMAT,
  WORD_BACKUP_VERSION,
  serializeWordBackup,
  parseWordBackup
} from '@/_helpers/word-backup'

describe('word-backup', () => {
  it('serializes and round-trips a WordBackupFile', () => {
    const words = [
      newWord({
        date: 1700000000001,
        text: 'apple',
        context: 'I ate an apple.',
        title: 'Fruit',
        url: 'https://example.com',
        favicon: 'https://example.com/favicon.ico',
        trans: '苹果',
        note: 'noun'
      })
    ]

    const json = serializeWordBackup('notebook', words, 1700000000999)
    const raw = JSON.parse(json)
    expect(raw).toEqual({
      format: WORD_BACKUP_FORMAT,
      version: WORD_BACKUP_VERSION,
      area: 'notebook',
      exportedAt: 1700000000999,
      words
    })

    const parsed = parseWordBackup(json)
    expect(parsed).toEqual({
      words,
      invalidCount: 0,
      sourceArea: 'notebook'
    })
  })

  it('parses WebDAV NotebookFile shape', () => {
    const json = JSON.stringify({
      timestamp: 1700000000000,
      words: [
        {
          date: 1700000000010,
          text: 'banana',
          context: '',
          title: '',
          url: '',
          favicon: '',
          trans: '香蕉',
          note: ''
        }
      ]
    })

    const parsed = parseWordBackup(json)
    expect(parsed.invalidCount).toBe(0)
    expect(parsed.sourceArea).toBeUndefined()
    expect(parsed.words).toHaveLength(1)
    expect(parsed.words[0].text).toBe('banana')
    expect(parsed.words[0].date).toBe(1700000000010)
  })

  it('parses raw Word[] array and normalizes missing fields', () => {
    const json = JSON.stringify([
      {
        date: 1700000000020,
        text: 'cherry',
        trans: 123
      }
    ])

    const parsed = parseWordBackup(json)
    expect(parsed.invalidCount).toBe(0)
    expect(parsed.words).toEqual([
      {
        date: 1700000000020,
        text: 'cherry',
        context: '',
        title: '',
        url: '',
        favicon: '',
        trans: '',
        note: ''
      }
    ])
  })

  it('counts invalid items, fills missing dates, and deduplicates colliding dates', () => {
    const json = JSON.stringify([
      null,
      'not-an-object',
      [],
      { date: 1000, text: '   ' },
      { date: 1000, text: 'first' },
      { date: 1000, text: 'second' },
      { date: -5, text: 'third' },
      { text: 'fourth' }
    ])

    const parsed = parseWordBackup(json)
    expect(parsed.invalidCount).toBe(4)
    expect(parsed.words).toHaveLength(4)
    expect(parsed.words.map(w => w.text)).toEqual([
      'first',
      'second',
      'third',
      'fourth'
    ])
    expect(parsed.words[0].date).toBe(1000)
    expect(parsed.words[1].date).toBe(1001)
    expect(new Set(parsed.words.map(w => w.date)).size).toBe(4)
  })

  it('throws on malformed JSON or unsupported root structure', () => {
    expect(() => parseWordBackup('{bad json')).toThrow()
    expect(() => parseWordBackup('null')).toThrow('INVALID_FORMAT')
    expect(() => parseWordBackup('"string"')).toThrow('INVALID_FORMAT')
    expect(() => parseWordBackup('{"words": "not-array"}')).toThrow(
      'INVALID_FORMAT'
    )
  })
})
