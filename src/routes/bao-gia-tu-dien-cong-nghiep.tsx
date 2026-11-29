import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/Section";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { QuickSummary } from "@/components/site/QuickSummary";
import { ZaloButton } from "@/components/site/ZaloButton";
import { LeadForm } from "@/components/site/LeadForm";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema, BreadcrumbSchema } from "@/components/seo/JsonLd";
import { RelatedProducts } from "@/components/site/RelatedProducts";

const TITLE = "Báo giá Tủ điện MSB, MDB, ATS, MCC theo bản vẽ & BOQ | PTC";
const DESC =
  "Cấu thành giá tủ điện công nghiệp (MSB, MDB, ATS, MCC) theo ACB, thanh cái đồng, Form, IP. Ví dụ báo giá MSB 1600A, MDB 630A, ATS 400A. Gửi bản vẽ nhận báo giá nhanh.";

export const Route = createFileRoute("/bao-gia-tu-dien-cong-nghiep")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/bao-gia-tu-dien-cong-nghiep" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/bao-gia-tu-dien-cong-nghiep" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />
      <BreadcrumbSchema
        items={[
          { name: "Trang chủ", item: "https://www.tudienptc.vn" },
          { name: "Báo giá tủ điện", item: "https://www.tudienptc.vn/bao-gia-tu-dien-cong-nghiep" },
        ]}
      />

      <PageHero
        title="Báo giá tủ điện công nghiệp"
        subtitle="PTC không áp dụng bảng giá niêm yết đại trà mà tính toán chi phí chính xác theo sơ đồ đơn tuyến, cấu hình thiết bị và yêu cầu kỹ thuật từng dự án."
        image={IMAGES.switchboard}
      >
        <ZaloButton size="lg" location="hero-bao-gia-tu-dien" label="Nhắn Zalo gửi bản vẽ báo giá" />
      </PageHero>

      <Section>
        <div className="mx-auto max-w-4xl space-y-10">
          <Breadcrumbs items={[{ name: "Báo giá tủ điện", item: "/bao-gia-tu-dien-cong-nghiep" }]} />

          <div className="space-y-4">
            <h1 className="text-fluid-h3 font-bold tracking-tight text-ink sm:text-fluid-h2">
              Yêu cầu báo giá kỹ thuật tủ điện hạ thế cho công trình
            </h1>
            <p className="text-fluid-body leading-relaxed text-muted-foreground">
              Báo giá tủ điện công nghiệp tại PTC phụ thuộc vào: dòng định mức máy cắt chính, dòng chịu ngắn mạch Icw của thanh cái đồng, Form ngăn khoang (Form 1 đến 4b), cấp bảo vệ vỏ tủ IP, nhãn hiệu khí cụ đóng cắt chỉ định và mốc tiến độ thi công.
            </p>
          </div>

          <QuickSummary
            title="Nguyên tắc báo giá kỹ thuật tại PTC"
            bullets={[
              "Bóc tách theo đúng bản vẽ: Kỹ sư PTC rà soát từng ngăn lộ, tính toán độ phát nhiệt và khả năng chịu ngắn mạch.",
              "Đề xuất phương án tiết kiệm chi phí: Đưa ra các tùy chọn vật tư tương đương giúp nhà thầu tiết kiệm ngân sách mà vẫn đạt tiêu chuẩn IEC 61439.",
              "Phản hồi nhanh chóng: Gửi báo giá chi tiết kèm bảng bóc tách khối lượng và mốc tiến độ giao hàng.",
              "Cam kết thiết bị chính hãng: Đầy đủ chứng nhận CO/CQ từ nhà sản xuất khí cụ (Schneider, ABB, Mitsubishi, LS...).",
            ]}
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
            <div className="space-y-6">
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-fluid-body font-bold text-ink">Các hạng mục tủ điện PTC sản xuất:</h2>
                <ul className="mt-4 space-y-2.5 text-fluid-small text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Tủ điện tổng MSB đến 6300A (Form 1 đến 4b)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Tủ phân phối trung gian SDB & tủ phân phối nhánh DB</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Tủ điều khiển động cơ MCC & tủ biến tần VSD</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Tủ hòa đồng bộ máy phát điện & lưới</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Tủ điện năng lượng mặt trời Solar (DC/AC/Hòa lưới)</span>
                  </li>
                </ul>
                <div className="mt-6 border-t border-border pt-4">
                  <ZaloButton size="default" location="bao-gia-tu-dien-sidebar" />
                </div>
              </div>

              {/* Ví dụ cấu thành giá */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-fluid-body font-bold text-ink mb-4">Ví dụ cấu thành giá tủ điện</h2>
                <p className="text-fluid-overline text-muted-foreground mb-4">
                  Giá tủ điện phụ thuộc vào cấu hình thiết bị, dòng định mức, Form ngăn khoang và cấp bảo vệ IP. Dưới đây là ví dụ cấu thành giá tham khảo:
                </p>

                <div className="space-y-4">
                  {/* Ví dụ 1: MSB 1600A */}
                  <div className="rounded border border-border bg-muted/30 p-4">
                    <h3 className="text-fluid-small font-semibold text-ink mb-2">Ví dụ 1: Tủ MSB 1600A (Form 2b, IP42)</h3>
                    <div className="text-fluid-overline space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>ACB chính 1600A (Schneider/ABB)</span>
                        <span className="font-medium text-ink">~35-40%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Thanh cái đồng (Icw 50kA)</span>
                        <span className="font-medium text-ink">~15-20%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vỏ tủ sơn tĩnh điện</span>
                        <span className="font-medium text-ink">~8-12%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MCCB nhánh, phụ kiện, đi dây</span>
                        <span className="font-medium text-ink">~20-25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lắp ráp, Routine Test, hồ sơ</span>
                        <span className="font-medium text-ink">~8-10%</span>
                      </div>
                    </div>
                  </div>

                  {/* Ví dụ 2: MDB 630A */}
                  <div className="rounded border border-border bg-muted/30 p-4">
                    <h3 className="text-fluid-small font-semibold text-ink mb-2">Ví dụ 2: Tủ MDB 630A (Form 2b, IP42)</h3>
                    <div className="text-fluid-overline space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>MCCB chính 630A</span>
                        <span className="font-medium text-ink">~30-35%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Thanh cái đồng (Icw 35kA)</span>
                        <span className="font-medium text-ink">~12-18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vỏ tủ sơn tĩnh điện</span>
                        <span className="font-medium text-ink">~10-15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>MCCB nhánh, phụ kiện</span>
                        <span className="font-medium text-ink">~25-30%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lắp ráp, Routine Test</span>
                        <span className="font-medium text-ink">~10-12%</span>
                      </div>
                    </div>
                  </div>

                  {/* Ví dụ 3: ATS 400A */}
                  <div className="rounded border border-border bg-muted/30 p-4">
                    <h3 className="text-fluid-small font-semibold text-ink mb-2">Ví dụ 3: Tủ ATS 400A (4P, chuyển nguồn lưới - máy phát)</h3>
                    <div className="text-fluid-overline space-y-1 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>ATS 4P 400A hoặc 2×MCCB 400A + Controller</span>
                        <span className="font-medium text-ink">~40-45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Thanh cái đồng, vỏ tủ</span>
                        <span className="font-medium text-ink">~15-20%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Relay điều khiển, phụ kiện</span>
                        <span className="font-medium text-ink">~20-25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Lắp ráp, Routine Test</span>
                        <span className="font-medium text-ink">~12-15%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-r-lg border-l-4 border-amber-500 bg-amber-50/50 p-3">
                  <p className="text-fluid-overline text-ink">
                    <strong>Lưu ý:</strong> Phần trăm trên là tham khảo dựa trên cấu hình tiêu chuẩn. Giá thực tế thay đổi theo hãng thiết bị chỉ định (Schneider/ABB/LS/Mitsubishi), cấp Form (Form 3b/4b tốn kém hơn Form 2b), cấp IP (IP54/IP65 tốn kém hơn IP42) và tiến độ giao hàng.
                  </p>
                </div>
              </div>

              {/* Yếu tố ảnh hưởng giá */}
              <div className="rounded-lg border border-border bg-card p-6">
                <h2 className="text-fluid-body font-bold text-ink mb-4">Yếu tố làm tăng hoặc giảm giá tủ điện</h2>
                <div className="space-y-3 text-fluid-overline text-muted-foreground">
                  <div className="flex gap-2">
                    <ShieldAlert className="size-4 shrink-0 text-amber-500 mt-0.5" />
                    <div>
                      <span className="font-medium text-ink">Tăng giá:</span> Hãng thiết bị cao cấp (Schneider/ABB), Form 3b/4b{" "}
                      <Link
                        to="/kien-thuc/so-sanh-form-tu-dien-form-1-2b-3b-4b"
                        className="text-fluid-overline font-medium text-primary hover:underline"
                      >
                        (Xem chi tiết)
                      </Link>
                      , IP54/IP65, Icw cao (65-100kA), thiết bị nhập khẩu, tiến độ gấp.
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-500 mt-0.5" />
                    <div>
                      <span className="font-medium text-ink">Giảm giá:</span> Đồng bộ hãng thiết bị LS/Mitsubishi, Form 2b, IP31/IP42, Icw tiêu chuẩn (25-50kA), tiến độ bình thường, đơn hàng số lượng lớn.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <LeadForm defaultNeed="tu-dien" sourcePage="bao-gia-tu-dien" />
          </div>

          {/* Checklist gửi bản vẽ */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-fluid-body font-bold text-ink mb-4">Checklist thông tin cần cung cấp để nhận báo giá nhanh</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                "Sơ đồ đơn tuyến (Single-line diagram) hoặc bản vẽ bố trí Layout",
                "Bảng khối lượng thiết bị (BOQ) hoặc danh mục vật tư",
                "Công suất trạm biến áp (kVA) hoặc dòng MSB dự kiến",
                "Chỉ định hãng thiết bị (Schneider/ABB/LS/Mitsubishi) hoặc để PTC đề xuất",
                "Cấp Form ngăn khoang yêu cầu (Form 1/2b/3b/4b)",
                "Cấp bảo vệ vỏ tủ IP theo vị trí lắp đặt",
                "Mốc tiến độ giao hàng hoặc ngày đóng điện dự kiến",
                "Yêu cầu hồ sơ nghiệm thu (CO/CQ, Routine Test, As-built...)",
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-fluid-small text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-fluid-overline text-muted-foreground">
                Gửi thông tin qua Zalo hoặc form bên cạnh. Kỹ sư PTC sẽ bóc tách và phản hồi báo giá chi tiết trong 24-48h.
              </p>
            </div>
          </div>

          {/* Quy trình báo giá */}
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-fluid-body font-bold text-ink mb-4">Quy trình từ gửi bản vẽ đến nhận báo giá</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { step: "01", title: "Gửi bản vẽ/BOQ", desc: "Qua Zalo, Hotline hoặc form liên hệ" },
                { step: "02", title: "Kỹ sư PTC rà soát", desc: "Kiểm tra thông số thiếu, tính toán Icw, đề xuất hãng thiết bị" },
                { step: "03", title: "Báo giá chi tiết", desc: "Gửi bảng bóc tách khối lượng và giá từng hạng mục" },
                { step: "04", title: "Thảo luận & Chốt", desc: "Điều chỉnh cấu hình, tiến độ và thanh toán" },
              ].map((item) => (
                <div key={item.step} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center bg-primary text-fluid-overline font-bold text-primary-foreground">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="text-fluid-small font-semibold text-ink">{item.title}</h4>
                    <p className="text-fluid-overline text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <RelatedProducts currentSlug="tu-dien" type="electrical" />
        </div>
      </Section>
    </>
  );
}
