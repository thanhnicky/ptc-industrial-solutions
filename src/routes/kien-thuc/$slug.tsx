import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Calendar, Clock, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeading } from "@/components/site/Section";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { QuickSummary } from "@/components/site/QuickSummary";
import { ZaloButton, CallButton } from "@/components/site/ZaloButton";
import { LeadSection } from "@/components/site/LeadSection";
import { IMAGES } from "@/components/site/images";
import { KNOWLEDGE_ARTICLES } from "@/lib/site";
import { ArticleSchema, FAQSchema } from "@/components/seo/JsonLd";
import { RelatedProducts } from "@/components/site/RelatedProducts";
import { RelatedArticles } from "@/components/site/RelatedArticles";
import { IcwCalculator } from "@/components/site/IcwCalculator";
import { VsdCalculator } from "@/components/site/VsdCalculator";
import { CableTrayCalculator } from "@/components/site/CableTrayCalculator";

interface BodySection {
  heading: string;
  paragraphs?: string[];
  list?: { items: string[]; ordered?: boolean };
  table?: { headers: string[]; rows: string[][] };
  callout?: { type: "info" | "warning" | "tip"; title?: string; text: string };
}

interface ArticleType {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  datePublished: string;
  dateModified: string;
  quickAnswer: string;
  summary: string[];
  body: BodySection[];
  cover?: { src: string; og: string; alt: string; caption?: string };
}

export const Route = createFileRoute("/kien-thuc/$slug")({
  loader: ({ params }: { params: { slug: string } }) => {
    const article = KNOWLEDGE_ARTICLES.find((a) => a.slug === params.slug);
    if (!article) {
      throw notFound();
    }
    return { article: article as ArticleType };
  },
  head: ({ loaderData }: { loaderData?: { article: ArticleType } }) => {
    const article = loaderData?.article;
    if (!article) return {};

    const title = `${article.title} | Mr X.Bach PTC`;
    const desc = `${article.quickAnswer} Xem phân tích kỹ thuật chi tiết từ kỹ sư PTC.`;

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { property: "og:url", content: `https://www.tudienptc.vn/kien-thuc/${article.slug}` },
        { property: "article:published_time", content: article.datePublished },
        { property: "article:modified_time", content: article.dateModified },
        { property: "article:author", content: article.author },
        ...(article.cover
          ? [
              { property: "og:image", content: `https://www.tudienptc.vn${article.cover.og}` },
              { property: "og:image:secure_url", content: `https://www.tudienptc.vn${article.cover.og}` },
              { property: "og:image:type", content: "image/png" },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { property: "og:image:alt", content: article.cover.alt },
              { name: "twitter:image", content: `https://www.tudienptc.vn${article.cover.og}` },
              { name: "twitter:image:alt", content: article.cover.alt },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `https://www.tudienptc.vn/kien-thuc/${article.slug}` }],
    };
  },
  component: Page,
});

