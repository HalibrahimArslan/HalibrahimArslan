#!/usr/bin/env python3
"""Profil README'sindeki SVG görselleri üretir.

Kullanım:  python3 assets/generate.py
Renkler aşağıdaki palet sabitlerinden gelir. Kart metnini değiştirmek için
CARDS listesini düzenleyip betiği yeniden çalıştır.
"""
from pathlib import Path
from html import escape

OUT = Path(__file__).parent

# Kurumsal ve canlı palet: derin lacivert zemin, elektrik mavisi ekseni
INK, INK2, LINE = "#070d1f", "#0e1834", "#22345e"
TEXT, SOFT, MUTED = "#f5f8ff", "#c8d4ee", "#8796bd"
C1, C2, C3, C4, C5 = "#00d4ff", "#1f6bff", "#6a4dff", "#b24bff", "#00e5a0"
SANS = "'Segoe UI',-apple-system,BlinkMacSystemFont,Helvetica,Arial,sans-serif"
MONO = "ui-monospace,SFMono-Regular,'JetBrains Mono',Consolas,Menlo,monospace"


def hexagon(cx, cy, r):
    pts = [(cx - r / 2, cy - r * 0.866), (cx + r / 2, cy - r * 0.866), (cx + r, cy),
           (cx + r / 2, cy + r * 0.866), (cx - r / 2, cy + r * 0.866), (cx - r, cy)]
    return " ".join(f"{x:.1f},{y:.1f}" for x, y in pts)


# ---------------------------------------------------------------- header
def header():
    W, H = 1200, 340
    floats = [(1010, 90, 46, C2, 0), (1110, 200, 30, C1, 1.2), (930, 230, 22, C3, 2.1),
              (1060, 300, 16, C5, .6), (860, 120, 12, C4, 1.7)]
    hexes = "\n".join(
        f'<polygon class="f" style="animation-delay:-{d}s" points="{hexagon(x, y, r)}" '
        f'fill="none" stroke="{c}" stroke-width="2" opacity=".7"/>'
        for x, y, r, c, d in floats)
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="Halil İbrahim Arslan, Senior Java Engineer">
<defs>
  <linearGradient id="g" x1="0" x2="1">
    <stop offset="0" stop-color="{C1}"/><stop offset=".4" stop-color="{C2}"/>
    <stop offset=".75" stop-color="{C3}"/><stop offset="1" stop-color="{C4}"/>
  </linearGradient>
  <radialGradient id="glow1" cx=".85" cy="0" r=".7"><stop offset="0" stop-color="{C2}" stop-opacity=".45"/><stop offset="1" stop-color="{C2}" stop-opacity="0"/></radialGradient>
  <radialGradient id="glow2" cx="0" cy="1" r=".6"><stop offset="0" stop-color="{C1}" stop-opacity=".18"/><stop offset="1" stop-color="{C1}" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="{LINE}" stroke-width=".6" opacity=".45"/></pattern>
  <clipPath id="clip"><rect width="{W}" height="{H}" rx="22"/></clipPath>
</defs>
<style>
  .f{{animation:float 7s ease-in-out infinite;transform-box:fill-box;transform-origin:center}}
  @keyframes float{{0%,100%{{transform:translateY(0) rotate(0)}}50%{{transform:translateY(-12px) rotate(8deg)}}}}
  .bar{{animation:grow 1.4s cubic-bezier(.2,.8,.2,1) both .3s;transform-origin:left}}
  @keyframes grow{{from{{transform:scaleX(0)}}to{{transform:scaleX(1)}}}}
  .in{{animation:up .9s ease both}} .d1{{animation-delay:.15s}} .d2{{animation-delay:.35s}} .d3{{animation-delay:.55s}}
  @keyframes up{{from{{opacity:0;transform:translateY(10px)}}to{{opacity:1;transform:none}}}}
  .cur{{animation:blink 1.1s steps(1) infinite}} @keyframes blink{{50%{{opacity:0}}}}
  @media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}
