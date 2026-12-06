import React, { FC, useState, useEffect, useRef } from 'react'
import { Layout, Modal } from 'antd'
import { from } from 'rxjs'
import { switchMap, startWith, debounceTime } from 'rxjs/operators'
import { useObservable, useSubscription } from 'observable-hooks'
import {
  DBArea,
  getWords,
  Word,
  deleteWords,
  importWords
} from '@/_helpers/record-manager'
import { parseWordBackup, serializeWordBackup } from '@/_helpers/word-backup'
import { useTranslate } from '@/_helpers/i18n'
import { message } from '@/_helpers/browser-api'
import { DocumentTitle } from '@/components/DocumentTitle'
import { Header } from './Header'
import { WordTableProps, colSelectionWidth, WordTable } from './WordTable'
import { ExportModal, ExportModalTitle } from './ExportModal'

import './_style.scss'

const ITEMS_PER_PAGE = 200

type TableInfo = Pick<
  WordTableProps,
  'dataSource' | 'pagination' | 'rowSelection' | 'loading'
>

interface FetchWordsConfig {
  itemsPerPage?: number
  pageNum?: number
  filters: { [field: string]: (string | number)[] | null | undefined }
  sortField?: string | number | (string | number)[]
  sortOrder?: 'ascend' | 'descend' | false | null
  searchText: string
}

const initialFetchWordsConfig: Readonly<FetchWordsConfig> = {
  searchText: '',
  itemsPerPage: ITEMS_PER_PAGE,
  pageNum: 1,
  filters: {}
}

export interface WordPageProps {
  area: DBArea
}

