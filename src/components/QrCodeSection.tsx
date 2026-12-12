import {useEffect, useState} from 'react';
import QRCode from 'qrcode';
import {Check, Copy, Download, MessageCircle, Printer, QrCode} from 'lucide-react';
import {ShopConfig, buildWhatsAppUrl} from '../data/shopData';
import {resolveDirectAppUrl} from '../utils/qrUrl';

interface QrCodeSectionProps {
  shopConfig: ShopConfig;
}

export function QrCodeSection({shopConfig}: QrCodeSectionProps) {
  const directAppUrl = resolveDirectAppUrl();
  const [targetUrl, setTargetUrl] = useState<string>(directAppUrl);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!targetUrl) return;
    let active = true;
    QRCode.toDataURL(targetUrl, {
      width: 520,
      margin: 4,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [targetUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in some embedded contexts
    }
  };

  const handleDownloadPoster = async () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement('canvas');
    const width = 760;
    const height = 980;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Outer frame
    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, width - 48, height - 48);

    // Shop title
    ctx.fillStyle = '#141416';
    ctx.font = 'bold 46px Vazirmatn, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(shopConfig.shopName, width / 2, 120);

    // Subtitle
    ctx.fillStyle = '#52525B';
    ctx.font = '24px Vazirmatn, sans-serif';
    ctx.fillText('سکان بکە بۆ بینینی کاڵا و نرخەکان', width / 2, 174);

    // Draw QR image
    const qrImg = new Image();
    qrImg.onload = () => {
      const qrSize = 480;
      ctx.drawImage(qrImg, (width - qrSize) / 2, 220, qrSize, qrSize);

      // Phone / WhatsApp line
      ctx.fillStyle = '#128C7E';
      ctx.font = 'bold 34px "IBM Plex Mono", monospace';
      ctx.fillText(shopConfig.phoneDisplay, width / 2, 780);

      ctx.fillStyle = '#71717A';
      ctx.font = '20px Vazirmatn, sans-serif';
      ctx.fillText(shopConfig.address, width / 2, 836);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '15px "IBM Plex Mono", monospace';
      ctx.fillText(targetUrl, width / 2, 900);

      const link = document.createElement('a');
      link.download = `qr-${shopConfig.shopName.replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    qrImg.src = qrDataUrl;
  };

  const whatsappUrl = buildWhatsAppUrl(
    shopConfig.whatsappNumber || shopConfig.phoneDisplay,
    `سڵاو ${shopConfig.shopName}`
  );

  return (
    <section id="qrcode" className="scroll-mt-20 bg-[#F7F7F5]">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Explanatory Copy + Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-3">
              <span className="text-xs font-mono text-zinc-400">05 · بارکۆدی تایبەتی دوکان</span>
              <h2 className="text-3xl font-bold tracking-tight text-[#141416] [text-wrap:balance]">
                بارکۆدی ڕاستەوخۆ بۆ سەر مێزی دوکان و کارتەکانت
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
                هەر کڕیارێک بە کامێرای مۆبایلەکەی ئەم بارکۆدە سکان بکات، یەکسەر دەچێتە ناو
                وێبسایتەکەت و دەتوانێت هەموو کەڤەر، دژە شکان، کێبڵ و بەشی چاککردنەوە ببینێت و
                لە واتسئەپ پەیوەندیت پێوە بکات.
              </p>
            </div>

            {/* Target URL Editor */}
            <div className="rounded-xl border border-zinc-200 bg-white p-4 space-y-2.5">
              <label
                htmlFor="qr-url-input"
                className="block text-xs font-medium text-zinc-500"
              >
                لینکی گشتی وێبسایت (ئەو ناونیشانەی بارکۆدەکە دەیباتە سەری)
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="qr-url-input"
                  type="url"
                  dir="ltr"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  className="h-10 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-800 focus:border-[#128C7E] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#128C7E]" />
                      <span>کۆپی کرا</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>کۆپیکردن</span>
                    </>
                  )}
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTargetUrl(directAppUrl)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    targetUrl === directAppUrl
                      ? 'border-[#128C7E] bg-[#128C7E]/10 text-[#0E7468]'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  لینکی ڕاستەوخۆی وێبسایت
                </button>
              </div>
              <p className="text-xs leading-relaxed text-zinc-500">
                تێبینی: ئەم بارکۆدە ڕاستەوخۆ دەچێتە سەر وێبسایتەکە. بۆ ئەوەی کڕیاران لە مۆبایلەوە
                بەبێ داواکردنی ئیمەیڵ وێبسایتەکە ببینن، لە سەرەوە دوگمەی{' '}
                <strong className="text-zinc-700">Share</strong> یان{' '}
                <strong className="text-zinc-700">Deploy</strong> بخە سەر دۆخی گشتی (Public).
              </p>
            </div>

            {/* Download & Print Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPoster}
                disabled={!qrDataUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#141416] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>داگرتنی بارکۆد (PNG)</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#141416] transition-colors hover:bg-zinc-50"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>چاپکردن (Print)</span>
              </button>
            </div>
          </div>

          {/* Printable Countertop QR Card */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div
              id="qr-print-card"
              className="w-full max-w-[360px] rounded-2xl border border-zinc-200 bg-white p-7 text-center shadow-[0_18px_40px_-24px_rgba(20,20,22,0.2)]"
            >
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-[#141416]">{shopConfig.shopName}</h3>
                <p className="text-xs text-zinc-500">سکان بکە بۆ بینینی کاڵا و نرخەکان</p>
              </div>

              <div className="my-6 flex items-center justify-center rounded-xl border border-zinc-100 bg-white p-4">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`بارکۆدی ${shopConfig.shopName}`}
                    className="h-52 w-52 object-contain"
                  />
                ) : (
                  <div className="flex h-52 w-52 flex-col items-center justify-center gap-2 text-zinc-400">
                    <QrCode className="h-12 w-12" />
                    <span className="text-xs">بارکۆد ئامادە دەکرێت...</span>
                  </div>
                )}
              </div>

              <div className="space-y-2 border-t border-zinc-100 pt-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#128C7E] hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span dir="ltr" className="font-mono tabular-nums">
                    {shopConfig.phoneDisplay}
                  </span>
                </a>
                <p className="text-xs text-zinc-500">{shopConfig.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
