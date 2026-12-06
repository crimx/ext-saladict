import { Word, DBArea } from '@/_helpers/record-manager'
import { Message } from '@/typings/message'
import { getDB } from './core'

export async function saveWord({
  area,
  word
}: Message<'SAVE_WORD'>['payload']) {
  const db = await getDB()
  return db[area].put(word)
}

export async function saveWords({
  area,
  words
}: {
  area: DBArea
  words: Word[]
}) {
  if (process.env.DEBUG) {
    if (words.length !== new Set(words.map(w => w.date)).size) {
      console.error('save Words: duplicate records')
    }
  }
  const db = await getDB()
  return db[area].bulkPut(words)
}

export async function replaceWords({
  area,
  words
}: {
  area: DBArea
  words: Word[]
}) {
  const db = await getDB()
  return db.transaction('rw', db[area], async () => {
    await db[area].clear()
    if (words.length > 0) {
      await db[area].bulkPut(words)
    }
  })
}

export async function importWords({
  area,
  words,
  mode = 'merge'
}: {
  area: DBArea
  words: Word[]
  mode?: 'merge' | 'replace'
}): Promise<{
  added: number
  skipped: number
  total: number
  addedWords: Word[]
}> {
  const db = await getDB()
  return db.transaction('rw', db[area], async () => {
    if (mode === 'replace') {
      await db[area].clear()
      if (words.length > 0) {
        await db[area].bulkPut(words)
      }
      return {
        added: words.length,
        skipped: 0,
        total: words.length,
        addedWords: words
      }
    }

    const existingKeys = await db[area].toCollection().primaryKeys()
    const existingDates = new Set<number>(existingKeys as number[])
    const addedWords: Word[] = []

    for (const word of words) {
      if (!existingDates.has(word.date)) {
        existingDates.add(word.date)
        addedWords.push(word)
      }
    }

    if (addedWords.length > 0) {
      await db[area].bulkPut(addedWords)
    }

    return {
      added: addedWords.length,
      skipped: words.length - addedWords.length,
      total: words.length,
      addedWords
    }
  })
}

export async function deleteWords({
  area,
  dates
}: Message<'DELETE_WORDS'>['payload']) {
  const db = await getDB()
  return Array.isArray(dates) ? db[area].bulkDelete(dates) : db[area].clear()
}
