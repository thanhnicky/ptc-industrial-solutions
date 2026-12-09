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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5189659238!2d106.7756853!3d10.8198383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529c2c5c9f16d%3A0x2f8d6c5c5c5c5c5!2zMTMw!4m3!1i1024!2i768!4f13.1!3m3!1m2!1svi!2svn!4v1699999999999!5m2!1svi!2svn"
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
