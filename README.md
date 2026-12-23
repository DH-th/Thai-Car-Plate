# PlateStudio

Open index.html in Chrome or Edge. For static hosting, include index.html, en/, provinces/, style.css, all top-level JavaScript files, assets/, robots.txt and sitemap.xml. Keep CNAME and the Google verification file in the site root.

The [Thai](https://chokdeets.com/provinces/) and [English](https://chokdeets.com/en/provinces/) galleries list the same designs. Each link selects artwork with a fragment such as `#design-38`. Keep these IDs in sync with catalog.js when adding artwork.

The [Thai simulator](https://chokdeets.com/) is the default page. The [English simulator](https://chokdeets.com/en/) has its own URL. Both pages provide translated HTML, a self-referencing canonical URL and matching language links. Keep the two pages in sync when changing the interface, examples or search descriptions.

เปิด index.html ใน Chrome หรือ Edge ได้โดยไม่ต้องเชื่อมต่ออินเทอร์เน็ต กรอกหมวดอักษร 1–3 ตัว เลือกจังหวัดได้สำหรับป้ายทั่วไป ส่วนป้ายกราฟิกจะกำหนดจังหวัดตามพื้นหลัง ปุ่มหัวใจจะเก็บรายการไว้ในเบราว์เซอร์นี้เท่านั้น

## Share a plate

**Share** prepares a square 1080 × 1080 PNG on your device. A diagonal [chokdeets.com](https://chokdeets.com/) watermark repeats across the plate and skyline. The footer shows the website and a QR code that opens the designer's home page. It contains no plate information.

Choose Instagram, Facebook or LINE. On devices with file sharing, pick the app in the system share sheet. If your browser cannot share files, the first platform selection downloads the image for you to attach manually. You can also use **Save image** or **Copy image** where available. No post is made automatically. **Download PNG** saves just the watermarked plate. The editor, full screen, saved plates, examples and gallery also display the watermark.

กด **แชร์** เพื่อสร้างภาพ PNG ขนาด 1080 × 1080 พิกเซล พร้อมลายน้ำ chokdeets.com แนวทแยงบนป้ายและพื้นหลัง ด้านล่างเป็นชื่อเว็บไซต์และคิวอาร์โค้ด เลือก Instagram, Facebook หรือ LINE แล้วเลือกแอปในเมนูแชร์ของอุปกรณ์ หากเบราว์เซอร์ไม่รองรับการแชร์ไฟล์ ระบบจะดาวน์โหลดภาพให้แนบในแอปเอง คุณยังสามารถกด **ดาวน์โหลด PNG** เพื่อบันทึกเฉพาะป้ายพร้อมลายน้ำ

## Measuring visits

The four pages share one GA4 web stream. Configure its public measurement ID in metrics.js. The tag is inactive without an ID, outside https://chokdeets.com, or until the visitor opts in. Visitors can change their choice in Cookie settings at the bottom of each page. Disable enhanced measurement in the web stream so that language switches produce one manual page view and automatic download events cannot capture filenames.

Use the GA4 traffic acquisition report for session source and medium, the demographic details report for country, and engagement reports for active time. The QR on new cards opens the homepage with `?qr`, attributed to `plate_card / qr` after consent. Campaign links can also use `utm_source`, `utm_medium` and `utm_campaign` with short public labels.

| GA4 event | What it counts |
|---|---|
| `plate_download` | An initiated download of the plate PNG |
| `share_image_download` | A share card download, including the automatic browser fallback |
| `share_click_instagram`, `share_click_facebook`, `share_click_line` | Taps on the named platform button |
| `share` | A resolved Web Share request. The browser cannot confirm the destination or a published post. |
| `share_image_copy` | Successful copies of the share card to the clipboard |

Keep counts of taps, file downloads and handoffs separate. The same action can trigger more than one of these events. Plate text, local files, filenames, and generated images are excluded from event parameters.

## Coverage

- 81 graphic designs cover 77 provinces, Betong and three additional Bangkok variants. V1 denotes the default Bangkok artwork in this app. It does not date the design.
- 31 other presets cover passenger vehicles, transport, motorcycles, taxis, service vehicles, temporary, international, diplomatic, testing, royal, police and military styles. Some vehicle classes share colors. The catalog is not a complete historical archive.
- Choose the province on a standard plate. Graphic plates use the province of the selected artwork. Enter a 1–3 character prefix directly or use the Thai keyboard. The heart saves settings in local storage. Download PNG captures just the watermarked plate.
- Passenger plates use separate letter and number positions. Number height, horizontal position and spacing depend on the number of digits. For a single prefix character, the center of the prefix block is estimated from multi-character examples. See the [DLT passenger plate layout](https://revolving.dlt.go.th/documents/regulations/rule.pdf#page=2).
- Text, proportions and colors are illustrative. The registration line and region use reconstructed outlines from photos and image templates. Unavailable text uses a font fallback. The official embossed lettering was not available as a verified font. Import a local font under Sources & typography to override for the current session. Imported fonts are not stored in saved designs. Seals are omitted and agency abbreviations stand in for insignia. Transport codes are editable defaults. The app does not determine number availability or registration validity.
- ภาพจำลองเพื่อการออกแบบเท่านั้น ไม่ใช่แบบพิมพ์ทางราชการ รูปแบบตัวอักษรและสีอาจต่างจากป้ายจริง ไม่มีตราราชการ และไม่ได้รวบรวมภาพทุกปีที่เคยออก

## Sources and files

- [DLT auction graphics](https://tabienrod.com/allplate.pdf). Pages 1–6 supply the regional designs. The sheet shows similar artwork for Ang Thong and Udon Thani. The mapping follows the printed captions.
- [Tabien Online](https://www.tabienonline.com/category/graphic) links to [Bangkok](https://tiewtabien.com/plate-templates/bangkok-clean-v1.png), [gold](https://tiewtabien.com/plate-templates/gold-clean-v1.png), [blue](https://tiewtabien.com/plate-templates/blue-clean-v1.png) and [Ubon](https://tiewtabien.com/plate-templates/ubon-clean-v1.png) templates. These provide larger images for selected designs. Image reuse rights have not been verified for public redistribution.
- [Province names](https://github.com/kongvut/thai-province-data) with Betong added separately.
- [Vehicle classes and layouts](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Thailand), [special vehicles](https://globallicenseplates.com/en/countries/thailand/special-plates/), [international codes](https://legal.dlt.go.th/gen2/app/api/legal-download.php?file=article_20231027_154444_af609bd2.pdf#page=6), [province code reference](https://oiceservice.oic.or.th/document/Law/file/07126/ibs.pdf#page=125).
- [Google Fonts](https://github.com/google/fonts) — DM Sans, Noto Sans Thai and Noto Sans Thai Looped. OFL files accompany each font in assets/fonts.
- The scenic preview backdrop is original SVG artwork. It appears in the share image.

## Lettering sources

- The [AU Parking collection](https://github.com/llsrwsaint225/Thai-License-Plate-Dataset) cites [Roboflow version 4](https://universe.roboflow.com/au-parking-ffplf/license-plate-eql7j/dataset/4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Photos were resized, cropped, rectified and thresholded to compare and trace the lettering.
- [Thai character crops](https://github.com/jkerdsri/Thai_Chars_DS) provided photographed samples for 33 consonants.
- [CRNN license plate generator](https://github.com/PotcharaV/thai-license-plate-recognition-CRNN) supplied character and province templates.
- [Truck digit images](https://github.com/doezaza12/thai-license-plate-generator) supplied the transport digits.
