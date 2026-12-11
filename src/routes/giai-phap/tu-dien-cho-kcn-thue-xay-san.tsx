import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TITLE = "Tủ điện cho KCN thuê xây sẵn | PTC";
const DESC =
  "Tủ điện công nghiệp cho khu công nghiệp thuê xây sẵn. PTC sản xuất tủ chuẩn IEC 61439, giao hàng theo block thi công.";

export const Route = createFileRoute("/giai-phap/tu-dien-cho-kcn-thue-xay-san")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/giai-phap/tu-dien-cho-kcn-thue-xay-san" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/giai-phap/tu-dien-cho-kcn-thue-xay-san" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Tủ điện cho KCN thuê xây sẵn"
        subtitle="Giải pháp tủ điện cho các khu công nghiệp thuê xây sẵn (built-to-suit) với tiến độ giao hàng theo block thi công."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Đặc thù KCN" title="Yêu cầu đặc biệt cho KCN thuê xây sẵn" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Tiến độ giao hàng theo block",
              desc: "Các dự án KCN thuê xây sẵn thường chia thành nhiều block, mỗi block yêu cầu tủ điện riêng. PTC giao hàng theo từng block theo tiến độ thi công.",
            },
            {
              title: "Đa dạng ngành nghề",
              desc: "KCN thuê xây sẵn có thể chứa nhiều ngành: FDI, SME, logistics. Tủ điện PTC linh hoạt cấu hình theo từng nhà máy cụ thể.",
            },
            {
              title: "Tích hợp hệ thống",
              desc: "Tủ điện tích hợp với hệ thống điều khiển tổng, điện kế và hệ thống giám sát của KCN. Dễ dàng kết nối và đồng bộ.",
            },
            {
              title: "Tiêu chuẩn quốc tế",
              desc: "KCN thuê xây sẵn thường yêu cầu tiêu chuẩn cao (IEC 61439, ISO). PTC đạt đầy đủ chứng nhận và có hồ sơ hoàn công đầy đủ.",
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
        <SectionHeading eyebrow="Giải pháp" title="Các loại tủ điện cho KCN" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Tủ phân phối tổng MSB",
              desc: "Tủ phân phối tổng cho nhà máy KCN, dòng định mức 1000A-4000A, Form 3b/4b.",
            },
            {
              title: "Tủ MCC cho dây chuyền",
              desc: "Tủ điều khiển động cơ cho các dây chuyền sản xuất trong KCN.",
            },
            {
              title: "Tủ ATS/Đổi nguồn",
              desc: "Tủ chuyển đổi nguồn tự động cho nhà máy cần nguồn dự phòng.",
            },
            {
              title: "Tủ điều khiển HVAC/điều hòa",
              desc: "Tủ điều khiển hệ thống điều hòa không khí cho nhà máy KCN.",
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
        <SectionHeading eyebrow="Cam kết" title="PTC cam kết cho dự án KCN" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Giao hàng theo block thi công, đúng tiến độ",
            "Báo giá chi tiết theo BOQ và bản vẽ",
            "Hỗ trợ thiết kế và tư vấn kỹ thuật",
            "Bảo hành và hỗ trợ hiện trường dài hạn",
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
        title="Tư vấn giải pháp tủ điện cho KCN thuê xây sẵn"
        defaultNeed="tu-dien"
        sourcePage="tu-dien-cho-kcn-thue"
      />
    </>
  );
}