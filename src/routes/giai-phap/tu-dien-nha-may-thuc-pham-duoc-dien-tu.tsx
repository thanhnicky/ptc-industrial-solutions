import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TITLE = "Tủ điện cho nhà máy thực phẩm, dược, điện tử | PTC";
const DESC =
  "Tủ điện công nghiệp cho nhà máy thực phẩm, dược phẩm và điện tử. PTC sản xuất tủ chuẩn IEC 61439 với khả năng chống ẩm, IP54/IP65.";

export const Route = createFileRoute("/giai-phap/tu-dien-nha-may-thuc-pham-duoc-dien-tu")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/giai-phap/tu-dien-nha-may-thuc-pham-duoc-dien-tu" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/giai-phap/tu-dien-nha-may-thuc-pham-duoc-dien-tu" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Tủ điện cho nhà máy thực phẩm, dược, điện tử"
        subtitle="Giải pháp tủ điện công nghiệp chuyên biệt cho các ngành thực phẩm, dược phẩm và điện tử với yêu cầu cao về an toàn và vệ sinh."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Đặc thù ngành" title="Yêu cầu đặc biệt cho nhà máy thực phẩm, dược, điện tử" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Yêu cầu vệ sinh và chống ẩm",
              desc: "Môi trường làm việc cần tủ điện có cấp bảo vệ IP54/IP65, chống ẩm và dễ vệ sinh. Vỏ tủ sử dụng vật liệu chống ăn mòn, phù hợp môi trường thực phẩm và dược phẩm.",
            },
            {
              title: "An toàn điện và cấp bảo vệ cao",
              desc: "Nhà máy thực phẩm, dược, điện tử yêu cầu độ tin cậy cao. Tủ điện PTC đạt chuẩn IEC 61439, có routine test đầy đủ và bảo hành dài hạn.",
            },
            {
              title: "Điều khiển và giám sát",
              desc: "Tích hợp hệ thống điều khiển PLC/HMI và giám sát từ xa cho các dây chuyền sản xuất thực phẩm, dược, điện tử. Tủ MCC/VSD điều khiển thiết bị chính xác.",
            },
            {
              title: "Tuân thủ tiêu chuẩn",
              desc: "Tuân thủ các tiêu chuẩn như HACCP (thực phẩm), GMP (dược phẩm), và các tiêu chuẩn điện tử. Tủ điện có chứng nhận CO CQ và hồ sơ đầy đủ.",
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
        <SectionHeading eyebrow="Giải pháp" title="Các loại tủ điện phù hợp" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Tủ phân phối MSB/IP54",
              desc: "Tủ phân phối tổng với cấp bảo vệ IP54, chống ẩm và bụi. Vỏ tôn 2mm, sơn tĩnh điện chống ăn mòn.",
            },
            {
              title: "Tủ MCC/VSD cho dây chuyền",
              desc: "Tủ điều khiển động cơ với biến tần VSD, PLC/HMI cho dây chuyền sản xuất thực phẩm, dược, điện tử.",
            },
            {
              title: "Tủ điều khiển tủ lạnh và HVAC",
              desc: "Tủ điều khiển hệ thống làm lạnh và điều hòa không khí, quan trọng cho nhà máy thực phẩm và dược.",
            },
            {
              title: "Tủ UPS và dự phòng",
              desc: "Tủ điện dự phòng và UPS cho hệ thống quan trọng trong nhà máy thực phẩm, dược, điện tử.",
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
        <SectionHeading eyebrow="Cam kết" title="Tại sao chọn PTC cho nhà máy thực phẩm, dược, điện tử" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Kinh nghiệm với các dự án nhà máy FDI và KCN",
            "Tủ điện đạt chuẩn IEC 61439, ISO 9001:2015",
            "Hỗ trợ thiết kế và tư vấn kỹ thuật chuyên sâu",
            "Bảo hành 12-24 tháng và hỗ trợ hiện trường",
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
        title="Tư vấn giải pháp tủ điện cho nhà máy thực phẩm, dược, điện tử"
        defaultNeed="tu-dien"
        sourcePage="tu-dien-nha-may-thuc-pham"
      />
    </>
  );
}