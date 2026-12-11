import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight } from "lucide-react";

const TITLE = "Báo giá tủ MSB 4000A theo BOQ | PTC";
const DESC =
  "Báo giá tủ điện MSB 4000A theo BOQ và bản vẽ. PTC sản xuất tủ phân phối tổng hạ thế chuẩn IEC 61439, giao hàng đúng tiến độ.";

export const Route = createFileRoute("/bao-gao/tu-msb/4000a")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/bao-gao/tu-msb/4000a" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/bao-gao/tu-msb/4000a" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Báo giá tủ MSB 4000A theo BOQ"
        subtitle="Báo giá chi tiết tủ phân phối tổng MSB 4000A theo BOQ và bản vẽ kỹ thuật. PTC là nhà sản xuất trực tiếp, giao hàng đúng tiến độ."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Thông số kỹ thuật" title="Thông số tiêu biểu tủ MSB 4000A" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Thông số điện</h3>
            <dl className="space-y-3 text-fluid-small">
              <div className="flex justify-between border-b border-border pb-2">
                <dt className="font-medium text-ink">Dòng định mức</dt>
                <dd className="text-muted-foreground">4000A</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <dt className="font-medium text-ink">Điện áp định mức</dt>
                <dd className="text-muted-foreground">≤ 1000V AC</dd>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <dt className="font-medium text-ink">Icw chịu ngắn mạch</dt>
                <dd className="text-muted-foreground">80kA/1s</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-medium text-ink">Cấp bảo vệ</dt>
                <dd className="text-muted-foreground">IP42/IP54</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Cấu hình tiêu chuẩn</h3>
            <ul className="space-y-3 text-fluid-small">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Form 3b/4b, vách ngăn tủ theo IEC 61439-2</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Thanh cái đồng dày 5mm, chịu ngắn mạch cao</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Khí cụ ABB/Schneider/Mitsubishi chính hãng</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                <span>Sơn tĩnh điện RAL 7032/7035, vỏ tôn 2.5mm</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Yêu cầu báo giá" title="Những thông tin cần có để báo giá chính xác" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Thông tin bắt buộc</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• Single-line diagram (SLD) hoặc bản vẽ điện</li>
              <li>• Danh sách khí cụ (bill of materials)</li>
              <li>• Dòng định mức và cấu hình Form</li>
              <li>• Số lượng tủ và mốc tiến độ</li>
            </ul>
          </div>
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Thông tin tham khảo</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• Địa điểm lắp đặt và điều kiện môi trường</li>
              <li>• Yêu cầu cấp bảo vệ IP</li>
              <li>• Loại khí cụ ưa thích (nếu có)</li>
              <li>• Tiêu chuẩn nghiệm thu áp dụng</li>
            </ul>
          </div>
        </div>
        <div className="mt-8">
          <a
            href="/gui-ban-ve-boq"
            className="inline-flex items-center gap-2 rounded-md bg-[#dc3127] !text-white shadow-sm hover:bg-[#c02920] transition-all font-semibold px-5 py-2.5 text-fluid-small"
          >
            Gửi bản vẽ & BOQ nhận báo giá <ArrowRight className="size-4" />
          </a>
        </div>
      </Section>

      <LeadSection
        title="Báo giá tủ MSB 4000A theo BOQ"
        defaultNeed="tu-dien"
        sourcePage="bao-gao-tu-msb-4000a"
      />
    </>
  );
}