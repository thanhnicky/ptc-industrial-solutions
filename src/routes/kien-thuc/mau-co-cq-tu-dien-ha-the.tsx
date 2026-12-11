import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight, FileText } from "lucide-react";

const TITLE = "Mẫu CO CQ tủ điện hạ thế | PTC";
const DESC =
  "Mẫu chứng nhận CO CQ (Certificate of Conformity) cho tủ điện hạ thế. PTC cung cấp hồ sơ đầy đủ cho nghiệm thu và hồ sơ hoàn công.";

export const Route = createFileRoute("/kien-thuc/mau-co-cq-tu-dien-ha-the")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/kien-thuc/mau-co-cq-tu-dien-ha-the" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/kien-thuc/mau-co-cq-tu-dien-ha-the" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Mẫu CO CQ tủ điện hạ thế"
        subtitle="Certificate of Conformity - Chứng nhận phù hợp cho tủ điện hạ thế theo tiêu chuẩn IEC 61439 và TCVN."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="CO CQ" title="CO CQ là gì?" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Certificate of Conformity</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              CO CQ là chứng nhận xác nhận sản phẩm (tủ điện hạ thế) phù hợp với tiêu chuẩn
              kỹ thuật được áp dụng. Thường được nhà sản xuất cấp kèm hồ sơ giao hàng.
            </p>
          </div>
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Vai trò trong nghiệm thu</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              CO CQ là một trong các hồ sơ bắt buộc khi nghiệm thu công trình.
              Chứng minh sản phẩm đạt tiêu chuẩn và đủ điều kiện đưa vào sử dụng.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Nội dung CO CQ" title="Thông tin trong CO CQ" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Tên sản phẩm và mã hiệu",
            "Tiêu chuẩn áp dụng (IEC 61439, TCVN 7994)",
            "Thông tin nhà sản xuất (PTC)",
            "Số chứng nhận và ngày cấp",
            "Chữ ký đại diện nhà sản xuất",
            "Danh sách thiết bị chính",
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-fluid-small text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Hồ sơ đi kèm" title="CO CQ đi kèm với hồ sơ nào?" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Hồ sơ giao hàng chuẩn PTC</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• CO CQ tủ điện</li>
              <li>• Biên bản Routine Test</li>
              <li>• Bản vẽ shop drawing đã duyệt</li>
              <li>• Danh sách khí cụ và nhà cung cấp</li>
              <li>• Hồ sơ bảo hành và hỗ trợ kỹ thuật</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Sử dụng cho nghiệm thu</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• Nghiệm thu công trình điện</li>
              <li>• Hồ sơ hoàn công</li>
              <li>• Kiểm tra của giám sát</li>
              <li>• Kiểm toán chất lượng (QC audit)</li>
              <li>• Bảo hiểm và bảo hành</li>
            </ul>
          </div>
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
        title="Nhận mẫu CO CQ & báo giá tủ điện"
        defaultNeed="tu-dien"
        sourcePage="mau-co-cq"
      />
    </>
  );
}