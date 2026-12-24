import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";
import SiteEffects from "../../components/SiteEffects";
import Fit from "../../components/Fit";
import { POSTS, AUTHORS, getPost, formatDate } from "../../lib/posts";
import { CASES } from "../../lib/cases";
import { SERVICE_LINKS } from "../../lib/serviceLinks";
import { positioningLine, withPositioningFaq } from "../../lib/maaiPositioning";
import { Rich, plain, slugify, Toc, Callout, Stats, HBar, Donut, Steps, Compare, Rewrite, Code, Flow, Checklist, Cards } from "../blocks";
import "../insights.css";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: { absolute: post.seoTitle || `${post.title} | MAAI` },
    description: post.description,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: { title: post.seoTitle || post.title, description: post.description, images: [post.image], type: "article" },
  };
}

/* Fit-check line matched to the post's subject, so the ask reads as the next step
   from what the reader just learned. Industry first, then topic. */
function fitHeading(post) {
  const ind = post.industries || [];
  const top = post.topics || [];
  if (ind.includes("Logistics") || ind.includes("Supply chain")) return "Want more logistics enquiries from Google and AI search?";
  if (ind.includes("Real estate")) return "Want more valuations and enquiries from search?";
  if (ind.includes("Removals & Relocation")) return "Want more moving and storage enquiries from search?";
  if (top.includes("AEO/GEO")) return "Want to know if AI search can recommend your business?";
  return "Not sure if SEO is the right fit for you?";
}

/* Simple column chart: side-by-side columns per row, exact value on each column.
   Built for series with very different values, so nobody has to read a scale. */
