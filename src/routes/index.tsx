import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";
import { ZaloButton } from "@/components/site/ZaloButton";
import { IMAGES } from "@/components/site/images";
import {
  AUDIENCES,
  CAPABILITIES,
  CONTACT,
  PROCESS,
  PRODUCT_LINES,
  PROJECTS,
  STANDARDS,
  STATS,
  TRUST_STRIP,
} from "@/lib/site";
import { Button } from "@/components/ui/button";
import { WebSiteSchema, FAQSchema } from "@/components/seo/JsonLd";

const TITLE = "Nhà sản xuất tủ điện hạ thế & thang máng cáp | PTC Switchboard";
const DESC =
  "PTC sản xuất tủ điện hạ thế (MSB, MDB, DB, ATS, MCC, VSD) và thang máng cáp theo IEC 61439, ISO 9001:2015. Nhà máy ~ 3.000 m² tại TP.HCM, báo giá kỹ thuật theo SLD/BOQ.";

const FAQS = [
  {
    question: "PTC Switchboard là nhà sản xuất trực tiếp hay đơn vị lắp ráp?",
    answer:
      "PTC là nhà sản xuất: nhà máy ~ 3.000 m² tại Phường Linh Xuân, TP.HCM khép kín các công đoạn cơ khí vỏ tủ, sơn tĩnh điện, lắp ráp thanh cái và thiết bị, thử nghiệm trước khi xuất xưởng. Đội ngũ kỹ sư kế thừa hơn 10 năm kinh nghiệm của đội ngũ tiền thân Powertech.",
  },
  {
    question: "Nhà máy và trụ sở PTC nằm ở đâu?",
    answer:
      "Nhà máy sản xuất ~ 3.000 m²: Số 15, Đường 15, Phường Linh Xuân, TP.HCM. Trụ sở công ty: 3C Nguyễn Văn Quỳ, Phường Phú Thuận, TP.HCM. Tên pháp lý: Công ty Cổ phần Tủ bảng điện PTC, MST 0319324471.",
  },
  {
    question: "Tủ điện PTC sản xuất theo tiêu chuẩn nào? Có Routine Test không?",
    answer:
      "Tủ điện hạ thế PTC thiết kế và sản xuất theo IEC 61439-1 & 61439-2, ISO 9001:2015 và TCVN 7994-1:2009; thử nghiệm tham chiếu tại QUATEST 3. 100% tủ được Routine Test trước khi xuất xưởng và bàn giao kèm hồ sơ thử nghiệm, nghiệm thu.",
  },
  {
    question: "PTC có sản xuất thang máng cáp không?",
    answer:
      "Có. Thang cáp, khay cáp, máng cáp và phụ kiện được sản xuất trong cùng nhà máy với các lớp phủ mạ điện phân, tôn mạ kẽm và mạ kẽm nhúng nóng (HDG) theo yêu cầu môi trường dự án – đồng bộ quy cách và hồ sơ với phần tủ điện.",
  },
  {
    question: "PTC có nhận cải tạo, nâng cấp tủ điện tại nhà máy đang vận hành không?",
    answer:
      "Có. PTC nhận thi công cải tạo, đấu nối và chuyển tải tại nhà máy đang vận hành: khảo sát hiện trạng, lập phương án cắt điện từng phần và thi công theo khung thời gian thống nhất với chủ đầu tư để hạn chế ảnh hưởng sản xuất.",
  },
  {
    question: "Thời gian sản xuất và giao tủ khoảng bao lâu?",
    answer:
      "Tùy cấu hình, số lượng và mức độ tùy biến của từng đơn hàng. PTC thông báo tiến độ cụ thể trong báo giá, có thể giao theo đợt/block thi công và cập nhật trạng thái sản xuất từng tủ định kỳ cho tổng thầu.",
  },
  {
    question: "Cần gửi những gì để PTC báo giá tủ điện?",
    answer:
      "Bản vẽ SLD hoặc Shop Drawing, BOQ/danh mục thiết bị, và các yêu cầu chỉ định như Form cách ly, cấp IP, hãng thiết bị. Gửi qua Zalo, Hotline CSKH hoặc email – kỹ sư PTC sẽ bóc tách và phản hồi phương án kỹ thuật.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.tudienptc.vn/nha-may-tu-dien-ptc.jpg" },
      { property: "og:url", content: "https://www.tudienptc.vn/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.tudienptc.vn/nha-may-tu-dien-ptc.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/" }],
  }),
  component: Index,
});

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow ${light ? "text-steel-foreground/70" : "text-primary"}`}>{children}</p>
  );
}

function Index() {
  const [lead, ...rest] = PROJECTS.slice(0, 5);
  if (!lead) return null;

  return (
    <>
      <WebSiteSchema />
      <FAQSchema items={FAQS} />
      {/* 2. HERO */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="hairline-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div className="container-wide relative grid items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20 xl:py-24">
          <div className="rise-in max-w-2xl">
            <Eyebrow>{CONTACT.brand} — {CONTACT.slogan}</Eyebrow>
            <h1 className="mt-5 text-fluid-h2 leading-[1.08] font-bold text-ink sm:text-fluid-h1 lg:text-fluid-h1 tracking-tight text-balance">
              PTC sản xuất tủ điện hạ thế và thang máng cáp
              <span className="block text-primary">cho nhà máy, KCN và dự án công nghiệp</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-fluid-body leading-relaxed text-muted-foreground sm:text-fluid-lead">
              Thiết kế – sản xuất – thử nghiệm tại nhà máy ~ 3.000 m² ở TP.HCM theo IEC 61439-1 &amp; 2
              và ISO 9001:2015. Một đầu mối chịu trách nhiệm cả phần tủ và phần dẫn cáp, phối hợp
              bản vẽ, hồ sơ và tiến độ cùng tổng thầu M&amp;E, chủ đầu tư và EPC solar. Gửi bản vẽ
              hoặc BOQ – nhận báo giá kỹ thuật nhanh chóng từ chuyên gia PTC.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ZaloButton size="xl" label="Nhắn Zalo gửi bản vẽ" location="hero" className="w-full sm:w-auto" />
              <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
                <a href="#bao-gia">
                  Yêu cầu báo giá kỹ thuật <ArrowRight aria-hidden="true" />
                </a>
              </Button>
            </div>
            <a
              href={`tel:${CONTACT.hotlineRaw}`}
              className="mt-5 inline-flex items-center gap-2 text-fluid-small font-medium text-muted-foreground transition-colors hover:text-ink tech-value"
            >
              <Phone className="size-3.5 text-primary" aria-hidden="true" />
              <span>Gọi Hotline CSKH · {CONTACT.hotline}</span>
            </a>
          </div>

          <div className="rise-in relative">
            <div className="grid grid-cols-5 grid-rows-5 gap-3 rounded-lg overflow-hidden border border-border/70 lg:h-[30rem] shadow-2xs">
              <img
                src="/images/nha-may/nha-may-tu-dien-ptc-cong-chinh.webp"
                alt="Cổng chính nhà máy sản xuất tủ điện PTC Switchboard tại Linh Xuân, TP.HCM"
                width={1400}
                height={1000}
                loading="eager"
                fetchPriority="high"
                className="col-span-5 row-span-3 h-full w-full object-cover"
              />
              <img
                src="/images/nha-may/khu-vuc-gia-cong-nha-may-ptc.webp"
                alt="Khu vực gia công cơ khí với máy dập và cuộn tôn tại nhà máy PTC"
                loading="lazy"
                width={1408}
                height={1008}
                className="col-span-3 row-span-2 h-full w-full object-cover"
              />
              <img
                src="/images/nha-may/khach-hang-tham-quan-nha-may-ptc.webp"
                alt="Khách hàng tham quan nhà máy sản xuất tủ điện PTC"
                loading="lazy"
                width={1408}
                height={1008}
                className="col-span-2 row-span-2 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* trust strip */}
        <div className="border-t border-border bg-secondary/70">
          <ul className="container-wide grid divide-border sm:grid-cols-2 lg:grid-cols-5 lg:divide-x">
            {TRUST_STRIP.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 border-b border-border py-4 text-fluid-small font-medium text-ink sm:border-b-0 lg:justify-center lg:px-4 lg:text-center"
              >
                <span className="h-3 w-px shrink-0 bg-primary" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. SOCIAL PROOF / SỐ LIỆU */}
      <section className="border-b border-border">
        <div className="container-wide grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-24 items-center">
          <div>
            <Eyebrow>Năng lực nền tảng</Eyebrow>
            <h2 className="mt-4 max-w-md text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
              Hơn 10 năm đóng tủ bảng điện cho nhà máy và dự án FDI
            </h2>
            <p className="mt-4 max-w-md text-fluid-ui leading-relaxed text-muted-foreground">
              Cơ khí, sơn tĩnh điện, lắp ráp và thử nghiệm trên cùng một dây chuyền tại Linh Xuân,
              TP.HCM – đã phục vụ nhà máy sản xuất, khu công nghiệp và các dự án solar quy mô MWp.
            </p>
          </div>
          <dl className="grid grid-cols-2 rounded-lg border border-border overflow-hidden bg-card shadow-2xs">
            {STATS.map((s) => (
              <div key={s.label} className="border-b border-r border-border p-6 sm:p-7 md:p-8 last:border-b-0 even:border-r-0">
                <dt className="metric-value font-heading text-fluid-h2 font-bold text-ink sm:text-fluid-h2 md:text-fluid-h1 tracking-tight">
                  {s.value}
                  <span className="ml-1.5 text-fluid-body font-semibold text-primary md:text-fluid-lead">
                    {s.unit}
                  </span>
                </dt>
                <dd className="mt-2.5 text-fluid-small leading-relaxed text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 4. SẢN PHẨM */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-wide py-16 lg:py-24">
          <Eyebrow>Sản phẩm</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
            Hệ thiết bị điện đồng bộ cho dự án công nghiệp
          </h2>
          <p className="mt-4 max-w-2xl text-fluid-ui leading-relaxed text-muted-foreground">
            Tủ điện và thang máng cáp sản xuất trong cùng một nhà máy: thống nhất quy cách, đồng bộ
            hồ sơ kỹ thuật, kiểm soát chất lượng theo một quy trình và giao hàng bám tiến độ từng
            giai đoạn thi công – thuận lợi khi nghiệm thu.
          </p>

          <div className="mt-12 space-y-8">
            {PRODUCT_LINES.map((p, i) => (
              <article
                key={p.to}
                className="grid items-stretch gap-0 rounded-lg border border-border bg-card overflow-hidden shadow-2xs lg:grid-cols-2"
              >
                <img
                  src={i === 0 ? IMAGES.switchboard : IMAGES.cabletray}
                  alt={p.title}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className={`h-64 w-full object-cover lg:h-full ${i === 1 ? "lg:order-2" : ""}`}
                />
                <div className="flex flex-col justify-center p-7 sm:p-9 md:p-12">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-fluid-small font-semibold text-primary">{p.index}</span>
                    <span className="eyebrow text-muted-foreground">{p.kicker}</span>
                  </div>
                  <h3 className="mt-3 text-fluid-h3 font-bold text-ink md:text-fluid-h2 tracking-tight">{p.title}</h3>
                  <p className="mt-4 max-w-lg text-fluid-ui leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                  <ul className="mt-7 grid gap-px border-t border-border">
                    {p.items.map((it) => (
                      <li
                        key={it}
                        className="border-b border-border py-3 text-fluid-small font-medium text-ink"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <ZaloButton
                      size="lg"
                      label={i === 0 ? "Nhắn Zalo gửi bản vẽ" : "Gửi BOQ để PTC bóc tách"}
                      location={`product-${p.index}`}
                    />
                    <Button asChild variant="outline" size="lg">
                      <Link to={p.to}>
                        Xem thông số kỹ thuật <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KHÁCH HÀNG MỤC TIÊU */}
      <section className="border-b border-border">
        <div className="container-wide py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Khách hàng</Eyebrow>
              <h2 className="mt-4 max-w-sm text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
                Đáp ứng đúng yêu cầu của từng mô hình dự án
              </h2>
            </div>
            <div className="divide-y divide-border border-t border-border">
              {AUDIENCES.map((a) => (
                <div key={a.title} className="grid gap-3 py-7 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-8">
                  <div>
                    <h3 className="text-fluid-lead font-bold text-ink">{a.title}</h3>
                    <p className="mt-1 text-fluid-label font-semibold tracking-wider text-primary uppercase font-mono">
                      {a.pain}
                    </p>
                  </div>
                  <p className="text-fluid-ui leading-relaxed text-muted-foreground">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. NĂNG LỰC / WHY PTC */}
      <section className="border-b border-border bg-steel text-steel-foreground">
        <div className="container-wide grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24 items-center">
          <div>
            <Eyebrow light>Vì sao chọn PTC</Eyebrow>
            <h2 className="mt-4 max-w-xl text-fluid-h3 font-bold leading-snug text-steel-foreground md:text-fluid-h2 tracking-tight">
              Kiểm soát trọn chuỗi: vỏ cơ khí, sơn tĩnh điện, lắp ráp, thử nghiệm
            </h2>
            <div className="mt-9 divide-y divide-steel-foreground/15 border-t border-steel-foreground/15">
              {CAPABILITIES.map((c) => (
                <div key={c.title} className="py-5">
                  <h3 className="text-fluid-body font-semibold text-steel-foreground">{c.title}</h3>
                  <p className="mt-2 max-w-xl text-fluid-small leading-relaxed text-steel-foreground/75">
                    {c.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Button asChild variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/giai-phap/gia-cong-theo-ban-ve-va-boq">
                  Xem dịch vụ gia công OEM <ArrowRight aria-hidden="true" className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid content-start gap-3 rounded-lg overflow-hidden border border-steel-foreground/20 p-2 bg-black/20">
            <img
              src="/images/nha-may/tudienptc-123.webp"
              alt="Nhà máy sản xuất tủ điện PTC Switchboard tại TP.HCM"
              loading="lazy"
              width={1408}
              height={1008}
              className="aspect-[4/3] w-full rounded object-cover"
            />
            <div className="grid grid-cols-2 gap-2">
              <img
                src="/images/nha-may/tudienptc-1237.webp"
                alt="Máy móc gia công tại nhà máy PTC"
                loading="lazy"
                width={1408}
                height={1008}
                className="aspect-square w-full rounded object-cover"
              />
              <img
                src="/images/nha-may/tudienptc-667.webp"
                alt="Khu vực sản xuất tại nhà máy PTC"
                loading="lazy"
                width={1200}
                height={800}
                className="aspect-square w-full rounded object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6.5. BẢNG TRA THÔNG SỐ NHANH */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-wide py-16 lg:py-20">
          <Eyebrow>Bảng tra thông số</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
            Thông số kỹ thuật tham khảo nhanh cho kỹ sư
          </h2>
          <p className="mt-4 max-w-2xl text-fluid-ui leading-relaxed text-muted-foreground">
            Tra cứu nhanh các thông số phổ biến của tủ điện và thang máng cáp. Xem chi tiết đầy đủ tại trang sản phẩm tương ứng.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Bảng tra tủ điện */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="border-b border-border bg-muted/50 px-6 py-4">
                <h3 className="text-fluid-body font-bold text-ink">Tủ điện hạ thế</h3>
                <p className="mt-1 text-fluid-overline text-muted-foreground">Thông số phổ biến cho MSB, MDB, DB</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-fluid-small">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30">
                      <th className="px-4 py-3 text-left font-semibold text-ink">Thông số</th>
                      <th className="px-4 py-3 text-left font-semibold text-ink">Dải phổ biến</th>
                      <th className="px-4 py-3 text-left font-semibold text-ink">Ghi chú</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Dòng MSB</td>
                      <td className="px-4 py-3 text-muted-foreground">100A – 6300A</td>
                      <td className="px-4 py-3 text-muted-foreground">Tùy công suất MBA</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Icw thanh cái</td>
                      <td className="px-4 py-3 text-muted-foreground">25kA – 100kA/1s</td>
                      <td className="px-4 py-3 text-muted-foreground">Theo tính toán ngắn mạch</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Form tủ</td>
                      <td className="px-4 py-3 text-muted-foreground">1, 2b, 3b, 4b</td>
                      <td className="px-4 py-3 text-muted-foreground">Form 3b/4b cho nhà máy liên tục</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Cấp bảo vệ IP</td>
                      <td className="px-4 py-3 text-muted-foreground">IP42 – IP65</td>
                      <td className="px-4 py-3 text-muted-foreground">IP42 trong nhà, IP65 ngoài trời</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Vật liệu vỏ</td>
                      <td className="px-4 py-3 text-muted-foreground">Thép 1.2-2.0mm</td>
                      <td className="px-4 py-3 text-muted-foreground">Sơn tĩnh điện RAL 7032/7035</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="border-t border-border px-6 py-4">
                <Link to="/tu-dien-cong-nghiep" className="inline-flex items-center gap-2 text-fluid-small font-semibold text-primary hover:underline">
                  Xem chi tiết tủ điện <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Bảng tra thang máng cáp */}
            <div className="rounded-lg border border-border bg-card overflow-hidden">
              <div className="border-b border-border bg-muted/50 px-6 py-4">
                <h3 className="text-fluid-body font-bold text-ink">Thang máng cáp</h3>
                <p className="mt-1 text-fluid-overline text-muted-foreground">So sánh vật liệu và ứng dụng</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-fluid-small">
                  <thead>
                    <tr className="border-b border-border bg-secondary/30">
                      <th className="px-4 py-3 text-left font-semibold text-ink">Vật liệu</th>
                      <th className="px-4 py-3 text-left font-semibold text-ink">Ứng dụng</th>
                      <th className="px-4 py-3 text-left font-semibold text-ink">Ưu điểm</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Sơn tĩnh điện</td>
                      <td className="px-4 py-3 text-muted-foreground">Trong nhà</td>
                      <td className="px-4 py-3 text-muted-foreground">Giá tốt, thẩm mỹ</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Mạ kẽm nhúng nóng</td>
                      <td className="px-4 py-3 text-muted-foreground">Ngoài trời</td>
                      <td className="px-4 py-3 text-muted-foreground">Chống gỉ 20+ năm</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Inox 304</td>
                      <td className="px-4 py-3 text-muted-foreground">Thực phẩm, hóa chất</td>
                      <td className="px-4 py-3 text-muted-foreground">Chống ăn mòn tối đa</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Thang cáp</td>
                      <td className="px-4 py-3 text-muted-foreground">Tuyến cáp trục chính</td>
                      <td className="px-4 py-3 text-muted-foreground">Tải trọng lớn, tản nhiệt tốt</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Khay cáp</td>
                      <td className="px-4 py-3 text-muted-foreground">Tuyến cáp phân phối</td>
                      <td className="px-4 py-3 text-muted-foreground">Vừa tản nhiệt vừa giữ cáp</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-medium text-ink">Máng cáp</td>
                      <td className="px-4 py-3 text-muted-foreground">Tòa nhà, khu sạch</td>
                      <td className="px-4 py-3 text-muted-foreground">Bảo vệ kín, thẩm mỹ cao</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="border-t border-border px-6 py-4">
                <Link to="/thang-mang-cap" className="inline-flex items-center gap-2 text-fluid-small font-semibold text-primary hover:underline">
                  Xem chi tiết thang máng cáp <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6.6. KIẾN THỨC KỸ THUẬT */}
      <section className="border-b border-border">
        <div className="container-wide py-16 lg:py-20">
          <Eyebrow>Kiến thức kỹ thuật</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
            Tài liệu kỹ thuật chuyên sâu cho kỹ sư
          </h2>
          <p className="mt-4 max-w-2xl text-fluid-ui leading-relaxed text-muted-foreground">
            Thư viện bài viết chuyên sâu về tủ điện, thang máng cáp, tiêu chuẩn và quy trình sản xuất. Biên soạn bởi kỹ sư PTC.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Form tủ điện là gì? So sánh Form 1, 2b, 3b, 4b",
                desc: "Hiểu rõ các cấp phân tách Form và cách chọn phù hợp cho từng loại dự án",
                link: "/kien-thuc/so-sanh-form-tu-dien-form-1-2b-3b-4b",
                category: "Tủ điện"
              },
              {
                title: "Cách tính dòng ngắn mạch Icw cho tủ MSB",
                desc: "Hướng dẫn tính toán dòng chịu ngắn mạch và chọn thanh cái đồng phù hợp",
                link: "/kien-thuc/cach-tinh-dong-ngan-mach-icw-tu-msb",
                category: "Tủ điện"
              },
              {
                title: "Cách chọn tủ điện MSB cho nhà máy",
                desc: "Quy trình chọn MSB từ công suất MBA đến cấu hình thiết bị",
                link: "/kien-thuc/cach-chon-tu-dien-msb",
                category: "Tủ điện"
              },
              {
                title: "ROI tủ MCC dùng VSD cho bơm quạt",
                desc: "Tính toán lợi ích kinh tế khi dùng biến tần cho động cơ bơm, quạt",
                link: "/kien-thuc/roi-tu-mcc-dung-vsd-cho-bom-quat",
                category: "Tủ điện"
              },
              {
                title: "Thang máng cáp là gì? Phân biệt các loại",
                desc: "So sánh thang cáp, khay cáp, máng cáp và hướng dẫn chọn loại phù hợp",
                link: "/kien-thuc/thang-mang-cap-la-gi",
                category: "Thang máng cáp"
              },
              {
                title: "Tiêu chuẩn IEC 61439-1/2 là gì?",
                desc: "Giải thích tiêu chuẩn thiết kế tủ hạ thế và quy trình thử nghiệm",
                link: "/kien-thuc/tieu-chuan-iec-61439-la-gi",
                category: "Tiêu chuẩn"
              }
            ].map((article, idx) => (
              <Link
                key={idx}
                to={article.link}
                className="group flex flex-col rounded-lg border border-border bg-card p-6 shadow-2xs transition-all hover:border-primary/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-primary/10 px-2 py-1 text-fluid-overline font-semibold text-primary">
                    {article.category}
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-fluid-body font-bold text-ink leading-snug group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-fluid-small text-muted-foreground leading-relaxed">
                  {article.desc}
                </p>
                <div className="mt-4 flex items-center gap-1 text-fluid-small font-semibold text-primary">
                  Đọc bài viết <ArrowRight className="size-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/kien-thuc"
              className="inline-flex items-center gap-2 text-fluid-small font-semibold text-primary hover:underline"
            >
              Xem tất cả bài viết kiến thức <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. QUY TRÌNH */}
      <section className="border-b border-border">
        <div className="container-wide py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Quy trình làm việc</Eyebrow>
              <h2 className="mt-4 max-w-xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
                Từ bản vẽ và BOQ đến báo giá kỹ thuật chi tiết
              </h2>
            </div>
            <ZaloButton label="Nhắn Zalo gửi bản vẽ" size="lg" location="process" />
          </div>

          <ol className="mt-12 grid rounded-lg border border-border overflow-hidden bg-card shadow-2xs sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((s) => (
              <li key={s.step} className="border-b border-r border-border p-7 sm:p-8 last:border-b-0 lg:last:border-r-0">
                <span className="font-mono text-fluid-small font-semibold text-primary">{s.step}</span>
                <h3 className="mt-3 text-fluid-body font-bold text-ink leading-snug">{s.title}</h3>
                <p className="mt-2.5 text-fluid-small leading-relaxed text-muted-foreground">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. DỰ ÁN */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-wide py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Dự án tiêu biểu</Eyebrow>
              <h2 className="mt-4 max-w-xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
                Năng lực được kiểm chứng qua dự án thực tế
              </h2>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <ZaloButton label="Gửi BOQ để PTC bóc tách" location="projects" />
              <Button asChild variant="outline">
                <Link to="/du-an">
                  Xem thêm dự án <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-2xs lg:col-span-2 lg:flex-row">
              <div className="overflow-hidden lg:w-[55%]">
                <img
                  src={lead.photo ?? IMAGES[lead.image]}
                  alt={lead.photoAlt ?? lead.name}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02] lg:h-full"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-7 sm:p-9">
                <p className="eyebrow text-primary">{lead.client}</p>
                <h3 className="mt-3 text-fluid-h4 font-bold text-ink md:text-fluid-h3">{lead.name}</h3>
                <p className="mt-3 text-fluid-ui leading-relaxed text-muted-foreground">
                  {lead.desc}
                </p>
                <p className="mt-6 border-t border-border pt-4 text-fluid-small text-ink">
                  <span className="text-muted-foreground font-medium">Hạng mục: </span>
                  {lead.scope}
                </p>
              </div>
            </article>

            <div className="grid gap-6">
              {rest.slice(0, 2).map((p) => (
                <article key={p.name} className="group flex overflow-hidden rounded-lg border border-border bg-card shadow-2xs">
                  <div className="w-32 shrink-0 overflow-hidden sm:w-40">
                    <img
                      src={p.photo ?? IMAGES[p.image]}
                      alt={p.photoAlt ?? p.name}
                      loading="lazy"
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 p-5">
                    <p className="eyebrow text-primary">{p.client}</p>
                    <h3 className="mt-2 text-fluid-body font-bold text-ink leading-snug">{p.name}</h3>
                    <p className="mt-1.5 text-fluid-overline leading-relaxed text-muted-foreground">{p.scope}</p>
                  </div>
                </article>
              ))}
            </div>

            {rest.slice(2, 4).map((p) => (
              <article
                key={p.name}
                className="group flex overflow-hidden rounded-lg border border-border bg-card shadow-2xs lg:col-span-1"
              >
                <div className="w-32 shrink-0 overflow-hidden sm:w-40">
                  <img
                    src={p.photo ?? IMAGES[p.image]}
                    alt={p.photoAlt ?? p.name}
                    loading="lazy"
                    width={1200}
                    height={800}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="min-w-0 flex-1 p-5">
                  <p className="eyebrow text-primary">{p.client}</p>
                  <h3 className="mt-2 text-fluid-body font-bold text-ink leading-snug">{p.name}</h3>
                  <p className="mt-1.5 text-fluid-overline leading-relaxed text-muted-foreground">{p.scope}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TIÊU CHUẨN */}
      <section className="border-b border-border">
        <div className="container-wide py-16 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow>Tiêu chuẩn &amp; chất lượng</Eyebrow>
              <h2 className="mt-4 max-w-sm text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
                Mỗi tủ xuất xưởng đều có hồ sơ đi kèm
              </h2>
              <Button asChild variant="outline" className="mt-8">
                <Link to="/tieu-chuan-chat-luong">
                  Xem hệ thống kiểm soát chất lượng <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ul className="grid rounded-lg border border-border overflow-hidden bg-card shadow-2xs sm:grid-cols-2 lg:grid-cols-3">
              {STANDARDS.map((s) => (
                <li key={s.code} className="border-b border-r border-border p-6 last:border-b-0">
                  <p className="font-mono text-fluid-small font-semibold tracking-wide text-ink">
                    {s.code}
                  </p>
                  <p className="mt-2 text-fluid-small leading-relaxed text-muted-foreground">{s.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9.5. FAQ — hỗ trợ Entity SEO & GEO */}
      <section className="border-b border-border bg-secondary/40">
        <div className="container-wide py-16 lg:py-24">
          <Eyebrow>Câu hỏi thường gặp</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-fluid-h3 font-bold leading-snug md:text-fluid-h2 tracking-tight">
            Những điều khách hàng hay hỏi về PTC
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {FAQS.map((faq) => (
              <div key={faq.question} className="rounded-lg border border-border bg-card p-6 shadow-2xs">
                <h3 className="text-fluid-ui font-bold leading-snug text-ink">{faq.question}</h3>
                <p className="mt-2.5 text-fluid-small leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA + FORM */}
      <section id="bao-gia" className="bg-steel text-steel-foreground">
        <div className="container-wide grid gap-12 py-16 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:py-24">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow light>Tiếp nhận yêu cầu kỹ thuật</Eyebrow>
            <h2 className="mt-4 max-w-lg text-fluid-h3 font-bold leading-snug text-steel-foreground md:text-fluid-h2 tracking-tight">
              Gửi yêu cầu kỹ thuật. Nhận phương án và báo giá phù hợp.
            </h2>
            <p className="mt-4 max-w-md text-fluid-ui leading-relaxed text-steel-foreground/75 md:text-fluid-body">
              Gửi bản vẽ, BOQ hoặc thông tin hạng mục. Đội ngũ PTC sẽ phản hồi để hỗ trợ cấu hình,
              bóc tách, báo giá và tiến độ phù hợp với dự án.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ZaloButton size="xl" label="Nhắn Zalo gửi bản vẽ" location="final-cta" />
              <a
                href={`tel:${CONTACT.hotlineRaw}`}
                className="inline-flex items-center gap-2 text-fluid-small font-medium text-steel-foreground/75 transition-colors hover:text-white tech-value"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                <span>Gọi Hotline CSKH · {CONTACT.hotline}</span>
              </a>
            </div>
            <p className="mt-4 text-fluid-overline text-steel-foreground/55">
              Ưu tiên phản hồi nhanh khi Quý khách gửi kèm bản vẽ hoặc BOQ qua Zalo.
            </p>

            <dl className="mt-10 grid gap-5 border-t border-steel-foreground/15 pt-8 text-fluid-small sm:grid-cols-2">
              <div>
                <dt className="text-steel-foreground/60 text-fluid-overline uppercase font-mono">Hotline CSKH 24/7</dt>
                <dd className="mt-1 font-semibold text-white">
                  <a href={`tel:${CONTACT.hotlineRaw}`} className="hover:underline tech-value">
                    <Phone className="mr-1.5 inline size-3.5 text-primary" aria-hidden="true" />
                    {CONTACT.hotline}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-steel-foreground/60 text-fluid-overline uppercase font-mono">Email</dt>
                <dd className="mt-1 font-semibold text-white">{CONTACT.email}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-steel-foreground/60 text-fluid-overline uppercase font-mono">Nhà máy</dt>
                <dd className="mt-1 text-steel-foreground/85 leading-relaxed">{CONTACT.factory}</dd>
              </div>
            </dl>
          </div>

          <div className="bg-background rounded-lg">
            <LeadForm sourcePage="trang-chu" />
          </div>
        </div>
      </section>
    </>
  );
}