export const WordPage: FC<WordPageProps> = props => {
  const { t } = useTranslate('wordpage')
  const [searchText, setSearchText] = useState('')
  const [selectedRows, setSelectedRows] = useState<Word[]>([])
  const [tableInfo, setTableInfo] = useState<TableInfo>(() => ({
    dataSource: [],
    pagination: {
      showSizeChanger: true,
      showQuickJumper: true,
      hideOnSinglePage: true,
      current: 1,
      pageSize: ITEMS_PER_PAGE,
      defaultPageSize: ITEMS_PER_PAGE,
      total: 0
    },
    rowSelection: {
      selectedRowKeys: [],
      columnWidth: colSelectionWidth,
      onChange: (selectedRowKeys, selectedRows) => {
        setTableInfo(lastInfo => ({
          ...lastInfo,
          rowSelection: {
            ...lastInfo.rowSelection,
            selectedRowKeys
          }
        }))
        setSelectedRows(selectedRows)
      }
    },
    loading: false
  }))

  const [exportModalTitle, setExportModalTitle] = useState<ExportModalTitle>('')
  const [exportModalWords, setExportModalWords] = useState<Word[]>([])
  const [importLoading, setImportLoading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [fetchWordsConfig, setFetchWordsConfig] = useState(
    initialFetchWordsConfig
  )
  const fetchWords = (config: Partial<FetchWordsConfig>) =>
    setFetchWordsConfig(lastConfig => ({
      ...lastConfig,
      ...config
    }))

  const fetchWords$ = useObservable<
    { total: number; words: Word[] } | null,
    [FetchWordsConfig]
  >(
    inputs$ =>
      inputs$.pipe(
        debounceTime(200),
        switchMap(([config]) =>
          from(
            getWords(props.area, config).catch(e => {
              console.error(e)
              return { total: 0, words: [] }
            })
          ).pipe(startWith(null))
        )
      ),
    [fetchWordsConfig]
  )

  useSubscription(fetchWords$, response => {
    setTableInfo(lastInfo => ({
      ...lastInfo,
      ...(response
        ? {
            pagination: {
              ...lastInfo.pagination,
              total: response.total
            },
            dataSource: response.words,
            loading: false
          }
        : { loading: true })
    }))
    setSelectedRows([])
  })

  useEffect(() => {
    const handler = (): void => {
      fetchWords({})
    }
    message.addListener('WORD_SAVED', handler)

    return () => message.removeListener('WORD_SAVED', handler)
  }, [])

  const readFileText = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve((reader.result as string) || '')
      reader.onerror = () => reject(reader.error || new Error('READ_ERROR'))
      reader.readAsText(file, 'utf-8')
    })

  const downloadJsonBackup = (area: DBArea, words: Word[]) => {
    const content = serializeWordBackup(area, words)
    const file = new Blob([content], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.style.display = 'none'
    a.href = url
    a.download = `saladict-${area}-${Date.now()}.json`
    // firefox
    a.target = '_blank'
    document.body.appendChild(a)
    a.click()
    window.setTimeout(() => {
      a.remove()
      URL.revokeObjectURL(url)
    }, 1000)
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.currentTarget.files?.[0]
    e.currentTarget.value = ''
    if (!file) {
      return
    }

    setImportLoading(true)
    try {
      const text = await readFileText(file)
      let parsed: ReturnType<typeof parseWordBackup>
      try {
        parsed = parseWordBackup(text)
      } catch (err) {
        Modal.error({
          title: t('import.errorTitle'),
          content: t('import.errorParse')
        })
        return
      }

      if (parsed.words.length === 0) {
        Modal.error({
          title: t('import.errorTitle'),
          content: t('import.errorEmpty')
        })
        return
      }

      const result = await importWords(props.area, parsed.words, 'merge')
      fetchWords({})

      Modal.success({
        title: t('import.successTitle'),
        content: (
          <div>
            <p style={{ marginBottom: 4 }}>
              {t('import.added', { count: result.added })}
            </p>
            <p style={{ marginBottom: parsed.invalidCount > 0 ? 4 : 0 }}>
              {t('import.skipped', { count: result.skipped })}
            </p>
            {parsed.invalidCount > 0 && (
              <p style={{ marginBottom: 0 }}>
                {t('import.invalid', { count: parsed.invalidCount })}
              </p>
            )}
          </div>
        )
      })
    } catch (err) {
      Modal.error({
        title: t('import.errorTitle'),
        content: t('import.errorParse')
      })
    } finally {
      setImportLoading(false)
    }
  }

  return (
    <Layout className="wordpage-Container">
      <DocumentTitle title={t(`title.${props.area}`)} />
      <input
        ref={fileInputRef}
        type="file"
        accept=".json,application/json"
        style={{ display: 'none' }}
        onChange={handleImportFile}
      />
      <Header
        t={t}
        area={props.area}
        searchText={searchText}
        totalCount={(tableInfo.pagination && tableInfo.pagination.total) || 0}
        selectedCount={selectedRows.length}
        importLoading={importLoading}
        onImport={() => {
          fileInputRef.current?.click()
        }}
        onSearchTextChanged={text => {
          setSearchText(text)
          fetchWords({ searchText: text })
        }}
        onExport={async ({ key }) => {
          if (key === 'json-all') {
            const { words } = await getWords(props.area, { filters: {} })
            downloadJsonBackup(props.area, words)
          } else if (key === 'json-selected') {
            downloadJsonBackup(props.area, selectedRows)
          } else if (key === 'all') {
            const { total, words } = await getWords(props.area, {
              ...fetchWordsConfig,
              itemsPerPage: undefined,
              pageNum: undefined
            })
            if (process.env.DEBUG) {
              console.assert(words.length === total, 'get all words')
            }
            setExportModalTitle(key)
            setExportModalWords(words)
          } else if (key === 'selected') {
            setExportModalTitle(key)
            setExportModalWords(selectedRows)
          } else if (key === 'page') {
            setExportModalTitle(key)
            setExportModalWords(tableInfo.dataSource || [])
          } else {
            setExportModalTitle('')
          }
        }}
        onDelete={key => {
          const keys =
            key === 'selected'
              ? tableInfo.rowSelection?.selectedRowKeys?.map(date =>
                  Number(date)
                )
              : key === 'page'
              ? tableInfo.dataSource?.map(({ date }) => date)
              : undefined
          deleteWords(props.area, keys).then(() => fetchWords({}))
        }}
      />
      <Layout.Content>
        <WordTable
          area={props.area}
          {...tableInfo}
          onChange={(pagination, filters, sorter) => {
            window.scrollTo(0, 0)

            setTableInfo(lastInfo => ({
              ...lastInfo,
              pagination: {
                ...lastInfo.pagination,
                current: pagination.current || 1
              }
            }))

            const realSorter = Array.isArray(sorter) ? sorter[0] : sorter

            fetchWords({
              itemsPerPage: pagination?.pageSize || ITEMS_PER_PAGE,
              pageNum: pagination?.current || 1,
              filters: filters,
              sortField: realSorter?.field,
              sortOrder: realSorter?.order,
              searchText
            })
          }}
        />
      </Layout.Content>
      <ExportModal
        title={exportModalTitle}
        rawWords={exportModalWords}
        onCancel={() => {
          setExportModalTitle('')
        }}
      />
    </Layout>
  )
}
