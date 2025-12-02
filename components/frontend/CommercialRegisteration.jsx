'use client'

// app/commercial-registration/page.tsx
const WHATSAPP_LINK = "https://wa.me/+966575270141"; // TODO: رقم الواتساب
const PHONE_NUMBER = "tel:+966575270141"; // TODO: رقم الجوال

export default function CommercialRegistrationPage() {
  return (
    <main
      className="min-h-screen bg-[#1a1a1a] text-white"
      dir="rtl"
      lang="ar"
    >
      {/* Hero Section */}
      <header className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden bg-gradient-to-br from-[#1a1a1a] via-[#242021] to-[#1a1a1a]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60 z-10" />
        <div className="relative z-20 flex flex-col items-center justify-center h-full text-white px-4">
          <div className="text-center space-y-6 max-w-4xl mx-auto mt-10">
            <h1 className="text-4xl md:text-8xl font-bold uppercase tracking-tight leading-none">
              السجل التجاري
              <span className="block text-xl md:text-3xl font-light mt-4 md:mt-6" style={{ color: '#ffd17a' }}>
                إصدار وتجديد خلال 24 ساعة
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-light tracking-wide uppercase">
              خدمات السجل التجاري المتكاملة
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12 lg:py-16">
        {/* Hero */}
        <header className="bg-[#242021] border border-gray-700 p-6 lg:p-10">
          <div className="space-y-4">
            <p className="text-sm font-semibold text-[#ffd17a]">
              إصدار وتجديد السجل التجاري
            </p>
            <h1 className="text-3xl font-extrabold leading-relaxed md:text-4xl">
              فتح سجل تجاري جديد خلال 24 ساعة
            </h1>
            <p className="max-w-xl text-sm md:text-base text-gray-300">
              نساعدك في استخراج أو تجديد السجل التجاري بسرعة وبدون تعقيد،
              مع متابعة كاملة لجميع المتطلبات الحكومية ودعم متواصل عبر
              الواتساب.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="bg-[#ffd17a] px-6 py-3 text-sm font-semibold text-black hover:opacity-90 transition"
              >
                استخراج السجل التجاري الآن
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="border border-[#ffd17a]/60 px-6 py-3 text-sm font-semibold text-[#ffd17a] hover:bg-[#ffd17a]/10 transition"
              >
                اتصل بنا للاستفسار
              </a>
            </div>
            <p className="text-xs text-gray-400">
              خدمة متاحة في جميع مناطق المملكة مع إمكانية الإنجاز في نفس اليوم
              بحسب استجابة المنصات الحكومية.
            </p>
          </div>
        </header>

        {/* Why us */}
        <section className="grid gap-6 bg-[#242021] border border-gray-700 p-6 lg:grid-cols-2 lg:p-10">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#ffd17a]">لماذا خدمة فتح السجل التجاري معنا؟</h2>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>• توفير الوقت والجهد في التعامل مع المنصات الحكومية</li>
              <li>• شرح واضح للرسوم والمتطلبات قبل البدء</li>
              <li>• متابعة دقيقة لكل خطوة حتى إصدار السجل</li>
              <li>• إمكانية تعديل السجل أو تجديده ضمن نفس الخدمة</li>
              <li>• دعم فوري عبر الواتساب للرد على استفساراتك</li>
            </ul>
          </div>

          <div className="space-y-4 border border-gray-700 bg-[#242021] p-5">
            <h3 className="text-base font-semibold text-[#ffd17a]">الخدمات المتاحة</h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>• إصدار سجل تجاري جديد للأفراد والشركات</li>
              <li>• تجديد السجل التجاري المنتهي أو القريب من الانتهاء</li>
              <li>• تعديلات السجل التجاري (اسم، نشاط، عنوان ...)</li>
              <li>• تحويل مؤسسة إلى شركة أو العكس</li>
              <li>• ربط السجل بالخدمات الحكومية الأخرى عند الحاجة</li>
            </ul>
          </div>
        </section>

        {/* Steps */}
        <section className="space-y-6 bg-[#242021] border border-gray-700 p-6 lg:p-10">
          <h2 className="text-xl font-bold text-[#ffd17a]">كيف تعمل الخدمة؟</h2>
          <ol className="grid gap-4 text-sm text-gray-200 md:grid-cols-4">
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 1</p>
              <p className="mt-2 font-semibold text-white">تواصل معنا</p>
              <p className="mt-1 text-xs text-gray-300">
                أرسل لنا عبر الواتساب نوع النشاط والمنطقة التي ترغب بالعمل فيها.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 2</p>
              <p className="mt-2 font-semibold text-white">مراجعة المتطلبات والرسوم</p>
              <p className="mt-1 text-xs text-gray-300">
                نشرح لك الرسوم الحكومية وخيارات الأنشطة ونساعدك في اختيار الأنسب.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 3</p>
              <p className="mt-2 font-semibold text-white">تنفيذ الطلب</p>
              <p className="mt-1 text-xs text-gray-300">
                نقوم بإدخال البيانات وإرسال الطلب عبر وزارة التجارة بالنيابة عنك.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 4</p>
              <p className="mt-2 font-semibold text-white">استلام السجل</p>
              <p className="mt-1 text-xs text-gray-300">
                تستلم السجل التجاري إلكترونياً وتكون جاهزاً لبدء نشاطك فوراً.
              </p>
            </li>
          </ol>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-200">
              لست متأكدًا من نوع السجل المناسب؟{" "}
              <span className="font-semibold text-[#ffd17a]">
                تواصل معنا وسنقترح عليك الخيار الأفضل.
              </span>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="bg-[#ffd17a] px-5 py-2 text-sm font-semibold text-black hover:opacity-90 transition"
            >
              اسأل خبير الآن عبر الواتساب
            </a>
          </div>
        </section>

        {/* FAQ / Extra reassurance */}
        <section className="space-y-4 bg-[#242021] border border-gray-700 p-6 lg:p-10">
          <h2 className="text-xl font-bold text-[#ffd17a]">أسئلة متكررة</h2>
          <div className="space-y-3 text-sm text-gray-200">
            <div className="border border-gray-700 bg-[#242021] p-4">
              <p className="font-semibold text-white">
                كم يستغرق وقت إصدار السجل التجاري؟
              </p>
              <p className="mt-1 text-xs text-gray-300">
                في أغلب الحالات يتم الإصدار خلال نفس اليوم أو خلال 24 ساعة،
                بشرط اكتمال البيانات وسرعة سداد الرسوم الحكومية.
              </p>
            </div>
            <div className="border border-gray-700 bg-[#242021] p-4">
              <p className="font-semibold text-white">هل يمكنكم مساعدتي في اختيار النشاط؟</p>
              <p className="mt-1 text-xs text-gray-300">
                نعم، نراجع معك خيارات الأنشطة ونرشح الأنسب لنوع مشروعك وخططك
                المستقبلية.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mb-10 bg-gradient-to-r from-[#ffd17a] to-[#f7d97a] p-6 text-black lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                جاهز لفتح أو تجديد سجلك التجاري؟
              </h2>
              <p className="mt-2 text-sm text-black/70">
                أرسل لنا تفاصيل نشاطك الآن، وسنخبرك بالرسوم والخطوات خلال دقائق
                عبر الواتساب.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="bg-black px-6 py-3 text-sm font-semibold text-[#ffd17a] hover:opacity-80 transition"
              >
                تواصل عبر الواتساب
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="border border-black px-6 py-3 text-sm font-semibold text-black hover:bg-black hover:text-[#ffd17a] transition"
              >
                اتصال هاتفي مباشر
              </a>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
