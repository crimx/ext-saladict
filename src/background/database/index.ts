export { isInNotebook, getWordsByText, getWords } from './read'
import { Message, MessageResponse } from '@/typings/message'
import {
  saveWord as _saveWord,
  saveWords as _saveWords,
  importWords as _importWords,
  deleteWords as _deleteWords
} from './write'
import { syncServiceUpload } from '../sync-manager'

// prevent circular dependencies

export const saveWord: typeof _saveWord = options => {
  if (options.area === 'notebook' && options.word) {
    syncServiceUpload({
      action: 'ADD',
      words: [options.word]
    })
  }
  return _saveWord(options)
}

export const saveWords: typeof _saveWords = options => {
  if (options.area === 'notebook' && options.words.length > 0) {
    syncServiceUpload({
      action: 'ADD',
      words: options.words
    })
  }
  return _saveWords(options)
}

export const importWords = async (
  options: Message<'IMPORT_WORDS'>['payload']
): Promise<MessageResponse<'IMPORT_WORDS'>> => {
  const { addedWords, ...summary } = await _importWords(options)
  if (options.area === 'notebook' && addedWords.length > 0) {
    syncServiceUpload({
      action: 'ADD',
      words: addedWords
    })
  }
  return summary
}

export const deleteWords: typeof _deleteWords = options => {
  if (options.area === 'notebook') {
    syncServiceUpload({
      action: 'DELETE',
      dates: options.dates
    })
  }
  return _deleteWords(options)
}
