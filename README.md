<a href="https://halibrahimarslan.github.io/HalibrahimArslan/">
  <img src="assets/header.svg" alt="Halil İbrahim Arslan · Senior Full Stack Developer" width="100%"/>
</a>

<p align="center">
  <a href="https://halibrahimarslan.github.io/HalibrahimArslan/"><img src="https://img.shields.io/badge/Portfolyo-1f5fff?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolyo"/></a>
  <a href="mailto:arslan.halibrahim@gmail.com"><img src="https://img.shields.io/badge/arslan.halibrahim@gmail.com-0891d1?style=for-the-badge&logo=gmail&logoColor=white" alt="E-posta"/></a>
  <img src="https://img.shields.io/badge/Senior_Full_Stack_pozisyonlarına_açığım-059669?style=for-the-badge&logo=stackshare&logoColor=white" alt="Senior Full Stack pozisyonlarına açığım"/>
</p>

```java
public record Engineer(String name, String role, Set<String> focus) {}

var me = new Engineer(
    "Halil İbrahim Arslan",
    "Senior Full Stack Developer",
    Set.of("Java & Spring Boot", "TypeScript, React & Next.js", "NestJS & Prisma",
           "DDD & Hexagonal", "Event-driven / RabbitMQ", "Testcontainers & Playwright")
);
```

Bir özelliği **veritabanından arayüze kadar** uçtan uca geliştiriyorum. Backend'de Java ve Spring Boot ile domain'i altyapıdan ayıran, olaylarla güvenilir entegre olan servisler; ön yüzde TypeScript, React ve Next.js ile kullanışlı arayüzler kuruyorum. Testleri mock'a değil gerçek veritabanı, kuyruk ve tarayıcıya karşı koşturmayı seviyorum.

<img src="assets/divider.svg" width="100%" alt=""/>

## ⭐ Amiral gemisi

<a href="https://github.com/HalibrahimArslan/oneclick"><img src="assets/cards/oneclick.svg" alt="OneClick" width="100%"/></a>

**Bir kez yaz, üç platformda yayınla.** OneClick, Instagram, LinkedIn ve TikTok hesaplarını tek panelden yöneten, kendi sunucunda çalışan bir sosyal medya planlayıcı. Ekip her platform için ayrı sekme açmıyor, gönderiyi üç kez yeniden yazmıyor; içerik bir kez hazırlanıyor, takvimde planlanıyor ve zamanı gelince kendiliğinden yayınlanıyor.

**Muadillerinden farkı ne?** Buffer, Hootsuite, Later ve Sprout Social gibi hazır araçlar iyi iş çıkarıyor; ama hepsi aylık abonelikle, genellikle hesap ve kullanıcı sayısına göre fiyatlanıyor ve müşterilerinin token'larını, içeriklerini kendi bulutunda tutuyor. Ajans büyüdükçe fatura da büyüyor. OneClick'te lisans bedeli yok: kendi sunucunda koşuyor, hesap ve kullanıcı sayısında yapay bir sınır yok, veri ve token'lar senin altyapında kalıyor. Kaynak kodu açık olduğu için eksik bir özelliği bekleyip durmak yerine ekleyebiliyorsun.

[Kaynak kod](https://github.com/HalibrahimArslan/oneclick) · [Canlı demo](https://oneclick-demo-two.vercel.app)

| | |
| :-- | :-- |
| ⏱️ **Zamanında, tek seferde** | Ayrı bir BullMQ yayın worker'ı zamanı gelince paylaşıyor; geçici hatalarda kendiliğinden yeniden deniyor, çift paylaşımı engelliyor. |
| ✅ **Reddedilmeden önce yakala** | Her platformun medya ve metin kuralları yayından önce denetleniyor; hata, paylaşım anında değil taslakta çıkıyor. |
| 🔐 **Müşteri token'ları güvende** | Platform token'ları AES-256-GCM ile şifreli saklanıyor ve kendi veritabanında duruyor. |
| 🏢 **Ajanslar için tasarlandı** | Workspace, marka ve rol yapısıyla birden fazla müşteri tek kurulumdan yönetiliyor. |
| 🧱 **Modern altyapı** | NestJS 11, React 19, Vite, TanStack Query, Prisma, PostgreSQL, Redis + BullMQ, S3; pnpm monorepo. |

<img src="assets/divider.svg" width="100%" alt=""/>

## 🧩 Öne çıkan projeler

<table>
  <tr>
    <td colspan="2"><a href="https://github.com/HalibrahimArslan/open-wms"><img src="assets/cards/open-wms.svg" alt="Open WMS" width="100%"/></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/Release-Manager"><img src="assets/cards/release-manager.svg" alt="Release-Manager" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/prisma-audit"><img src="assets/cards/prisma-audit.svg" alt="prisma-audit" width="100%"/></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/queue-app"><img src="assets/cards/rabbit-lab.svg" alt="rabbit-lab" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/hexagonal-101"><img src="assets/cards/hexagonal-101.svg" alt="hexagonal-101" width="100%"/></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/spring-retry-recovery"><img src="assets/cards/spring-retry-recovery.svg" alt="spring-retry-recovery" width="100%"/></a></td>
    <td width="50%"><a href="https://github.com/HalibrahimArslan/graphql-spring-boot"><img src="assets/cards/graphql-spring-boot.svg" alt="graphql-spring-boot" width="100%"/></a></td>
  </tr>
</table>

<img src="assets/divider.svg" width="100%" alt=""/>

## 🛠️ Araç kutusu

<table>
  <tr>
    <td align="center" width="33%"><b>Java & backend</b><br/><br/><img src="https://skillicons.dev/icons?i=java,spring,maven,gradle,kafka,rabbitmq&perline=3&theme=light" alt="Java, Spring, Maven, Gradle, Kafka, RabbitMQ"/></td>
    <td align="center" width="33%"><b>Veri & altyapı</b><br/><br/><img src="https://skillicons.dev/icons?i=postgres,mongodb,redis,docker,kubernetes,aws&perline=3&theme=light" alt="PostgreSQL, MongoDB, Redis, Docker, Kubernetes, AWS"/></td>
    <td align="center" width="33%"><b>Frontend & TypeScript</b><br/><br/><img src="https://skillicons.dev/icons?i=ts,react,nextjs,nestjs,prisma,materialui&perline=3&theme=light" alt="TypeScript, React, Next.js, NestJS, Prisma, MUI"/></td>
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
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=HalibrahimArslan&show_icons=true&hide_border=true&bg_color=ffffff&title_color=1f5fff&text_color=3d4b6b&icon_color=1f5fff&ring_color=0891d1&border_radius=16&locale=tr" alt="GitHub istatistikleri"/>
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=HalibrahimArslan&layout=compact&hide_border=true&bg_color=ffffff&title_color=1f5fff&text_color=3d4b6b&border_radius=16&locale=tr" alt="En çok kullandığım diller"/>
</p>

<p align="center">
  <sub>📍 Türkiye · Senior Full Stack rolleri için konuşmaya her zaman açığım — <a href="mailto:arslan.halibrahim@gmail.com">bir e-posta at</a>.</sub>
</p>