function Chart({ block }) {
  const max = Math.max(...block.rows.flatMap((r) => r.values));
  const label = block.rows
    .map((r) => `${r.label}: ${r.values.map((v, i) => `${block.series[i].name} ${v.toLocaleString("en-GB")}`).join(", ")}`)
    .join(". ");
  return (
    <figure className="ins-chart">
      <div className="ins-chart-head">
        <span className="ins-chart-title">{block.title}</span>
        <span className="ins-legend">
          {block.series.map((s) => (
            <span key={s.name}><i style={{ background: s.color }} aria-hidden="true" />{s.name}</span>
          ))}
        </span>
      </div>
      <div className="ins-cols" role="img" aria-label={`Column chart. ${label}.`}>
        {block.rows.map((r) => (
          <div className="ins-col-group" key={r.label}>
            <div className="ins-col-plot">
              {r.values.map((v, i) => (
                <div className="ins-col" key={i}>
                  <span>{v.toLocaleString("en-GB")}</span>
                  <div style={{ height: `${Math.max(2, (v / max) * 100)}%`, background: block.series[i].color }} />
                </div>
              ))}
            </div>
            <span className="ins-col-label">{r.label}</span>
          </div>
        ))}
      </div>
      {block.source && (
        <figcaption>
          Source: {block.source.href ? <a href={block.source.href} target="_blank" rel="noopener noreferrer">{block.source.label}</a> : block.source.label}
          {block.source.note ? `, ${block.source.note}` : ""}
        </figcaption>
      )}
    </figure>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "h2":
      return <h2 id={slugify(block.text)}>{block.text}</h2>;
    case "callout":
      return <Callout block={block} />;
    case "stats":
      return <Stats block={block} />;
    case "hbar":
      return <HBar block={block} />;
    case "donut":
      return <Donut block={block} />;
    case "steps":
      return <Steps block={block} />;
    case "compare":
      return <Compare block={block} />;
    case "rewrite":
      return <Rewrite block={block} />;
    case "code":
      return <Code block={block} />;
    case "flow":
      return <Flow block={block} />;
    case "checklist":
      return <Checklist block={block} />;
    case "cards":
      return <Cards block={block} />;
    case "gallery":
      return (
        <figure className="ins-figure ins-gallery">
          <div>{block.images.map((im) => <img key={im.src} src={im.src} alt={im.alt || ""} loading="lazy" />)}</div>
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    case "quote":
      return (
        <figure className="ins-quote">
          <blockquote><p>{block.text}</p></blockquote>
          <figcaption>
            {block.href ? (
              <>
                <a href={block.href} target="_blank" rel="noopener noreferrer nofollow">{block.author}</a>
                {block.where ? ` on ${block.where}` : " on Reddit"}
              </>
            ) : (
              <><strong>{block.author}</strong>{block.where ? `, ${block.where}` : ""}</>
            )}
          </figcaption>
        </figure>
      );
    case "h3":
      return <h3 id={slugify(block.text)}>{block.text}</h3>;
    case "sources":
      return (
        <div className="ins-sources">
          <h2>Sources</h2>
          <ul>
            {block.items.map((it) => (
              <li key={it.href}><a href={it.href} target="_blank" rel="noopener noreferrer">{it.label}</a></li>
            ))}
          </ul>
        </div>
      );
    case "p":
      return <p><Rich text={block.text} /></p>;
    case "list":
    case "ol": {
      const Tag = block.type === "ol" ? "ol" : "ul";
      return (
        <Tag>
          {block.items.map((it, i) => (
            <li key={i}>
              {typeof it === "string" ? <Rich text={it} /> : (
                <>
                  {it.lead && (it.href ? <Link href={it.href}><strong>{it.lead}</strong></Link> : <strong>{it.lead}</strong>)} <Rich text={it.text} />
                </>
              )}
            </li>
          ))}
        </Tag>
      );
    }
    case "chart":
      return <Chart block={block} />;
    case "table":
      return (
        <div className="ins-table">
          <table>
            <thead><tr>{block.head.map((h, i) => <th scope="col" key={i}>{h}</th>)}</tr></thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>
                  <th scope="row"><Rich text={row[0]} /></th>
                  {row.slice(1).map((c, j) => <td key={j}><Rich text={c} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "view":
      if (!block.text) return null;
      return (
        <blockquote className="ins-view">
          <span>{block.title || "Our view"}</span>
          <p>{block.text}</p>
        </blockquote>
      );
    case "image":
      return (
        <figure className="ins-figure">
          <img src={block.src} alt={block.alt || ""} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    default:
      return null;
  }
}

export default async function InsightPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const author = AUTHORS[post.author];
  /* Further insights: other posts first, topped up with case studies so the
     section always shows three cards, matching "More case studies". */
  const further = [
    ...POSTS.filter((p) => p.slug !== post.slug).map((p) => ({
      href: `/insights/${p.slug}`, img: p.image, tag: p.topics.join(" · "), title: p.title, go: "Read insight",
    })),
    ...Object.entries(CASES).map(([s, c]) => ({
      href: `/case-studies/${s}`, img: c.img, tag: `Case study · ${c.tag}`, title: c.title || c.name, stat: c.stats?.[0], go: "Read case study",
    })),
  ].slice(0, 3);

  /* Link to the matching service page(s), placed just before the second H2 so it
     reads as part of the post rather than a footer. */
  const svc = SERVICE_LINKS[post.slug] || [];
  const serviceLine = svc.length
    ? `Need help putting this into practice? See our ${svc.map(([a, u]) => `[${a}](${u})`).join(" and ")}.`
    : "";
  /* What MAAI does, worded for the post's topic, in the same box as the service link
     and again as the last FAQ. */
  const boxText = [positioningLine(post), serviceLine].filter(Boolean).join(" ");
  const faq = withPositioningFaq(post);
  const h2s = post.body.map((b, i) => (b.type === "h2" ? i : -1)).filter((i) => i >= 0);
  const serviceAt = h2s[1] ?? h2s[0] ?? 0;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      image: `https://www.maai.agency${post.image}`,
      author: { "@type": author.org ? "Organization" : "Person", name: author.name, url: author.links[0]?.href },
      publisher: { "@type": "Organization", name: "MAAI", url: "https://www.maai.agency" },
      mainEntityOfPage: `https://www.maai.agency/insights/${post.slug}`,
    },
    faq.length > 0 && {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
    },
  ].filter(Boolean);

  return (
    <>
      <Nav />
      <main className="ins-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className="ins-post-hero">
          <img src={post.image} alt="" />
          <span className="ins-hero-tint" aria-hidden="true" />
          <div className="ins-post-hero-inner">
            <Link className="ins-back" href="/insights">← All insights</Link>
            <div className="ins-tags">
              {[...post.topics, ...post.industries].map((t) => <span key={t}>{t}</span>)}
            </div>
            <h1>{post.title}</h1>
            {post.description && <p className="ins-standfirst">{plain(post.description)}</p>}
            <div className="ins-byline">
              <img className={author.org ? "is-logo" : undefined} src={author.photo} alt={author.name} />
              <div>
                <span className="ins-byline-name">{author.name} <span>· {formatDate(post.date)}</span></span>
                <span className="ins-byline-role">
                  {author.role}
                  {author.links.map((l) => (
                    <span key={l.href}> · <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a></span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="ins-layout">
        <article className="ins-article">
          <p className="ins-intro"><Rich text={post.intro} /></p>
          {post.tldr?.length > 0 && (
            <aside className="ins-tldr" aria-label="Summary">
              <span>TLDR</span>
              <ul>{post.tldr.map((t, i) => <li key={i}><Rich text={t} /></li>)}</ul>
            </aside>
          )}
          <Fit compact heading={fitHeading(post)} idSuffix="-top" />
          <Toc body={post.body} />
          {post.body.map((b, i) => (
            <span key={i} style={{ display: "contents" }}>
              {i === serviceAt && boxText && <p className="ins-service"><Rich text={boxText} /></p>}
              <Block block={b} />
            </span>
          ))}

          {faq.length > 0 && (
            <>
              <h2>FAQ</h2>
              <div className="ins-faq">
                {faq.map((f, i) => (
                  <details key={i} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p><Rich text={f.a} /></p>
                  </details>
                ))}
              </div>
            </>
          )}
          <Fit compact heading={fitHeading(post)} idSuffix="-end" />
        </article>

        <aside className="ins-side" aria-label="Case studies">
          <div className="ins-side-inner">
            <p className="ins-side-h">Read our case studies</p>
            <div className="ins-side-list">
              {Object.entries(CASES).slice(0, 3).map(([s, c]) => (
                <Link className="ins-side-card" href={`/case-studies/${s}`} key={s}>
                  <div className="ins-side-media"><img src={c.img} alt="" loading="lazy" /></div>
                  <div className="ins-side-body">
                    <span className="ins-side-tag">{c.tag}</span>
                    <span className="ins-side-title">{c.title || c.name}</span>
                    {c.stats?.[0] && <span className="ins-side-stat"><b>{c.stats[0].v}</b> {c.stats[0].l}</span>}
                  </div>
                </Link>
              ))}
            </div>
            <div className="ins-side-cta">
              <p>Want results like these for your business?</p>
              <Link className="btn amber" href="/book">Let&apos;s talk</Link>
            </div>
          </div>
        </aside>
        </div>

        {further.length > 0 && (
          <section className="rel" aria-label="Further insights">
            <div className="wrap">
              <div className="rel-head">
                <h2>Further insights</h2>
                <Link className="cta-link" href="/insights">All insights <span aria-hidden="true">→</span></Link>
              </div>
              <div className="rel-grid">
                {further.map((f) => (
                  <Link className="rel-card" href={f.href} key={f.href}>
                    <div className="rel-media">
                      <img src={f.img} alt="" loading="lazy" />
                      <span className="rel-tint" aria-hidden="true" />
                    </div>
                    <div className="rel-body">
                      <span className="rel-tag">{f.tag}</span>
                      <h3>{f.title}</h3>
                      {f.stat && <span className="rel-stat"><b>{f.stat.v}</b> {f.stat.l}</span>}
                      <span className="rel-go">{f.go} <i aria-hidden="true">→</i></span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
