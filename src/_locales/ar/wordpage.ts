import { locale as _locale } from '../zh-CN/wordpage'

export const locale: typeof _locale = {
  title: {
    history: 'سجل البحث في Saladict',
    notebook: 'دفتر الكلمات في Saladict'
  },

  localonly: 'محلي فقط',

  column: {
    add: 'إضافة',
    date: 'التاريخ',
    edit: 'تعديل',
    note: 'ملاحظة',
    source: 'المصدر',
    trans: 'الترجمة',
    word: 'الكلمة'
  },

  delete: {
    title: 'حذف',
    all: 'حذف الكل',
    confirm: '. هل تريد التأكيد؟',
    page: 'حذف الصفحة',
    selected: 'حذف المحدد'
  },

  export: {
    title: 'تصدير',
    all: 'تصدير الكل',
    jsonAll: 'تصدير الكل كنسخة احتياطية بصيغة JSON',
    jsonSelected: 'تصدير المحدد كنسخة احتياطية بصيغة JSON',
    description: 'صف بنية كل سجل: ',
    explain: 'كيفية التصدير إلى ANKI وأدوات أخرى',
    gencontent: 'المحتوى المُنشأ',
    linebreak: {
      default: 'الإبقاء على فواصل الأسطر الافتراضية',
      n: 'استبدال فواصل الأسطر بـ \\n',
      br: 'استبدال فواصل الأسطر بـ <br>',
      p: 'استبدال فواصل الأسطر بـ <p>',
      space: 'استبدال فواصل الأسطر بمسافة'
    },
    page: 'تصدير الصفحة',
    placeholder: 'العنصر النائب',
    htmlescape: {
      title: 'ترميز محارف HTML في الملاحظات',
      text: 'ترميز HTML'
    },
    selected: 'تصدير المحدد'
  },

  import: {
    title: 'استيراد',
    successTitle: 'اكتمل الاستيراد',
    errorTitle: 'تعذّر الاستيراد',
    errorParse:
      'تعذّر تحليل الملف. يرجى اختيار ملف نسخة احتياطية صالح بصيغة JSON من Saladict.',
    errorEmpty: 'لم يُعثر على سجلات صالحة للاستيراد.',
    added: 'تمت الإضافة: {{count}}',
    skipped: 'تم التخطي (موجود مسبقًا): {{count}}',
    invalid: 'سجلات غير صالحة تم تجاهلها: {{count}}'
  },

  filterWord: {
    chs: 'الصينية',
    eng: 'الإنجليزية',
    word: 'كلمة',
    phrase: 'عبارة'
  },

  wordCount: {
    selected: 'المحدد: {{count}}',
    selected_plural: 'المحدد: {{count}}',
    total: 'الإجمالي: {{count}}',
    total_plural: 'الإجمالي: {{count}}'
  }
}
