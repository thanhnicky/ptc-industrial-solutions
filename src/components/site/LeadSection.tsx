import { CONTACT } from "@/lib/site";
import { LeadForm } from "./LeadForm";
import { Section, SectionHeading } from "./Section";

export function LeadSection({
  title = "Yêu cầu báo giá & tư vấn dự án",
  intro = "Để lại thông tin dự án, chúng tôi sẽ liên hệ lại trong thời gian sớm nhất để hỗ trợ báo giá và tư vấn giải pháp tủ điện & thang máng cáp phù hợp.",
  defaultNeed = "khac",
  sourcePage,
}: {
  title?: string;
  intro?: string;
  defaultNeed?: string;
  sourcePage: string;
}) {
  return (
    <Section id="bao-gia" tone="muted">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div>
          <SectionHeading eyebrow="Liên hệ nhanh" title={title} desc={intro} />
          <dl className="space-y-4 text-fluid-small">
            <div>
              <dt className="text-fluid-overline font-semibold tracking-wider text-muted-foreground uppercase font-mono">Hotline CSKH (24/7)</dt>
              <dd className="mt-1 font-semibold text-ink tech-value">{CONTACT.hotline}</dd>
            </div>
            <div>
              <dt className="text-fluid-overline font-semibold tracking-wider text-muted-foreground uppercase font-mono">Email</dt>
              <dd className="mt-1 font-semibold text-ink">{CONTACT.email}</dd>
            </div>
            <div>
              <dt className="text-fluid-overline font-semibold tracking-wider text-muted-foreground uppercase font-mono">Nhà máy</dt>
              <dd className="mt-1 text-muted-foreground leading-relaxed">{CONTACT.factory}</dd>
            </div>
          </dl>
          <div className="mt-6 rounded-lg overflow-hidden border border-border shadow-2xs">
            <iframe
              src={CONTACT.mapEmbed}
              width="100%"
              height="250"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nhà Máy Sản Xuất Tủ Điện Công Nghiệp PTC"
            />
          </div>
        </div>
        <LeadForm defaultNeed={defaultNeed} sourcePage={sourcePage} />
      </div>
    </Section>
  );
}
