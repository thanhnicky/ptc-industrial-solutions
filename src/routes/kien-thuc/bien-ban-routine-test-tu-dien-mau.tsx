import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { OrganizationSchema } from "@/components/seo/JsonLd";
import { CheckCircle2, ArrowRight, FileText } from "lucide-react";

const TITLE = "Biên bản Routine Test tủ điện mẫu IEC 61439 | PTC";
const DESC =
  "Mẫu biên bản Routine Test tủ điện hạ thế theo IEC 61439. PTC thực hiện thử nghiệm 100% trước xuất xưởng, có biên bản đầy đủ.";

export const Route = createFileRoute("/kien-thuc/bien-ban-routine-test-tu-dien-mau")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.tudienptc.vn/kien-thuc/bien-ban-routine-test-tu-dien-mau" },
    ],
    links: [{ rel: "canonical", href: "https://www.tudienptc.vn/kien-thuc/bien-ban-routine-test-tu-dien-mau" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <OrganizationSchema />

      <PageHero
        title="Biên bản Routine Test tủ điện mẫu"
        subtitle="Mẫu biên bản thử nghiệm Routine Test cho tủ điện hạ thế theo IEC 61439-1/2. PTC thực hiện 100% routine test trước khi xuất xưởng."
        image={IMAGES.switchboard}
      />

      <Section>
        <SectionHeading eyebrow="Routine Test" title="Routine Test là gì?" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Định nghĩa</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              Routine Test (RT) là các thử nghiệm bắt buộc thực hiện trên mỗi cụm tủ điện
              (assembly) trước khi xuất xưởng, theo yêu cầu của IEC 61439-1 mục 10.1.
              Mục đích là xác minh tính năng và an toàn của cụm tủ.
            </p>
          </div>
          <div>
            <h3 className="text-fluid-body font-bold text-ink mb-4">Khi nào thực hiện?</h3>
            <p className="text-fluid-small leading-relaxed text-muted-foreground">
              Routine Test bắt buộc thực hiện trên 100% sản phẩm trước khi xuất xưởng.
              PTC thực hiện RT tại nhà máy, ghi biên bản đầy đủ và bàn giao kèm hồ sơ nghiệm thu.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Nội dung biên bản" title="Các hạng mục kiểm tra trong Routine Test" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[
            "Kiểm tra cách điện (Insulation test)",
            "Kiểm tra liên tục mạch bảo vệ (PE continuity)",
            "Kiểm tra chức năng điều khiển và chỉ thị",
            "Kiểm tra đóng mở khí cụ thủy lực/điện",
            "Kiểm tra độ bền điện môi",
            "Kiểm tra độ tăng nhiệt (nếu yêu cầu)",
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span className="text-fluid-small text-muted-foreground">{item}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Hồ sơ bàn giao" title="Biên bản Routine Test được bàn giao kèm" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Nội dung biên bản</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• Thông tin tủ (tên, mã, dòng định mức)</li>
              <li>• Kết quả từng hạng mục kiểm tra</li>
              <li>• Số đo cách điện, điện trở mạch bảo vệ</li>
              <li>• Chữ ký kỹ sư và quản lý chất lượng</li>
              <li>• Ngày thực hiện và mã số biên bản</li>
            </ul>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <h3 className="text-fluid-body font-bold text-ink mb-4">Ý nghĩa với chủ đầu tư</h3>
            <ul className="space-y-2 text-fluid-small">
              <li>• Xác minh tủ điện đạt tiêu chuẩn IEC 61439</li>
              <li>• Phục vụ nghiệm thu và hồ sơ hoàn công</li>
              <li>• Bằng chứng chất lượng khi xảy ra sự cố</li>
              <li>• Giảm rủi ro cho giám sát và tư vấn giám sát</li>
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
        title="Nhận mẫu biên bản Routine Test & báo giá tủ điện"
        defaultNeed="tu-dien"
        sourcePage="bien-ban-routine-test"
      />
    </>
  );
}