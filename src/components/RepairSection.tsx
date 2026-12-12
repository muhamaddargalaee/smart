import {useState} from 'react';
import {MessageCircle, Wrench} from 'lucide-react';
import {
  REPAIR_IMAGE_URL,
  REPAIR_SERVICES,
  ShopConfig,
  buildWhatsAppUrl,
} from '../data/shopData';

interface RepairSectionProps {
  shopConfig: ShopConfig;
}

export function RepairSection({shopConfig}: RepairSectionProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(REPAIR_SERVICES[0].id);
  const [deviceModel, setDeviceModel] = useState('');
  const [imgError, setImgError] = useState(false);

  const selectedService =
    REPAIR_SERVICES.find((s) => s.id === selectedServiceId) ?? REPAIR_SERVICES[0];

  const bookingMessage = `سڵاو ${shopConfig.shopName}، دەمەوێت مۆبایلەکەم چاک بکەمەوە:\n• خزمەتگوزاری: ${selectedService.title}\n• جۆری مۆبایل: ${
    deviceModel.trim() || 'دیاری نەکراوە'
  }`;

  const whatsappRepairUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    bookingMessage
  );

  const directPhoneWhatsApp = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}، پرسیارم هەبوو دەربارەی چاککردنەوەی مۆبایل.`
  );

  return (
    <section
      id="repair"
      className="scroll-mt-20 border-y border-zinc-800 bg-[#121316] text-zinc-100"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20">
        {/* Top Split: Editorial Overview + Studio Workbench Photo */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div className="space-y-4">
              <span className="text-xs font-mono text-zinc-400">04 · بەشی چاککردنەوە</span>
              <h2 className="max-w-xl text-3xl font-bold leading-snug tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                چاککردنەوەی مۆبایل بە وردی، خێرایی و گەرەنتی
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                گۆڕینی شاشە، پاتری، جێی شەحن و ڕێکخستنی هەژماری فەرمی Apple ID و Gmail بە
                ئامێری پێشکەوتوو و پارچەی ئەسڵی ئەنجام دەدرێت.
              </p>
            </div>

            {/* Quick Interactive Repair Booking Box */}
            <div className="rounded-2xl border border-zinc-800 bg-[#181A1F] p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-white">
                داواکردنی خزمەتگوزاری لە ڕێگەی واتسئەپ
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="repair-service-select"
                    className="mb-1.5 block text-xs text-zinc-400"
                  >
                    جۆری خزمەتگوزاری
                  </label>
                  <select
                    id="repair-service-select"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="h-11 w-full rounded-lg border border-zinc-700 bg-[#121316] px-3 text-sm text-white focus:border-[#25D366] focus:outline-none"
                  >
                    {REPAIR_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="repair-device-input"
                    className="mb-1.5 block text-xs text-zinc-400"
                  >
                    جۆری مۆبایلەکەت
                  </label>
                  <input
                    id="repair-device-input"
                    type="text"
                    value={deviceModel}
                    onChange={(e) => setDeviceModel(e.target.value)}
                    placeholder="نموونە: iPhone 15 Pro"
                    className="h-11 w-full rounded-lg border border-zinc-700 bg-[#121316] px-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#25D366] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={whatsappRepairUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#128C7E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0E7468] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>ناردن بۆ واتسئەپ</span>
                </a>

                <a
                  href={directPhoneWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="font-mono text-sm font-medium text-zinc-300 tabular-nums underline underline-offset-4 hover:text-white"
                >
                  {shopConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Studio Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-zinc-800 bg-[#181A1F]">
              {!imgError ? (
                <img
                  src={REPAIR_IMAGE_URL}
                  alt="بەشی چاککردنەوەی پڕۆفیشناڵی مۆبایل"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center text-zinc-400">
                  <Wrench className="h-10 w-10" strokeWidth={1.5} />
                  <p className="text-sm font-semibold text-zinc-200">
                    بەشی چاککردنەوەی مۆبایل
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs text-zinc-200">
                <span>پشکنینی بێ‌بەرامبەر پێش چاککردنەوە</span>
                <span className="font-mono">True Tone · Waterproof Seal</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Repair Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REPAIR_SERVICES.map((service) => {
            const serviceWaUrl = buildWhatsAppUrl(
              shopConfig.whatsappNumber || shopConfig.phoneDisplay,
              `سڵاو ${shopConfig.shopName}، پرسیاری نرخ و کاتی خزمەتگوزاری (${service.title})م هەیە.`
            );

            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#181A1F] p-5 transition-colors hover:border-zinc-700"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-mono">{service.indexLabel}</span>
                    <span className="tabular-nums">{service.duration}</span>
                  </div>

                  <h3 className="text-lg font-semibold leading-snug text-white">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-zinc-800 pt-4">
                  <div className="flex flex-col gap-1 text-xs text-zinc-400">
                    <span>{service.warranty}</span>
                    <span className="font-mono text-[11px] text-zinc-500" dir="ltr">
                      {service.supportedDevices}
                    </span>
                  </div>

                  <a
                    href={serviceWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-[#128C7E] hover:bg-[#128C7E]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>پرسیاری نرخ لە واتسئەپ</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
