<a href="https://halibrahimarslan.github.io/HalibrahimArslan/">
  <img src="assets/header.svg" alt="Halil İbrahim Arslan · Senior Java Engineer" width="100%"/>
</a>

<p align="center">
  <a href="https://halibrahimarslan.github.io/HalibrahimArslan/"><img src="https://img.shields.io/badge/Portfolyo-070d1f?style=for-the-badge&logo=googlechrome&logoColor=00d4ff" alt="Portfolyo"/></a>
  <a href="mailto:arslan.halibrahim@gmail.com"><img src="https://img.shields.io/badge/arslan.halibrahim@gmail.com-070d1f?style=for-the-badge&logo=gmail&logoColor=1f6bff" alt="E-posta"/></a>
  <img src="https://img.shields.io/badge/Senior_Java_pozisyonlarına_açığım-070d1f?style=for-the-badge&logo=openjdk&logoColor=00e5a0" alt="Senior Java pozisyonlarına açığım"/>
</p>

```java
public record Engineer(String name, String role, Set<String> focus) {}

var me = new Engineer(
    "Halil İbrahim Arslan",
    "Senior Java Engineer",
    Set.of("Spring Boot", "DDD & Hexagonal", "Event-driven / RabbitMQ",
           "Testcontainers ile gerçek testler", "Next.js & React (gerektiğinde)")
);
```

Java ve Spring Boot ile backend sistemleri tasarlıyorum. Domain'i altyapıdan ayırmayı, entegrasyonu olaylarla güvenilir kılmayı ve testleri mock'a değil **gerçek veritabanı ve kuyruğa** karşı koşturmayı seviyorum. Gerektiğinde Next.js ve React ile ön yüzü de üstleniyorum.

<img src="assets/divider.svg" width="100%" alt=""/>

## ⭐ Amiral gemisi

<a href="https://github.com/HalibrahimArslan/open-wms"><img src="assets/cards/open-wms.svg" alt="Open WMS" width="100%"/></a>

Mal kabulden adreslemeye, toplamadan sayım ve sevkiyata kadar depo operasyonlarını yöneten, ERP'den bağımsız bir depo yönetim sistemi. Spring Boot [backend](https://github.com/HalibrahimArslan/open-wms) ve React [arayüz](https://github.com/HalibrahimArslan/open-wms-app) ayrı depolarda; Docker Compose ile tek komutta ayağa kalkıyor.

| | |
| :-- | :-- |
| 🔌 **ERP'den bağımsız çekirdek** | Mikro ve Uyumsoft entegrasyonları tek bir `ErpOrderGateway` sözleşmesinin adaptörleri. Yeni ERP = bu arayüzü uygulayan bir servis; ERP yoksa sistem yerel veriyle çalışır. |
| 🔁 **İş akışları** | Benzersiz barkodun yaşam döngüsü Spring Statemachine ile, toplama adresi seçimi Strategy deseniyle yönetilir. |
| 🧱 **Altyapı** | Hibernate Envers ile denetim kaydı, Spring Security + JWT, JCache önbellek, Liquibase şema yönetimi. |
| 🧪 **Test** | Testcontainers üzerinde PostgreSQL 18 ile entegrasyon testleri; API sözleşme testleri yanıtları kayıtlı snapshot'larla karşılaştırır. |
| 📈 **Canlı ortam** | Actuator + Prometheus, Sentry, yapılandırılmış loglar, MinIO, WebSocket bildirimleri, gömülü Metabase raporları. |

<img src="assets/divider.svg" width="100%" alt=""/>

## 🧩 Öne çıkan projeler

<table>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/queue-app"><img src="assets/cards/rabbit-lab.svg" alt="rabbit-lab" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/hexagonal-101"><img src="assets/cards/hexagonal-101.svg" alt="hexagonal-101" width="100%"/></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/spring-retry-recovery"><img src="assets/cards/spring-retry-recovery.svg" alt="spring-retry-recovery" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/graphql-spring-boot"><img src="assets/cards/graphql-spring-boot.svg" alt="graphql-spring-boot" width="100%"/></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/Release-Manager"><img src="assets/cards/release-manager.svg" alt="Release-Manager" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/prisma-audit"><img src="assets/cards/prisma-audit.svg" alt="prisma-audit" width="100%"/></a></td>
  </tr>
</table>

<img src="assets/divider.svg" width="100%" alt=""/>

## 🛠️ Araç kutusu

<table>
  <tr>
    <td align="center" width="33%"><b>Java & backend</b><br/><br/><img src="https://skillicons.dev/icons?i=java,spring,maven,gradle,rabbitmq,graphql&perline=3&theme=dark" alt="Java, Spring, Maven, Gradle, RabbitMQ, GraphQL"/></td>
    <td align="center" width="33%"><b>Veri & altyapı</b><br/><br/><img src="https://skillicons.dev/icons?i=postgres,mysql,mongodb,docker,git,linux&perline=3&theme=dark" alt="PostgreSQL, MySQL, MongoDB, Docker, Git, Linux"/></td>
    <td align="center" width="33%"><b>Frontend & TypeScript</b><br/><br/><img src="https://skillicons.dev/icons?i=ts,react,nextjs,nestjs,prisma,materialui&perline=3&theme=dark" alt="TypeScript, React, Next.js, NestJS, Prisma, MUI"/></td>
  </tr>
</table>

| | |
| :-- | :-- |
| **Spring** | Spring Boot · Security · Data JPA · Hibernate · Envers · AMQP · Statemachine · Retry · for GraphQL |
| **Test** | JUnit 5 · Testcontainers · Cucumber · ArchUnit · Playwright |
| **Mimari** | DDD · Hexagonal · Onion · Olay tabanlı sistemler · Transactional outbox |

<img src="assets/divider.svg" width="100%" alt=""/>

## 📊 GitHub'da

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=HalibrahimArslan&show_icons=true&hide_border=true&bg_color=070d1f&title_color=00d4ff&text_color=c8d4ee&icon_color=1f6bff&ring_color=00d4ff&border_radius=16&locale=tr" alt="GitHub istatistikleri"/>
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=HalibrahimArslan&layout=compact&hide_border=true&bg_color=070d1f&title_color=00d4ff&text_color=c8d4ee&border_radius=16&locale=tr" alt="En çok kullandığım diller"/>
</p>

<p align="center">
  <sub>📍 Türkiye · Senior Java rolleri için konuşmaya her zaman açığım — <a href="mailto:arslan.halibrahim@gmail.com">bir e-posta at</a>.</sub>
</p>
