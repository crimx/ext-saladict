import { locale as _locale } from './zh-CN'

export const locale: typeof _locale = {
  title: 'مزامنة الكلمات عبر WebDAV',
  error: {
    dir: 'مجلد "Saladict" على الخادم غير صالح.',
    download:
      'تعذّر التنزيل. تعذّر الاتصال بخادم WebDAV. إذا كان وكيل المتصفح مفعّلًا، يرجى تعديل القواعد لتجاوز خادم WebDAV.',
    internal: 'تعذّر حفظ الإعدادات.',
    missing: 'مجلد "Saladict" غير موجود على الخادم.',
    mkcol:
      'تعذّر إنشاء مجلد "Saladict" على الخادم. يرجى إنشاء المجلد يدويًا على الخادم.',
    network: 'خطأ في الشبكة. تعذّر الاتصال بالخادم.',
    parse: 'استجابة XML غير صالحة من الخادم.',
    unauthorized: 'بيانات الحساب غير صحيحة.'
  }
}
