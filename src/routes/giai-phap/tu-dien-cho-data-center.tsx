import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TITLE = "Tủ điện cho data center Form 4b | PTC";
const DESC =
  "Tủ điện cho data center theo Form 4b, chuẩn IEC 61439-2. PTC sản xuất tủ điện trung tâm dữ liệu với độ tin cậy cao.";

export const Route = createFileRoute("/giai-phap/tu-dien-cho-data-center")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/giai-phap/tu-dien-cho-data-center" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/giai-phap/tu-dien-cho-data-center" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Tủ điện cho data center Form 4b"
        subtitle="Giải pháp tủ điện cho trung tâm dữ liệu (data center) với cấu hình Form 4b, độ tin cậy cao và khả năng chịu ngắn mạch lớn."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Đặc thù Data Center" title="Yêu cầu đặc biệt cho data center" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Độ tin cậy cực cao",
              desc: "Data center yêu cầu uptime 99.99%. Tủ điện PTC đạt chuẩn IEC 61439, có redundancy N+1/N+2 và routine test 100%.",
            },
            {
              title: "Khả năng chịu ngắn mạch cao",
              desc: "Tủ điện data center cần Icw cao (65kA-100kA). PTC sử dụng thanh cái đồng dày 5-6mm và khí cụ chất lượng cao.",
            },
            {
              title: "Giám sát và điều khiển",
              desc: "Tích hợp hệ thống giám sát từ xa, SCADA và điều khiển thông minh cho data center. Hỗ trợ protocol Modbus, BACnet.",
            },
            {
              title: "Cấp bảo vệ và chống ẩm",
              desc: "Tủ điện data center thường ở tầng kỹ thuật, yêu cầu IP54/IP55. PTC có vỏ tôn chống ăn mòn và hệ thống lọc không khí.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-border bg-card p-6">
              <h3 className="text-fluid-body font-bold text-ink">{item.title}</h3>
              <p className="mt-3 text-fluid-small leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Giải pháp" title="Các loại tủ điện cho data center" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Tủ phân phối tổng MSB Form 4b",
              desc: "Tủ phân phối chính với Form 4b, vách ngăn hoàn toàn, an toàn cao cho data center.",
            },
            {
              title: "Tủ ATS/Đổi nguồn tự động",
              desc: "Tủ chuyển đổi nguồn tự động cho hệ thống nguồn chính và dự phòng của data center.",
            },
            {
              title: "Tủ UPS trung tâm",
              desc: "Tủ điện cho hệ thống UPS trung tâm, bảo vệ nguồn cho data center.",
            },
            {
              title: "Tủ điều khiển HVAC",
              desc: "Tủ điều khiển hệ thống làm mát (HVAC) cho data center, quan trọng cho vận hành.",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <div>
                <h3 className="text-fluid-body font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-fluid-small leading-relaxed text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Cam kết" title="PTC cam kết cho data center" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Tủ điện đạt chuẩn IEC 61439-2 Form 4b",
            "Routine test 100% và hồ sơ đầy đủ",
            "Hỗ trợ thiết kế và tư vấn kỹ thuật chuyên sâu",
            "Bảo hành 24 tháng và hỗ trợ hiện trường 24/7",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-fluid-small text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <a
            href="/gui-ban-ve-boq"
            className="inline-flex items-center gap-2 rounded-md bg-[#dc3127] !text-white shadow-sm hover:bg-[#c02920] transition-all font-semibold px-5 py-2.5 text-fluid-small"
          >
            Yêu cầu báo giá tủ điện <ArrowRight className="size-4" />
          </a>
        </div>
      </Section>

      <LeadSection
        title="Tư vấn giải pháp tủ điện cho data center"
        defaultNeed="tu-dien"
        sourcePage="tu-dien-data-center"
      />
    </>
  );
}