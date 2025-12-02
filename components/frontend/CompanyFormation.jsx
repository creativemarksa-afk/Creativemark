'use client'

// app/company-formation-saudi/page.tsx
import Link from "next/link";

const WHATSAPP_LINK = "https://wa.me/+966575270141"; // TODO: رقم الواتساب
const PHONE_NUMBER = "tel:+966575270141"; // TODO: رقم الجوال

export default function CompanyFormationSaudiPage() {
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
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-8xl font-bold uppercase tracking-tight leading-none">
              تأسيس شركات في السعودية
              <span className="block text-xl md:text-3xl font-light mt-4 md:mt-6" style={{ color: '#ffd17a' }}>
                بكل سهولة وسرعة
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 font-light tracking-wide uppercase">
              خدمات تأسيس الشركات المتكاملة
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-14 lg:py-16">
        {/* Hero */}
        <header className="bg-[#242021] border border-gray-700 p-7 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffd17a]">
                خدمات تأسيس الشركات في السعودية
              </p>
              <h1 className="text-3xl font-bold leading-relaxed md:text-4xl">
                تأسيس شركات في السعودية بكل سهولة وسرعة
              </h1>
              <p className="max-w-2xl text-sm md:text-base text-gray-300">
                ننجز لك جميع إجراءات تأسيس الشركة من السجل التجاري وحتى
                التراخيص الحكومية، مع دعم كامل عبر الواتساب واستشارة مجانية
                قبل البدء.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#ffd17a] px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
                >
                  ابدأ شركتك الآن عبر الواتساب
                </a>
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="border border-[#ffd17a]/60 px-6 py-3 text-sm font-semibold text-[#ffd17a] transition hover:bg-[#ffd17a]/10"
                >
                  اتصل بنا الآن
                </a>
              </div>
              <p className="text-xs text-gray-400">
                استشارة أولية مجانية + شرح كامل للخطوات والتكاليف.
              </p>
            </div>

            {/* Small info card */}
            <div className="w-full max-w-sm border border-gray-700 bg-[#242021] px-6 py-7">
              <h2 className="mb-3 text-lg font-semibold text-[#ffd17a]">
                عرض خاص لتأسيس الشركات
              </h2>
              <ul className="mb-4 space-y-2 text-sm text-gray-200">
                <li>• إنهاء الإجراءات خلال أيام قليلة*</li>
                <li>• دعم كامل عبر الواتساب والهاتف</li>
                <li>• أسعار تنافسية وخطط مرنة حسب نوع النشاط</li>
              </ul>
              <p className="text-[11px] text-gray-400">
                * تعتمد مدة الإنجاز على نوع النشاط واستجابة الجهات الحكومية.
              </p>
            </div>
          </div>
        </header>

        {/* Why us */}
        <section className="grid gap-6 border border-gray-700 bg-[#242021] p-7 lg:grid-cols-2 lg:p-10">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-[#ffd17a]">
              لماذا تختار Creativemark؟
            </h2>
            <p className="text-sm text-gray-300">
              فريق متخصص في السوق السعودي يساعدك في تأسيس شركتك من الصفر حتى
              الانطلاق، مع فهم كامل للأنظمة والإجراءات الحكومية.
            </p>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>• خبرة في تأسيس الشركات داخل المملكة والخليج</li>
              <li>• سرعة عالية في إنجاز السجل التجاري والتراخيص</li>
              <li>• استشارة مجانية لتحديد أفضل نوع كيان لنشاطك</li>
              <li>• متابعة مستمرة بعد التأسيس لضمان الامتثال للأنظمة</li>
              <li>• دعم عبر الواتساب والهاتف طوال أيام الأسبوع</li>
            </ul>
          </div>

          <div className="space-y-4 border border-gray-700 bg-[#242021] p-6">
            <h3 className="text-base font-semibold text-[#ffd17a]">
              خدمات تأسيس الشركة التي نوفرها
            </h3>
            <ul className="space-y-2 text-sm text-gray-200">
              <li>• إصدار السجل التجاري</li>
              <li>• صياغة عقد التأسيس والقرارات الشركائية</li>
              <li>• فتح ملف زكاة وضريبة القيمة المضافة</li>
              <li>• التسجيل في التأمينات ومنصات الموارد البشرية</li>
              <li>• استخراج التراخيص البلدية والتصاريح اللازمة للنشاط</li>
              <li>• فتح الحساب البنكي التجاري</li>
            </ul>
          </div>
        </section>

        {/* Steps */}
        <section className="space-y-6 border border-gray-700 bg-[#242021] p-7 lg:p-10">
          <h2 className="text-xl font-bold text-[#ffd17a]">
            خطوات بسيطة لتأسيس شركتك
          </h2>
          <ol className="grid gap-4 text-sm text-gray-200 md:grid-cols-4">
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 1</p>
              <p className="mt-2 font-semibold text-white">تواصل معنا</p>
              <p className="mt-1 text-xs text-gray-300">
                تواصل عبر الواتساب أو الهاتف لشرح فكرتك ونوع النشاط المطلوب.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 2</p>
              <p className="mt-2 font-semibold text-white">تجهيز المتطلبات</p>
              <p className="mt-1 text-xs text-gray-300">
                نخبرك بالوثائق المطلوبة ونساعدك في تجهيزها بالشكل الصحيح.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 3</p>
              <p className="mt-2 font-semibold text-white">إنهاء الإجراءات</p>
              <p className="mt-1 text-xs text-gray-300">
                نقوم نيابة عنك بإتمام جميع الإجراءات عبر المنصات الحكومية.
              </p>
            </li>
            <li className="border border-gray-700 bg-[#242021] p-4">
              <p className="text-xs font-semibold text-[#ffd17a]">الخطوة 4</p>
              <p className="mt-2 font-semibold text-white">استلام السجل والترخيص</p>
              <p className="mt-1 text-xs text-gray-300">
                تستلم سجلك التجاري وترخيص نشاطك وتكون جاهزاً لبدء عملك.
              </p>
            </li>
          </ol>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-200">
              لست متأكدًا من أفضل نوع كيان؟{" "}
              <span className="font-semibold text-[#f5c64d]">
                احجز استشارة مجانية الآن.
              </span>
            </div>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="bg-[#ffd17a] px-5 py-2 text-sm font-semibold text-black transition hover:opacity-90"
            >
              استشارة مجانية عبر الواتساب
            </a>
          </div>
        </section>

        {/* Who it's for */}
        <section className="space-y-4 border border-gray-700 bg-[#242021] p-7 lg:p-10">
          <h2 className="text-xl font-bold text-[#ffd17a]">
            لمن تناسب خدمة تأسيس الشركات؟
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="border border-gray-700 bg-[#242021] p-4 text-sm text-gray-200">
              <p className="mb-1 font-semibold text-white">رواد الأعمال وأصحاب الأفكار</p>
              <p className="text-xs text-gray-300">
                إذا كنت تمتلك فكرة مشروع وتريد البدء بشكل قانوني ومنظم.
              </p>
            </div>
            <div className="border border-gray-700 bg-[#242021] p-4 text-sm text-gray-200">
              <p className="mb-1 font-semibold text-white">المستثمرون داخل وخارج المملكة</p>
              <p className="text-xs text-gray-300">
                للمستثمرين الراغبين في دخول السوق السعودي بثقة ووضوح.
              </p>
            </div>
            <div className="border border-gray-700 bg-[#242021] p-4 text-sm text-gray-200">
              <p className="mb-1 font-semibold text-white">الشركات القائمة التي تريد التوسع</p>
              <p className="text-xs text-gray-300">
                إذا كنت ترغب في فتح فرع جديد أو تغيير نوع الكيان القانوني.
              </p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mb-6 border border-[#ffd17a]/40 bg-gradient-to-r from-[#ffd17a] to-[#f7d97a] p-7 text-black lg:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                جاهز لتأسيس شركتك في السعودية؟
              </h2>
              <p className="mt-2 text-sm text-black/70">
                أرسل لنا رسالة عبر الواتساب الآن، وسنخبرك بالخطوات والتكلفة
                المتوقعة خلال دقائق.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="bg-black px-6 py-3 text-sm font-semibold text-[#ffd17a] transition hover:opacity-80"
              >
                تواصل عبر الواتساب
              </a>
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="border border-black px-6 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-[#ffd17a]"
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
