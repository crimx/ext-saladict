import { locale as _locale } from '../zh-CN/content'

export const locale: typeof _locale = {
  chooseLang: 'اختيار لغة أخرى',
  standalone: 'لوحة Saladict المستقلة',
  fetchLangList: 'جلب قائمة اللغات الكاملة',
  transContext: 'إعادة الترجمة',
  neverShow: 'عدم الإظهار مرة أخرى',
  fromSaladict: 'من لوحة Saladict',
  tip: {
    historyBack: 'سجل البحث السابق',
    historyNext: 'سجل البحث التالي',
    searchText: 'بحث عن النص',
    openOptions: 'فتح الإعدادات',
    addToNotebook: 'إضافة إلى دفتر الكلمات. انقر بالزر الأيمن لفتح الدفتر',
    openNotebook: 'فتح دفتر الكلمات',
    openHistory: 'فتح السجل',
    shareImg: 'مشاركة كصورة',
    pinPanel: 'تثبيت اللوحة',
    closePanel: 'إغلاق اللوحة',
    sidebar:
      'التبديل إلى وضع الشريط الجانبي. انقر بالزر الأيمن للانتقال إلى الجانب الأيمن.',
    focusPanel: 'تحصل اللوحة على التركيز عند البحث',
    unfocusPanel: 'لا تحصل اللوحة على التركيز عند البحث'
  },
  wordEditor: {
    title: 'إضافة إلى دفتر الكلمات',
    wordCardsTitle: 'نتائج أخرى من دفتر الكلمات',
    deleteConfirm: 'هل تريد الحذف من دفتر الكلمات؟',
    closeConfirm: 'لن يتم حفظ التغييرات. هل أنت متأكد من الإغلاق؟',
    chooseCtxTitle: 'اختيار النتائج المترجمة',
    ctxHelp:
      'احتفظ بالصيغة [:: xxx ::] وبالسطر --------------- إذا أردت أن يتولى Saladict اختيار الترجمة وإنشاء جدول Anki.'
  },
  machineTrans: {
    switch: 'تبديل اللغة',
    sl: 'اللغة المصدر',
    tl: 'اللغة الهدف',
    auto: 'اكتشاف اللغة تلقائيًا',
    stext: 'الأصل',
    showSl: 'إظهار المصدر',
    copySrc: 'نسخ المصدر',
    copyTrans: 'نسخ الترجمة',
    credential: {
      missing: 'يرجى إدخال {access token}.',
      invalid: 'رمز الوصول غير صالح. تحقّق من {access token}.',
      quota: 'تجاوز رمز الوصول الحصة المسموحة. تحقّق من {access token}.'
    },
    login: 'يرجى إدخال {access token}.',
    dictAccount: 'رمز الوصول'
  },
  manualVerification: {
    title: 'مطلوب التحقق اليدوي',
    message:
      'افتح صفحة القاموس الأصلية وأكمل التحقق البشري، ثم أعد البحث في Saladict.',
    openPage: 'فتح صفحة القاموس'
  },
  updateAnki: {
    title: 'التحديث إلى Anki',
    success: 'تم تحديث الكلمة في Anki بنجاح.',
    failed: 'تعذّر تحديث الكلمة في Anki.'
  }
}
