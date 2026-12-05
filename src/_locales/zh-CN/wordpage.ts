export const locale = {
  title: {
    history: '沙拉查词-查词记录',
    notebook: '沙拉查词-生词本'
  },

  localonly: '仅本地保存',

  column: {
    add: '添加',
    date: '日期',
    edit: '编辑',
    note: '笔记',
    source: '来源',
    trans: '翻译',
    word: '单词'
  },

  delete: {
    title: '删除单词',
    all: '删除所有单词',
    confirm: '，确定？',
    page: '删除本页单词',
    selected: '删除选中单词'
  },

  export: {
    title: '导出',
    all: '导出所有单词',
    jsonAll: '导出全部为 JSON 备份',
    jsonSelected: '导出选中为 JSON 备份',
    description: '编写生成模板，描述每条记录生成的样子：',
    explain: '如何配合 ANKI 等工具',
    gencontent: '代表的内容',
    linebreak: {
      default: '保留换行',
      n: '换行替换为 \\n',
      br: '换行替换为 <br>',
      p: '换行替换为 <p>',
      space: '换行替换为空格'
    },
    page: '导出本页单词',
    placeholder: '替换符',
    htmlescape: {
      title: '对笔记内容中的 HTML 字符进行转义',
      text: '转义 HTML'
    },
    selected: '导出选中单词'
  },

  import: {
    title: '导入',
    successTitle: '导入完成',
    errorTitle: '导入失败',
    errorParse: '文件解析失败，请选择有效的 Saladict JSON 备份文件。',
    errorEmpty: '文件中没有可导入的记录。',
    added: '新增 {{count}} 条',
    skipped: '跳过已存在 {{count}} 条',
    invalid: '忽略无效记录 {{count}} 条'
  },

  filterWord: {
    chs: '中文',
    eng: '英文',
    word: '单词',
    phrase: '词组和句子'
  },

  wordCount: {
    selected: '已选 {{count}} 项',
    selected_plural: '已选 {{count}} 项',
    total: '共 {{count}} 项',
    total_plural: '共 {{count}} 项'
  }
}
