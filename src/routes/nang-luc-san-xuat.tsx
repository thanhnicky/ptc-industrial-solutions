import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { ZaloButton, CallButton } from "@/components/site/ZaloButton";
import { IMAGES } from "@/components/site/images";
import { CONTACT } from "@/lib/site";
import { OrganizationSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";

const TITLE = "Năng lực sản xuất – nhà máy ~ 3.000m² tại TP.HCM | PTC";
const DESC =
  "Nhà máy PTC ~ 3.000m² tại Linh Xuân, TP.HCM: dây chuyền cắt – đột – chấn CNC, buồng sơn tĩnh điện, khu lắp ráp và phòng thử nghiệm tủ điện.";

export const Route = createFileRoute("/nang-luc-san-xuat")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/nang-luc-san-xuat" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/nang-luc-san-xuat" }],
  }),
  component: Page,
});

const LINES = [
  { title: "Gia công cơ khí CNC", desc: "Máy cắt laser/plasma, máy đột CNC, máy chấn thủy lực đảm bảo dung sai vỏ tủ và thang máng cáp." },
  { title: "Xử lý bề mặt & sơn tĩnh điện", desc: "Tẩy dầu – photphat hóa – sấy – phun bột – lò sấy, cho lớp sơn bám chắc, đồng màu RAL." },
  { title: "Lắp ráp & đấu nối", desc: "Khu lắp ráp thanh cái đồng, khí cụ, đi dây theo tiêu chuẩn, có kiểm tra chéo từng công đoạn." },
  { title: "Thử nghiệm & QC", desc: "Routine test: kiểm tra cách điện, độ bền điện môi, liên tục mạch bảo vệ, chức năng điều khiển." },
];

const STATS = [
  ["~ 3.000 m²", "Diện tích nhà máy"],
  ["200-300 tủ/tháng", "Năng lực sản xuất"],
  ["6300A", "Dòng định mức tủ MSB tối đa"],
  ["IEC 61439-1/2", "Chuẩn thiết kế tủ hạ thế"],
];

const FACTORY_IMAGES = [
  {
    src: "/images/nha-may/khach-hang-tham-quan-nha-may-ptc.webp",
    alt: "Khách hàng tham quan nhà máy sản xuất tủ điện PTC Switchboard tại Linh Xuân, TP.HCM",
    caption: "Khách hàng tham quan nhà máy PTC - Đánh giá năng lực sản xuất thực tế"
  },
  {
    src: "/images/nha-may/may-dap-jh21-110-bo-cap-cuon-ncf-400-ptc.webp",
    alt: "Máy dập JH21-110 và bộ cấp cuộn tự động NCF-400 tại nhà máy PTC",
    caption: "Máy dập JH21-110 (110 tấn) và bộ cấp cuộn NCF-400 - Gia công vỏ tủ và thang máng cáp"
  },
  {
    src: "/images/nha-may/day-chuyen-dap-cat-nha-may-ptc.webp",
    alt: "Dây chuyền dập cắt tôn cuộn tại nhà máy PTC",
    caption: "Dây chuyền dập cắt tôn cuộn - Gia công vỏ tủ và thang máng cáp với máy CNC tốc độ cao"
  },
  {
    src: "/images/nha-may/may-dot-lo-cnc-nha-may-ptc.webp",
    alt: "Máy đột lỗ tấm kim loại gia công vỏ tủ và máng cáp tại nhà máy PTC",
    caption: "Máy đột lỗ CNC - Gia công lỗ lắp thiết bị với độ chính xác ±0.1mm"
  },
  {
    src: "/images/nha-may/cau-truc-va-vat-tu-nha-may-ptc.webp",
    alt: "Cầu trục và khu vực vật tư sản xuất tại nhà máy PTC",
    caption: "Cầu trục và khu vực vật tư - Hỗ trợ vận chuyển và lưu trữ vật tư tôn thép"
  },
  {
    src: "/images/nha-may/khach-hang-tham-quan-xuong-san-xuat-ptc.webp",
    alt: "Khách hàng tham quan xưởng sản xuất tại nhà máy PTC",
    caption: "Khách hàng tham quan xưởng sản xuất - Đánh giá quy trình lắp ráp và kiểm soát chất lượng"
  },
  {
    src: "/images/nha-may/vo-tu-dien-dang-lap-rap-nha-may-ptc.webp",
    alt: "Vỏ tủ điện đang lắp ráp tại nhà máy PTC",
    caption: "Vỏ tủ điện - Gia công tôn thép 1.2-2.0mm, sơn tĩnh điện RAL 7032/7035"
  },
  {
    src: "/images/nha-may/nha-may-tu-dien-ptc-cong-chinh.webp",
    alt: "Tổng quan nhà máy sản xuất tủ điện PTC Switchboard",
    caption: "Nhà máy sản xuất tủ điện PTC - Diện tích ~3.000 m² tại Linh Xuân, TP.HCM"
  },
  {
    src: "/images/nha-may/khu-vuc-gia-cong-nha-may-ptc.webp",
    alt: "Khu vực gia công cơ khí CNC tại nhà máy PTC",
    caption: "Khu vực gia công CNC - Cắt laser, đột lỗ, chấn thủy lực với độ chính xác cao"
  },
  {
    src: "/images/nha-may/detail-qc.webp",
    alt: "Kỹ sư PTC thực hiện Routine Test cho tủ điện hạ thế",
    caption: "Routine Test - Kiểm tra cách điện, độ bền điện môi, chức năng điều khiển theo IEC 61439"
  },
];

