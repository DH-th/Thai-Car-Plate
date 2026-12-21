# PlateStudio

Open index.html in Chrome or Edge. No server, login or network connection is needed. To host on a static server, copy index.html, style.css, the three top-level JavaScript files and assets/.

เปิด index.html ใน Chrome หรือ Edge ได้โดยไม่ต้องเชื่อมต่ออินเทอร์เน็ต เลือกพื้นหลังแล้วเปลี่ยนจังหวัดได้ตามต้องการ ปุ่มหัวใจจะเก็บรายการไว้ในเบราว์เซอร์นี้เท่านั้น

## Coverage

- 81 graphic designs cover 77 provinces, Betong and three additional Bangkok variants. V1 denotes the default Bangkok artwork in this app. It does not date the design.
- 31 other presets cover passenger vehicles, transport, motorcycles, taxis, service vehicles, temporary, international, diplomatic, testing, royal, police and military styles. Some vehicle classes share colors. The catalog is not a complete historical archive.
- Pick an illustration to set its region, then change the province independently. Type Thai directly or use the keyboard button. The heart saves settings in local storage. Download PNG captures just the plate.
- Text, proportions and colors are illustrative. The registration line and region use reconstructed outlines from photos and image templates. Unavailable text uses a font fallback. The official embossed lettering was not available as a verified font. Import a local font under Sources & typography to override for the current session. Imported fonts are not stored in saved designs. Seals are omitted and agency abbreviations stand in for insignia. Transport codes are editable defaults. The app does not determine number availability or registration validity.
- ภาพจำลองเพื่อการออกแบบเท่านั้น ไม่ใช่แบบพิมพ์ทางราชการ รูปแบบตัวอักษรและสีอาจต่างจากป้ายจริง ไม่มีตราราชการ และไม่ได้รวบรวมภาพทุกปีที่เคยออก

## Sources and files

- [DLT auction graphics](https://tabienrod.com/allplate.pdf). Pages 1–6 supply the regional designs. The sheet shows similar artwork for Ang Thong and Udon Thani. The mapping follows the printed captions.
- [Tabien Online](https://www.tabienonline.com/category/graphic) links to [Bangkok](https://tiewtabien.com/plate-templates/bangkok-clean-v1.png), [gold](https://tiewtabien.com/plate-templates/gold-clean-v1.png), [blue](https://tiewtabien.com/plate-templates/blue-clean-v1.png) and [Ubon](https://tiewtabien.com/plate-templates/ubon-clean-v1.png) templates. These provide larger images for selected designs. Image reuse rights have not been verified for public redistribution.
- [Province names](https://github.com/kongvut/thai-province-data) with Betong added separately.
- [Vehicle classes and layouts](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Thailand), [special vehicles](https://globallicenseplates.com/en/countries/thailand/special-plates/), [international codes](https://legal.dlt.go.th/gen2/app/api/legal-download.php?file=article_20231027_154444_af609bd2.pdf#page=6), [province code reference](https://oiceservice.oic.or.th/document/Law/file/07126/ibs.pdf#page=125).
- [Google Fonts](https://github.com/google/fonts) — DM Sans, Noto Sans Thai and Noto Sans Thai Looped. OFL files accompany each font in assets/fonts.
- The scenic preview backdrop is original SVG artwork. The downloaded PNG excludes it.

## Lettering sources

- The [AU Parking collection](https://github.com/llsrwsaint225/Thai-License-Plate-Dataset) cites [Roboflow version 4](https://universe.roboflow.com/au-parking-ffplf/license-plate-eql7j/dataset/4) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Photos were resized, cropped, rectified and thresholded to compare and trace the lettering.
- [Thai character crops](https://github.com/jkerdsri/Thai_Chars_DS) provided photographed samples for 33 consonants.
- [CRNN license plate generator](https://github.com/PotcharaV/thai-license-plate-recognition-CRNN) supplied character and province templates.
- [Truck digit images](https://github.com/doezaza12/thai-license-plate-generator) supplied the transport digits.