function Page() {
  const { article } = Route.useLoaderData() as { article: ArticleType };

  const faqs = [
    {
      question: `Làm sao để áp dụng các tiêu chuẩn trong bài viết này vào dự án thực tế?`,
      answer: `Quý kỹ sư hoặc nhà thầu có thể gửi sơ đồ đơn tuyến hoặc yêu cầu kỹ thuật trực tiếp cho Ban Kỹ thuật PTC qua Zalo hoặc Hotline để được hỗ trợ tính toán, rà soát dung sai và lựa chọn cấu hình thiết bị phù hợp nhất.`,
    },
    {
      question: `PTC có hỗ trợ cung cấp bản vẽ mẫu hoặc tài liệu kỹ thuật tham khảo không?`,
      answer: `Có. PTC sẵn sàng chia sẻ các bản vẽ bố trí Layout mẫu, sơ đồ nguyên lý điển hình và tài liệu tính toán thanh cái đồng cho các đơn vị tư vấn thiết kế và tổng thầu M&E.`,
    },
  ];

  return (
    <>
      <ArticleSchema
        title={article.title}
        description={article.quickAnswer}
        url={`/kien-thuc/${article.slug}`}
        datePublished={article.datePublished}
        dateModified={article.dateModified}
        authorName={article.author}
        image={article.cover?.og ?? "/logo-ptc.png"}
      />
      <FAQSchema items={faqs} />

      <PageHero
        title={article.title}
        subtitle={`Chuyên mục: ${article.category} · Biên soạn bởi ${article.author}`}
        image={IMAGES.switchboard}
      >
        <ZaloButton size="lg" location={`hero-article-${article.slug}`} label="Nhắn Zalo trao đổi với Kỹ sư" />
        <CallButton size="lg" location={`hero-article-${article.slug}`} variant="outlineLight" />
      </PageHero>

      <Section>
        <div className="mx-auto max-w-4xl space-y-10">
          <Breadcrumbs
            items={[
              { name: "Kiến thức kỹ thuật", item: "/kien-thuc" },
              { name: article.title, item: `/kien-thuc/${article.slug}` },
            ]}
          />

          {/* E-E-A-T Author Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4 text-fluid-overline text-muted-foreground">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-1.5 font-medium text-ink">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Tác giả: {article.author}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="size-3.5" aria-hidden="true" />
                Cập nhật: {article.dateModified}
              </span>
            </div>
          </div>

          {/* GEO/AIO Direct Answer (40-70 words) */}
          <div className="space-y-4">
            <h1 className="text-fluid-h3 font-bold tracking-tight text-ink sm:text-fluid-h2">
              {article.title}
            </h1>
            <div className="rounded-r-lg border-l-4 border-primary bg-muted/40 p-4 text-fluid-small leading-relaxed text-ink">
              <strong className="block font-semibold text-primary">Câu trả lời cốt lõi:</strong>
              <p className="mt-1">{article.quickAnswer}</p>
            </div>
          </div>

          {article.cover && (
            <figure className="not-prose overflow-hidden rounded-lg border border-border bg-card">
              <img
                src={article.cover.src}
                alt={article.cover.alt}
                width={1200}
                height={630}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
              {article.cover.caption && (
                <figcaption className="border-t border-border px-4 py-2 text-fluid-overline text-muted-foreground">
                  {article.cover.caption}
                </figcaption>
              )}
            </figure>
          )}

          <QuickSummary
            title="Tóm tắt nhanh các điểm quan trọng"
            bullets={article.summary}
          />

          {/* Mid-article CTA — capture lead trước khi reader rời đi */}
          <div className="not-prose flex flex-col gap-3 rounded-lg border border-primary/20 bg-primary/[0.03] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-fluid-small font-semibold text-ink">Cần áp dụng vào dự án cụ thể?</p>
              <p className="mt-0.5 text-fluid-overline text-muted-foreground">Gửi SLD/BOQ qua Zalo — Kỹ sư PTC phản hồi trong thời gian sớm nhất.</p>
            </div>
            <ZaloButton size="sm" location={`mid-article-${article.slug}`} label="Nhắn Zalo kỹ thuật" />
          </div>

          {/* Nội dung chuyên sâu — render động từ article.body */}
          <div className="prose prose-neutral max-w-none space-y-8">
            {article.body.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h2 className="text-fluid-h4 font-bold tracking-tight text-ink">{section.heading}</h2>

                {section.paragraphs?.map((p, pi) => (
                  <p key={pi} dangerouslySetInnerHTML={{ __html: p }} />
                ))}

                {section.list && (
                  section.list.ordered ? (
                    <ol className="space-y-2.5 list-decimal pl-5">
                      {section.list.items.map((item, li) => (
                        <li key={li} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                    </ol>
                  ) : (
                    <ul className="space-y-2.5 list-disc pl-5">
                      {section.list.items.map((item, li) => (
                        <li key={li} dangerouslySetInnerHTML={{ __html: item }} />
                      ))}
                    </ul>
                  )
                )}

                {section.table && (
                  <div className="overflow-x-auto not-prose rounded-lg border border-border">
                    <table className="w-full text-fluid-overline sm:text-fluid-small">
                      <thead>
                        <tr className="border-b border-border bg-secondary/50">
                          {section.table.headers.map((h, hi) => (
                            <th key={hi} className="px-4 py-3 text-left font-semibold text-ink">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, ri) => (
                          <tr key={ri} className="border-b border-border last:border-b-0">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-4 py-3 text-muted-foreground" dangerouslySetInnerHTML={{ __html: cell }} />
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.callout && (
                  <div
                    className={`not-prose rounded-r-lg border-l-4 p-4 ${
                      section.callout.type === "warning"
                        ? "border-amber-500 bg-amber-50/50"
                        : section.callout.type === "tip"
                        ? "border-emerald-500 bg-emerald-50/50"
                        : "border-primary bg-primary/5"
                    }`}
                  >
                    {section.callout.title && (
                      <p className="text-fluid-overline font-semibold tracking-wider uppercase text-ink">
                        {section.callout.title}
                      </p>
                    )}
                    <p className="mt-1 text-fluid-small leading-relaxed text-ink" dangerouslySetInnerHTML={{ __html: section.callout.text }} />
                  </div>
                )}
              </div>
            ))}

            <div className="rounded-lg border border-border/80 bg-muted/30 p-5 not-prose">
              <h3 className="text-fluid-overline font-semibold tracking-wider text-muted-foreground uppercase">Tuyên bố miễn trừ trách nhiệm kỹ thuật (Disclaimer)</h3>
              <p className="mt-1.5 text-fluid-small text-muted-foreground leading-relaxed">
                Các thông tin và hướng dẫn kỹ thuật trong bài viết được biên soạn nhằm mục đích tham khảo chung dựa trên các tiêu chuẩn hiện hành. Đối với từng dự án cụ thể, kỹ sư thiết kế cần đối chiếu với điều kiện thực tế của lưới điện và yêu cầu riêng của chủ đầu tư.
              </p>
            </div>
          </div>

          {/* Interactive Calculator — chỉ hiển thị cho bài có calculator */}
          {article.slug === "cach-tinh-dong-ngan-mach-icw-tu-msb" && (
            <div>
              <SectionHeading eyebrow="Công cụ tương tác" title="Tính dòng ngắn mạch Icw trực tiếp" />
              <div className="mt-4">
                <IcwCalculator />
              </div>
            </div>
          )}
          {article.slug === "roi-tu-mcc-dung-vsd-cho-bom-quat" && (
            <div>
              <SectionHeading eyebrow="Công cụ tương tác" title="Tính ROI biến tần VSD trực tiếp" />
              <div className="mt-4">
                <VsdCalculator />
              </div>
            </div>
          )}
          {article.slug === "chon-kich-thuoc-thang-mang-cap-he-so-lap-day" && (
            <div>
              <SectionHeading eyebrow="Công cụ tương tác" title="Tính kích thước thang máng cáp" />
              <div className="mt-4">
                <CableTrayCalculator />
              </div>
            </div>
          )}

          {/* FAQs */}
          <div>
            <SectionHeading eyebrow="Hỏi đáp kỹ thuật" title="Câu hỏi thường gặp liên quan đến chủ đề này" />
            <div className="mt-4 space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-lg border border-border bg-card p-5">
                  <h3 className="text-fluid-small font-semibold text-ink">{faq.question}</h3>
                  <p className="mt-2 text-fluid-small leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Về tác giả — E-E-A-T */}
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-card p-6 sm:flex-row sm:items-start">
            <span className="grid size-12 shrink-0 place-items-center rounded bg-primary font-mono text-fluid-small font-bold text-primary-foreground" aria-hidden="true">
              PTC
            </span>
            <div>
              <p className="eyebrow text-primary">Về tác giả</p>
              <h3 className="mt-1.5 text-fluid-body font-bold text-ink">{article.author}</h3>
              <p className="text-fluid-overline font-semibold tracking-wider text-muted-foreground uppercase">
                Đội ngũ kỹ sư PTC Switchboard
              </p>
              <p className="mt-2 text-fluid-small leading-relaxed text-muted-foreground">
                Đội ngũ kỹ sư PTC kế thừa hơn 10 năm kinh nghiệm cơ điện &amp; năng lượng của đội ngũ
                tiền thân Powertech — trực tiếp thiết kế, chọn thiết bị, lắp ráp và Routine Test tủ
                điện hạ thế theo IEC 61439-1/2 tại nhà máy ~ 3.000 m² ở TP.HCM. Xem thêm về{" "}
                <Link to="/gioi-thieu-ptc" className="font-medium text-primary underline-offset-4 hover:underline">
                  năng lực và hồ sơ pháp nhân PTC
                </Link>
                .
              </p>
            </div>
          </div>

          <RelatedProducts currentSlug={article.slug} />
          <RelatedArticles currentSlug={article.slug} category={article.category} />
        </div>
      </Section>

      <LeadSection
        title="Cần hỗ trợ tư vấn kỹ thuật chuyên sâu?"
        intro="Gửi bản vẽ hoặc câu hỏi kỹ thuật để các kỹ sư của PTC hỗ trợ làm rõ nhanh chóng."
        sourcePage={`article-${article.slug}`}
      />
    </>
  );
}