</style>
<g clip-path="url(#clip)">
  <rect width="{W}" height="{H}" fill="{INK}"/>
  <rect width="{W}" height="{H}" fill="url(#grid)"/>
  <rect width="{W}" height="{H}" fill="url(#glow1)"/>
  <rect width="{W}" height="{H}" fill="url(#glow2)"/>
  {hexes}
  <g transform="translate(1010 90)">
    <polygon points="{hexagon(0, 0, 26)}" fill="{INK2}" stroke="{C1}" stroke-width="3" stroke-linejoin="round"/>
  </g>
  <rect y="{H - 6}" width="{W}" height="6" fill="url(#g)"/>
</g>
<rect x=".5" y=".5" width="{W - 1}" height="{H - 1}" rx="22" fill="none" stroke="{LINE}"/>

<g font-family="{MONO}" font-size="17" class="in">
  <text x="64" y="84" fill="{MUTED}"><tspan fill="{C1}">~/</tspan>backend <tspan fill="{C4}">❯</tspan> whoami<tspan class="cur" fill="{C1}"> ▍</tspan></text>
</g>
<text x="62" y="152" font-family="{SANS}" font-size="58" font-weight="800" fill="{TEXT}" class="in d1" letter-spacing="-1">Halil İbrahim Arslan</text>
<rect class="bar" x="64" y="172" width="340" height="5" rx="2.5" fill="url(#g)"/>
<text x="64" y="218" font-family="{SANS}" font-size="27" font-weight="600" fill="url(#g)" class="in d2">Senior Java Engineer</text>
<g font-family="{SANS}" font-size="18" fill="{SOFT}" class="in d3">
  <text x="64" y="260">Spring Boot ile backend sistemleri · DDD &amp; hexagonal mimari</text>
  <text x="64" y="288">RabbitMQ ile olay tabanlı entegrasyon · Testcontainers ile gerçek testler</text>
