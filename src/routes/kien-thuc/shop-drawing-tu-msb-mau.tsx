import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight, FileText } from "lucide-react";

const TITLE = "Shop drawing tủ MSB mẫu | PTC";
const DESC =
  "Mẫu shop drawing tủ MSB (Main Switchboard) theo IEC 61439-2. PTC cung cấp bản vẽ chi tiết cho duyệt trước khi sản xuất.";

export const Route = createFileRoute("/kien-thuc/shop-drawing-tu-msb-mau")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/kien-thuc/shop-drawing-tu-msb-mau" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/kien-thuc/shop-drawing-tu-msb-mau" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Shop drawing tủ MSB mẫu"
        subtitle="Bản vẽ shop drawing cho tủ MSB (Main Switchboard) theo tiêu chuẩn IEC 61439-2. PTC cung cấp bản vẽ chi tiết để duyệt."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Shop Drawing" title="Shop drawing là gì?" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Định nghĩa</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              Shop drawing là bản vẽ chi tiết kỹ thuật mô tả cấu trúc, kích thước,
              bố trí khí cụ và thanh cái của tủ điện trước khi sản xuất. Đây là tài liệu
              quan trọng để duyệt với chủ đầu tư và tư vấn giám sát.
            </p>
          </div>
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Vai trò trong dự án</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              Shop drawing giúp chủ đầu tư và giám sát kiểm tra thiết kế trước khi sản xuất,
              tránh sai sót trong quá trình gia công. PTC cung cấp bản vẽ đầy đủ để duyệt.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Nội dung" title="Nội dung shop drawing tủ MSB" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Mặt cắt ngang và mặt cắt dọc tủ",
            "Bố trí khí cụ (ACB, MCCB, MCB)",
            "Thông số thanh cái đồng và bố trí",
            "Kích thước tổng thể và khoảng cách tủ",
            "Cửa tủ, khóa và phụ kiện",
            "Nhãn mác và ký hiệu điện",
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-fluid-small text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Quy trình" title="Quy trình duyệt shop drawing" />
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            { step: "1", title: "Thiết kế", desc: "Kỹ sư PTC thiết kế shop drawing theo SLD và yêu cầu" },
            { step: "2", title: "Duyệt", desc: "Gửi bản vẽ cho chủ đầu tư/giám sát duyệt" },
            { step: "3", title: "Sản xuất", desc: "Sau khi duyệt, bắt đầu gia công và lắp ráp" },
          ].map((item) => (
            <div key={item.step} className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-md bg-primary text-fluid-small font-bold text-primary-foreground">
                  {item.step}
                </span>
                <h3 className="text-fluid-body font-bold text-ink">{item.title}</h3>
              </div>
              <p className="mt-3 text-fluid-small leading-relaxed text-muted-foreground">{item.desc}</p>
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
        title="Nhận shop drawing mẫu & báo giá tủ điện"
        defaultNeed="tu-dien"
        sourcePage="shop-drawing-msb"
      />
    </>
  );
}