function Page() {
  return (
    <>
      <OrganizationSchema />
      <BreadcrumbSchema
        items={[
          { name: "Trang chủ", item: "https://www.tudienptc.vn" },
          { name: "Năng lực sản xuất", item: "https://www.tudienptc.vn/nang-luc-san-xuat" },
        ]}
      />

      <PageHero
        title="Năng lực sản xuất"
        subtitle={`Nhà máy PTC tại ${CONTACT.factory} – khép kín từ gia công cơ khí, sơn tĩnh điện đến lắp ráp và thử nghiệm.`}
        image={IMAGES.hero}
      >
        <ZaloButton size="lg" location="hero-nang-luc" label="Đặt lịch tham quan xưởng" />
        <CallButton size="lg" location="hero-nang-luc" variant="outlineLight" />
      </PageHero>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([v, k]) => (
            <div key={k} className="rule-top pt-5">
              <p className="text-fluid-h2 font-bold text-primary">{v}</p>
              <p className="mt-2 text-fluid-small text-muted-foreground">{k}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Dây chuyền" title="Bốn khu vực sản xuất chính" />
        <div className="grid gap-6 md:grid-cols-2">
          {LINES.map((l) => (
            <div key={l.title} className="border border-border bg-card p-6">
              <h3 className="text-fluid-body font-bold text-ink">{l.title}</h3>
              <p className="mt-2 text-fluid-small leading-relaxed text-muted-foreground">{l.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <SectionHeading eyebrow="Hình ảnh thực tế" title="Nhà máy sản xuất tủ điện PTC Switchboard" />
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FACTORY_IMAGES.map((img, idx) => (
              <figure key={idx} className="overflow-hidden rounded-lg border border-border bg-card">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  width={1408}
                  height={1056}
                  className="aspect-[4/3] w-full object-cover"
                />
                {img.caption && (
                  <figcaption className="border-t border-border px-4 py-2 text-fluid-overline text-muted-foreground">
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Đội ngũ"
          title="Kỹ sư dự án đồng hành từ thiết kế đến nghiệm thu"
          desc="Đội ngũ kỹ sư nòng cốt của PTC đã tham gia các dự án nhà máy FDI quy mô lớn như LEGO VSIP 3, LG 17 MWp và nhiều dự án điện mặt trời công nghiệp."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Kỹ sư thiết kế", "Bóc tách single-line, tính toán thanh cái, phát hành shop drawing để duyệt."],
            ["Quản lý sản xuất", "Lập tiến độ theo block, cập nhật hình ảnh sản xuất định kỳ cho chủ đầu tư."],
            ["Kỹ sư hiện trường", "Hỗ trợ lắp đặt, đấu nối, chạy thử và bàn giao hồ sơ nghiệm thu."],
          ].map(([t, d]) => (
            <div key={t} className="rule-top pt-5">
              <h3 className="text-fluid-body font-bold text-ink">{t}</h3>
              <p className="mt-2 text-fluid-small text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Thông số kỹ thuật" title="Danh sách máy móc & Năng lực sản xuất chi tiết" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Danh sách máy móc chính</h3>
            <div className="space-y-3 text-fluid-overline text-muted-foreground">
              <div className="flex justify-between border-b border-border pb-2">
                <span>Máy dập tòn JH21-110</span>
                <span className="font-medium text-ink">110 tấn, bộ cấp cuộn NCF-400</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Máy đột CNC nhiều đầu</span>
                <span className="font-medium text-ink">Độ chính xác ±0.1mm</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Máy chấn thủy lực</span>
                <span className="font-medium text-ink">Kiểm soát góc chấn tự động</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Máy cắt laser/plasma</span>
                <span className="font-medium text-ink">Độ dày tôn 0.8-3.0mm</span>
              </div>
              <div className="flex justify-between">
                <span>Buồng sơn tĩnh điện</span>
                <span className="font-medium text-ink">Lò sấy 200°C, lớp sơn 60-80 µm</span>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Năng lực sản xuất</h3>
            <div className="space-y-3 text-fluid-overline text-muted-foreground">
              <div className="flex justify-between border-b border-border pb-2">
                <span>Diện tích nhà máy</span>
                <span className="font-medium text-ink">~3.000 m² tại Linh Xuân, TP.HCM</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Sản lượng tủ/tháng</span>
                <span className="font-medium text-ink">200-300 tủ tùy cấu hình</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Dung sai gia công vỏ tủ</span>
                <span className="font-medium text-ink">±0.2mm (đảm bảo lắp ghép kín)</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span>Kích thước tủ tối đa</span>
                <span className="font-medium text-ink">W: 1200mm × H: 2200mm × D: 600mm</span>
              </div>
              <div className="flex justify-between">
                <span>Năng lực thanh cái đồng</span>
                <span className="font-medium text-ink">Tiết diện 10×3mm đến 120×10mm</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Kiến thức kỹ thuật" title="Tài liệu tham khảo về Form tủ điện" />
        <div className="mt-6 rounded-lg border border-border bg-card p-6">
          <p className="text-fluid-small text-muted-foreground mb-4">
            PTC sản xuất tủ điện với các cấp phân tách Form 1, 2b, 3b và 4b theo IEC 61439-2. Xem bài viết chuyên sâu để hiểu rõ sự khác biệt và cách lựa chọn Form phù hợp cho dự án của bạn.
          </p>
          <Link
            to="/kien-thuc/so-sanh-form-tu-dien-form-1-2b-3b-4b"
            className="inline-flex items-center gap-2 text-fluid-small font-semibold text-primary hover:underline"
          >
            Xem bài so sánh Form 1, 2b, 3b, 4b
          </Link>
        </div>
      </Section>

      <LeadSection title="Tham quan nhà máy hoặc nhận hồ sơ năng lực" sourcePage="nang-luc-san-xuat" />
    </>
  );
}