</g>
</svg>'''
    (OUT / "header.svg").write_text(svg, encoding="utf-8")


# ---------------------------------------------------------------- cards
CARDS = [
    dict(slug="open-wms", name="Open WMS", tag="★ AMİRAL GEMİSİ", color=C1, width=880,
         lines=["ERP'den bağımsız, uçtan uca depo yönetim sistemi.",
                "Mal kabul → adresleme → toplama → sayım → sevkiyat."],
         stack=["Java 25", "Spring Boot 4", "Spring Security", "Statemachine", "Hibernate Envers",
                "Liquibase", "PostgreSQL", "Testcontainers", "React"]),
    dict(slug="rabbit-lab", name="rabbit-lab", tag="EVENT-DRIVEN", color=C2,
         lines=["Transactional outbox + SKIP LOCKED, at-least-once",
                "teslim, idempotent tüketici, ArchUnit korumalı mimari."],
         stack=["Java 21", "RabbitMQ", "PostgreSQL", "Cucumber", "Testcontainers"]),
    dict(slug="hexagonal-101", name="hexagonal-101", tag="ARCHITECTURE", color=C3,
         lines=["Hexagonal mimariyle sipariş servisi: değişmez domain,",
                "Spring'siz application katmanı, katman başına testler."],
         stack=["Java 17", "Spring Boot 4.1", "JPA", "JUnit 5"]),
    dict(slug="spring-retry-recovery", name="spring-retry-recovery", tag="RESILIENCE", color=C4,
         lines=["Spring Retry ile yeniden deneme, üstel backoff",
                "ve @Recover ile kurtarma senaryoları."],
         stack=["Java 21", "Spring Boot", "Spring Retry", "AOP"]),
    dict(slug="graphql-spring-boot", name="graphql-spring-boot", tag="API", color=C5,
         lines=["Spring for GraphQL ile şema öncelikli API",
                "tasarımı ve Spring Data JPA entegrasyonu."],
         stack=["Java 17", "Spring for GraphQL", "Spring Data JPA"]),
    dict(slug="release-manager", name="Release-Manager", tag="FULL-STACK", color=C2,
         lines=["Birleşmiş MR/PR'lardan ekran görüntülü sürüm dokümanı;",
                "web, sunum, Markdown ve PDF çıktısı."],
         stack=["NestJS", "Prisma", "React", "Playwright"]),
    dict(slug="prisma-audit", name="prisma-audit", tag="OPEN SOURCE · NPM", color=C1,
         lines=["Hibernate Envers yaklaşımını Prisma'ya taşır:",
                "*Aud tabloları, Revision kaydı, AuditReader."],
         stack=["TypeScript", "Prisma", "Node.js CLI"]),
]


def card(c):
    W, H = c.get("width", 440), 180
    x, chips = 24, []
    for s in c["stack"]:
        w = int(len(s) * 7.4 + 18)
        if x + w > W - 20:
            break
        chips.append(f'<rect x="{x}" y="138" width="{w}" height="24" rx="12" fill="{INK}" stroke="{LINE}"/>'
                     f'<text x="{x + w / 2}" y="154.5" text-anchor="middle">{escape(s)}</text>')
        x += w + 8
    lines = "".join(f'<text x="24" y="{96 + i * 22}">{escape(l)}</text>' for i, l in enumerate(c["lines"]))
    name_size = 24 if len(c["name"]) < 18 else 21
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-label="{escape(c['name'])}">
<defs>
  <radialGradient id="r" cx="1" cy="0" r=".9"><stop offset="0" stop-color="{c['color']}" stop-opacity=".26"/><stop offset="1" stop-color="{c['color']}" stop-opacity="0"/></radialGradient>
  <clipPath id="k"><rect width="{W}" height="{H}" rx="16"/></clipPath>
</defs>
<g clip-path="url(#k)">
  <rect width="{W}" height="{H}" fill="{INK2}"/>
  <rect width="{W}" height="{H}" fill="url(#r)"/>
  <rect width="5" height="{H}" fill="{c['color']}"/>
  <polygon points="{hexagon(W - 38, 38, 15)}" fill="none" stroke="{c['color']}" stroke-width="2.2" stroke-linejoin="round"/>
</g>
<rect x=".5" y=".5" width="{W - 1}" height="{H - 1}" rx="16" fill="none" stroke="{LINE}"/>
<text x="24" y="34" font-family="{MONO}" font-size="11.5" font-weight="700" letter-spacing="1.6" fill="{c['color']}">{escape(c['tag'])}</text>
<text x="24" y="66" font-family="{SANS}" font-size="{name_size}" font-weight="700" fill="{TEXT}">{escape(c['name'])}</text>
<g font-family="{SANS}" font-size="14.5" fill="{SOFT}">{lines}</g>
<g font-family="{MONO}" font-size="11.5" fill="{MUTED}">{"".join(chips)}</g>
</svg>'''
    (OUT / "cards" / f"{c['slug']}.svg").write_text(svg, encoding="utf-8")


# ---------------------------------------------------------------- divider
def divider():
    W, H = 1200, 24
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
<defs><linearGradient id="g" x1="0" x2="1">
<stop offset="0" stop-color="{C1}" stop-opacity="0"/><stop offset=".25" stop-color="{C1}"/>
<stop offset=".5" stop-color="{C2}"/><stop offset=".75" stop-color="{C3}"/>
<stop offset="1" stop-color="{C4}" stop-opacity="0"/></linearGradient></defs>
<rect y="11" width="{W}" height="2" fill="url(#g)"/>
<polygon points="{hexagon(600, 12, 9)}" fill="{INK}" stroke="{C1}" stroke-width="2"/>
</svg>'''
    (OUT / "divider.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    (OUT / "cards").mkdir(exist_ok=True)
    header()
    divider()
    for c in CARDS:
        card(c)
    print("ok")
