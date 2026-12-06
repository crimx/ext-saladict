import { locale as _locale } from '../zh-CN/wordpage'

export const locale: typeof _locale = {
  title: {
    history: '沙拉查詞-查單字紀錄',
    notebook: '沙拉查詞-生字本'
  },

  localonly: '僅本機儲存',

  column: {
    add: '新增',
    date: '日期',
    edit: '編輯',
    note: '筆記',
    source: '來源',
    trans: '翻譯',
    word: '單字'
  },

  delete: {
    title: '刪除單字',
    all: '刪除所有單字',
    confirm: '，確認？',
    page: '刪除本頁單字',
    selected: '刪除選取單字'
  },

  export: {
    title: '匯出',
    all: '匯出所有單字',
    jsonAll: '匯出全部為 JSON 備份',
    jsonSelected: '匯出選取為 JSON 備份',
    description: '編寫產生的範本，描述每條記錄產生的樣子：',
    explain: '如何配合 ANKI 等工具',
    gencontent: '代表的內容',
    linebreak: {
      default: '保留換行',
      n: '換行替換為 \\n',
      br: '換行替換為 <br>',
      p: '換行替換為 <p>',
      space: '換行替換為空格'
    },
    page: '輸出本頁單字',
    placeholder: '預留位置',
    htmlescape: {
      title: '對筆記內容中的 HTML 字元進行轉義',
      text: '轉義 HTML'
    },
    selected: '輸出選中單字'
  },

  import: {
    title: '匯入',
    successTitle: '匯入完成',
    errorTitle: '匯入失敗',
    errorParse: '檔案解析失敗，請選擇有效的 Saladict JSON 備份檔案。',
    errorEmpty: '檔案中沒有可匯入的紀錄。',
    added: '新增 {{count}} 筆',
    skipped: '略過已存在 {{count}} 筆',
    invalid: '忽略無效紀錄 {{count}} 筆'
  },

  filterWord: {
    chs: '中文',
    eng: '英文',
    word: '單字',
    phrase: '片語和句子'
  },

  wordCount: {
    selected: '選中 {{count}} 個',
    selected_plural: '選中 {{count}} 個',
    total: '共 {{count}} 個',
    total_plural: '共 {{count}} 個'
  }
}
