import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TITLE = "Nhà sản xuất tủ điện tại Long An | PTC";
const DESC =
  "PTC sản xuất tủ điện công nghiệp tại Long An, phục vụ các khu công nghiệp Long An, TP.HCM và miền Tây. Giao hàng nhanh, giá tốt.";

export const Route = createFileRoute("/khu-vuc/nha-san-xuat-tu-dien-tai-long-an")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/khu-vuc/nha-san-xuat-tu-dien-tai-long-an" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/khu-vuc/nha-san-xuat-tu-dien-tai-long-an" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Nhà sản xuất tủ điện tại Long An"
        subtitle="PTC cung cấp tủ điện công nghiệp cho các khu công nghiệp Long An và khu vực lân cận với giá tốt và giao hàng nhanh."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Khu vực phục vụ" title="PTC phục vụ các khu công nghiệp Long An" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Khu công nghiệp Long Hậu",
              desc: "KCN Long Hậu là một trong những KCN lớn nhất Long An, có nhiều nhà máy FDI và công ty Việt Nam.",
            },
            {
              title: "Khu công nghiệp Hải Sơn",
              desc: "KCN Hải Sơn tập trung nhiều ngành công nghiệp, cần tủ điện chất lượng cao và giao hàng đúng tiến độ.",
            },
            {
              title: "Khu công nghiệp Thạnh Hưng",
              desc: "KCN Thạnh Hưng thu hút nhiều doanh nghiệp, PTC cung cấp giải pháp tủ điện trọn gói.",
            },
            {
              title: "Các khu công nghiệp khác",
              desc: "PTC phục vụ tất cả các KCN tại Long An và các tỉnh lân cận như Tiền Giang, Đồng Tháp.",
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
        <SectionHeading eyebrow="Ưu điểm" title="Tại sao chọn PTC cho dự án Long An" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Vị trí chiến lược tại TP.HCM, thuận tiện giao hàng Long An",
            "Giá cạnh tranh, không trung gian",
            "Giao hàng nhanh, đúng tiến độ thi công",
            "Hỗ trợ kỹ thuật và bảo hành tận nơi",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-fluid-small text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Cam kết" title="PTC cam kết cho khách hàng Long An" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Báo giá chi tiết theo BOQ và bản vẽ",
            "Sản xuất trực tiếp tại nhà máy PTC",
            "Routine test đầy đủ và hồ sơ hoàn công",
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
        title="Báo giá tủ điện cho dự án tại Long An"
        defaultNeed="tu-dien"
        sourcePage="tu-dien-long-an"
      />
    </>
  );
}