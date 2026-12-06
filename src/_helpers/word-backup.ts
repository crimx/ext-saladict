import { DBArea, newWord, Word } from '@/_helpers/record-manager'

export const WORD_BACKUP_FORMAT = 'saladict-words'
export const WORD_BACKUP_VERSION = 1

export interface WordBackupFile {
  format: typeof WORD_BACKUP_FORMAT
  version: number
  area: DBArea
  exportedAt: number
  words: Word[]
}

export interface ParseWordBackupResult {
  words: Word[]
  invalidCount: number
  sourceArea?: DBArea
}

export function serializeWordBackup(
  area: DBArea,
  words: ReadonlyArray<Word>,
  exportedAt = Date.now()
): string {
  const payload: WordBackupFile = {
    format: WORD_BACKUP_FORMAT,
    version: WORD_BACKUP_VERSION,
    area,
    exportedAt,
    words: words.map(word => newWord(word))
  }
  return JSON.stringify(payload, null, 2)
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function normalizeString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

export function parseWordBackup(rawText: string): ParseWordBackupResult {
  const parsed: unknown = JSON.parse(rawText)

  let rawWords: unknown[]
  let sourceArea: DBArea | undefined

  if (Array.isArray(parsed)) {
    rawWords = parsed
  } else if (isPlainObject(parsed) && Array.isArray(parsed.words)) {
    rawWords = parsed.words
    if (parsed.area === 'notebook' || parsed.area === 'history') {
      sourceArea = parsed.area
    }
  } else {
    throw new Error('INVALID_FORMAT')
  }

  const words: Word[] = []
  const usedDates = new Set<number>()
  let invalidCount = 0
  let fallbackDate = Date.now()

  for (const item of rawWords) {
    if (
      !isPlainObject(item) ||
      typeof item.text !== 'string' ||
      item.text.trim().length === 0
    ) {
      invalidCount += 1
      continue
    }

    let date =
      typeof item.date === 'number' &&
      Number.isFinite(item.date) &&
      item.date > 0
        ? Math.trunc(item.date)
        : fallbackDate++

    while (usedDates.has(date)) {
      date += 1
    }
    usedDates.add(date)

    words.push(
      newWord({
        date,
        text: item.text,
        context: normalizeString(item.context),
        title: normalizeString(item.title),
        url: normalizeString(item.url),
        favicon: normalizeString(item.favicon),
        trans: normalizeString(item.trans),
        note: normalizeString(item.note)
      })
    )
  }

  return {
    words,
    invalidCount,
    sourceArea
  }
}
