/* ---------- ข้อสอบเสมือนจริง ชุดที่ 2 (ปรนัย 20 + อัตนัย 4) ---------- */
var E2M = [
{ch:1,s:"JavaScript",q:"ผลลัพธ์ของ console.log(fullStack) คือข้อใด",code:"const frontendTech = ['HTML', 'CSS'];\nconst backendTech = ['Node.js', 'Express'];\nconst fullStack = [...backendTech, ...frontendTech];\nconsole.log(fullStack);",
 c:["['HTML', 'CSS', 'Node.js', 'Express']","['Node.js', 'Express', 'HTML', 'CSS']","[['Node.js', 'Express'], ['HTML', 'CSS']]","['Node.js', 'HTML', 'Express', 'CSS']"],a:1,
 ex:"Spread (...) กระจายสมาชิกของแต่ละ Array ออกมาเรียงตามลำดับที่เขียน backendTech เขียนก่อนจึงมาก่อน และได้ Array ชั้นเดียว ไม่ใช่ Array ซ้อน Array"},
{ch:1,s:"JavaScript",q:"ผลลัพธ์ของโค้ดนี้คืออะไร",code:"let score1 = 50;\nlet score2 = score1;\nscore2 = 80;\nconsole.log(score1);",
 c:["80","130","50","undefined"],a:2,
 ex:"Number เป็น Primitive Type ซึ่งเก็บค่าโดยตรง score2 = score1 จึงคัดลอกค่า 50 ไปเก็บแยกกัน เปลี่ยน score2 เป็น 80 แล้ว score1 ยังเป็น 50 (ต่างจาก Object/Array ที่เป็น Reference Type)"},
{ch:1,s:"JavaScript",q:"ผลลัพธ์ของโค้ดนี้คืออะไร",code:"const productA = { title: 'Laptop', price: 25000 };\nconst productB = productA;\nproductA.title = 'Tablet';\nconsole.log(productB.title);",
 c:["'Laptop'","'Tablet'","undefined","Error เพราะ productA เป็น const"],a:1,
 ex:"productB = productA ทำให้ทั้งสองตัวแปรชี้ข้อมูลก้อนเดียวกันในหน่วยความจำ จะแก้ Property ผ่านตัวแปรใดก็ตาม อีกตัวแปรจะเห็นค่าเปลี่ยนตามเสมอ และ const ไม่ได้ห้ามการแก้ Property ข้างใน"},
{ch:1,s:"JavaScript",q:"จากโค้ดตัวอย่างใน Study Guide ข้อใดอธิบายลำดับการทำงานได้ถูกต้อง",code:"async function fetchUserData() {\n  console.log('1. เริ่มดึงข้อมูล...');\n  const response = await database.getUserById(101);\n  console.log('2. ได้รับข้อมูล:', response);\n}",
 c:["พิมพ์ 1 → รอจน getUserById ทำงานเสร็จและได้ผลจริง → พิมพ์ 2 พร้อมข้อมูลผู้ใช้","พิมพ์ 1 และ 2 ทันทีพร้อมกัน โดย response เป็นข้อมูลผู้ใช้","พิมพ์ 2 ก่อน แล้วจึงพิมพ์ 1","ไม่พิมพ์อะไรเลย เพราะ await ทำให้โปรแกรมทั้งระบบค้าง"],a:0,
 ex:"await สั่งให้หยุดรอจนคำสั่งที่คืน Promise ทำงานเสร็จและได้ผลลัพธ์จริงก่อน จึงไปบรรทัดถัดไป โดยไม่ทำให้โปรแกรมค้าง เพราะเป็นการรอผ่านกลไกของ Promise"},
{ch:1,s:"JavaScript",q:"โค้ดใดเขียนถูกต้องตามกฎของ async และ await",
 c:["function load() { const d = await db.getAll(); }","async function load() { const d = await db.getAll(); }","await function load() { const d = async db.getAll(); }","function load() { async const d = db.getAll(); }"],a:1,
 ex:"async เขียนไว้หน้าฟังก์ชัน ส่วน await เขียนไว้หน้าคำสั่งที่คืน Promise และต้องใช้ภายในฟังก์ชันที่มี async เท่านั้น ข้อ ก ใช้ await ในฟังก์ชันที่ไม่มี async จึงผิด"},

{ch:2,s:"Node.js / Express",q:"ลำดับการเขียนโค้ดเริ่มต้น Web Server ด้วย Express ข้อใดถูกต้อง",
 c:["app.listen(3000) → require('express') → express() → app.use(express.json())","express() → require('express') → app.listen(3000) → app.use(express.json())","require('express') → express() → app.use(express.json()) → app.listen(3000, ...)","app.use(express.json()) → app.listen(3000) → require('express') → express()"],a:2,
 ex:"นำเข้า Express ด้วย require → สร้าง instance ด้วย express() → ติดตั้ง middleware express.json() ผ่าน app.use() → เปิดเซิร์ฟเวอร์ด้วย .listen(port, callback)"},
{ch:2,s:"Node.js / Express",q:"เมื่อรันโค้ดเซิร์ฟเวอร์ตัวอย่างใน Study Guide ซึ่งใช้ app.listen(3000, ...) ต้องเข้าถึงเซิร์ฟเวอร์ที่ที่อยู่ใด",
 c:["http://localhost:3000","http://localhost:8080","http://localhost/express","http://3000.localhost/json"],a:0,
 ex:".listen(port, callback) สั่งให้เซิร์ฟเวอร์รอรับการเชื่อมต่อตามหมายเลขพอร์ตที่กำหนด คือ 3000 ข้อความใน callback จึงพิมพ์ว่า Server is running on http://localhost:3000"},
{ch:2,s:"Node.js / Express",q:"express.json() จัดเป็นอะไร และติดตั้งด้วยคำสั่งใด",
 c:["Route ติดตั้งผ่าน app.get()","Lifecycle Hook ติดตั้งผ่าน onMounted()","Directive ติดตั้งผ่าน v-model","Built-in Middleware ติดตั้งผ่าน app.use()"],a:3,
 ex:"express.json() เป็น Built-in Middleware ของ Express ต้องติดตั้งผ่าน app.use() ก่อน จึงจะอ่านค่า JSON จาก req.body ได้ ส่วน onMounted และ v-model เป็นของ Vue"},
{ch:3,s:"Node.js / Express",q:"ต้องการลบสมาชิกที่มี username เป็น somchai ตามหลัก RESTful API ควรส่งคำขอแบบใด",
 c:["GET /api/members/somchai","POST /api/members/somchai","PUT /api/members/somchai","DELETE /api/members/somchai"],a:3,
 ex:"GET ดึงข้อมูล · POST สร้างข้อมูลใหม่ · PUT แก้ไขข้อมูล · DELETE ลบข้อมูล และระบุสมาชิกที่จะลบด้วย Route Parameter /api/members/:username"},
{ch:3,s:"Node.js / Express",q:"Client เรียก GET /api/courses/WEB101 จะได้ Status Code และ message อะไร",code:"app.get('/api/courses/:code', (req, res) => {\n  const courseCode = req.params.code;\n  res.status(200).json({\n    status: 'success',\n    message: 'รหัสวิชาที่ค้นหาคือ ' + courseCode\n  });\n});",
 c:["200 และ 'รหัสวิชาที่ค้นหาคือ :code'","201 และ 'รหัสวิชาที่ค้นหาคือ WEB101'","200 และ 'รหัสวิชาที่ค้นหาคือ WEB101'","400 และ 'รหัสวิชาที่ค้นหาคือ undefined'"],a:2,
 ex:"ค่า WEB101 ที่อยู่ตรงตำแหน่ง :code ถูกดึงผ่าน req.params.code แล้วนำไปต่อข้อความ และโค้ดกำหนด .status(200) จึงได้ 200 พร้อม JSON"},
{ch:3,s:"Node.js / Express",q:"ข้อใดเขียนส่งรหัสสถานะ 400 พร้อมข้อความทั่วไปกลับไปหา Client ได้ถูกต้อง",
 c:["req.status(400).send('ข้อมูลไม่ครบ');","res.status(400).send('ข้อมูลไม่ครบ');","res.send(400).status('ข้อมูลไม่ครบ');","res.params(400).json('ข้อมูลไม่ครบ');"],a:1,
 ex:"ใช้ออบเจกต์ res (Response) ส่งผลลัพธ์กลับ กำหนดรหัสด้วย .status() แล้วต่อด้วย .send() สำหรับข้อความทั่วไป (หรือ .json() สำหรับข้อมูล JSON) ส่วน req คือคำขอที่รับเข้ามา"},
{ch:3,s:"Node.js / Express",q:"จับคู่สถานการณ์ (ก)–(ง) กับรหัสสถานะให้ถูกต้อง",code:"(ก) ผู้ใช้กรอกเบอร์โทรเป็นตัวอักษร ผิดรูปแบบที่กำหนด\n(ข) ผู้ดูแลเพิ่มสมาชิกใหม่ลงระบบสำเร็จ\n(ค) โค้ดฝั่งเซิร์ฟเวอร์ทำงานผิดพลาดระหว่างประมวลผล\n(ง) ผู้ใช้เปิดดูรายการสินค้าได้สำเร็จ",
 c:["(ก) 400 · (ข) 201 · (ค) 500 · (ง) 200","(ก) 500 · (ข) 200 · (ค) 400 · (ง) 201","(ก) 400 · (ข) 200 · (ค) 500 · (ง) 201","(ก) 201 · (ข) 400 · (ค) 200 · (ง) 500"],a:0,
 ex:"400 Bad Request = Client ส่งข้อมูลผิดรูปแบบหรือไม่ครบ · 201 Created = สร้างรายการใหม่สำเร็จ (นิยมกับ POST) · 500 Internal Server Error = ผิดพลาดภายในเซิร์ฟเวอร์เอง · 200 OK = ประมวลผลสำเร็จตามปกติ"},

{ch:4,s:"Vue.js 3",q:"ใน <script setup> ถ้าเขียน const price = ref(100); แล้วสั่ง console.log(price) (ไม่มี .value) จะได้อะไร",
 c:["ตัวเลข 100","undefined","ข้อความ 'price'","Object ที่ห่อค่าไว้ ต้องอ่านผ่าน price.value จึงจะได้ 100"],a:3,
 ex:"ตัวแปรที่สร้างจาก ref() ถูกห่อหุ้มเป็น Object ที่มี Property ชื่อ .value ในส่วน <script> จึงต้องอ่านหรือแก้ไขผ่าน .value เสมอ"},
{ch:5,s:"Vue.js 3",q:"ช่องกรอกแสดงคำว่า vue อยู่ เมื่อผู้ใช้กดปุ่ม “ล้าง” จะเกิดอะไรขึ้น",code:"<script setup>\nimport { ref } from 'vue';\nconst keyword = ref('vue');\nfunction clear() {\n  keyword.value = '';\n}\n<\/script>\n\n<template>\n  <input v-model=\"keyword\" />\n  <p>กำลังค้นหา: {{ keyword }}</p>\n  <button @click=\"clear\">ล้าง</button>\n</template>",
 c:["ไม่มีอะไรเปลี่ยน เพราะ v-model ทำงานทางเดียวจากช่องกรอกไปตัวแปร","ช่องกรอกยังเป็น vue แต่ <p> แสดง “กำลังค้นหา:”","ช่องกรอกว่างเปล่า และ <p> แสดง “กำลังค้นหา:” ตามไปด้วย","เกิด Error เพราะห้ามแก้ค่า keyword ใน script"],a:2,
 ex:"v-model เป็น Two-way Data Binding ถ้าตัวแปรเปลี่ยนค่า ข้อความในช่องรับข้อมูลก็เปลี่ยนตาม และ {{ keyword }} อัปเดตผ่านระบบ Reactivity"},
{ch:5,s:"Vue.js 3",q:"ข้อใดจับคู่ Directive กับหน้าที่ได้ถูกต้องทั้งหมด",
 c:["v-model = วนลูปแสดงรายการ · v-on = ผูกข้อมูลสองทาง · v-for = ดักเหตุการณ์","v-model = ดักเหตุการณ์ · v-if = ซ่อนด้วย display: none · v-for = ผูกข้อมูลสองทาง","v-model = ผูกข้อมูลสองทาง · v-on = ดักเหตุการณ์ · v-for = วนลูปแสดงรายการ","v-show = ลบแท็กออกจาก DOM · v-on = วนลูป · v-model = แสดงผลตามเงื่อนไข"],a:2,
 ex:"v-model ผูกข้อมูลสองทางกับช่องรับข้อมูล · v-on (หรือ @) ดักเหตุการณ์ เช่น คลิก · v-for วนลูปแสดงรายการจาก Array · v-if สร้าง/ลบแท็กจาก DOM · v-show ซ่อนด้วย CSS display: none"},
{ch:5,s:"Vue.js 3",q:"เมื่อ isAdmin มีค่าเป็น false แล้วเปิดดูโครงสร้าง DOM จริง จะพบอะไร",code:"<div v-if=\"isAdmin\">เมนู A</div>\n<div v-show=\"isAdmin\">เมนู B</div>",
 c:["พบทั้งสองแท็ก และทั้งสองถูกซ่อนด้วย display: none","ไม่พบทั้งสองแท็กใน DOM","พบแท็กเมนู A ที่ถูกซ่อน แต่ไม่พบแท็กเมนู B","ไม่พบแท็กเมนู A แต่พบแท็กเมนู B ที่ถูกซ่อนด้วย display: none"],a:3,
 ex:"v-if สร้างหรือลบแท็ก HTML ออกจากโครงสร้าง DOM จริงตามเงื่อนไข ส่วน v-show ยังคงแท็กไว้ใน DOM ตลอดเวลา แต่สลับการซ่อนด้วย CSS (display: none)"},
{ch:5,s:"Vue.js 3",q:"แท็ก <li> แท็กแรกที่แสดงบนหน้าเว็บมีข้อความว่าอะไร",code:"const books = ref([\n  { isbn: 'B01', name: 'พื้นฐาน JavaScript', price: 290 },\n  { isbn: 'B02', name: 'คู่มือ Vue.js 3', price: 350 }\n]);\n\n<li v-for=\"book in books\" :key=\"book.isbn\">\n  {{ book.name }} - ราคา {{ book.price }} บาท\n</li>",
 c:["B01 - ราคา 290 บาท","พื้นฐาน JavaScript - ราคา 290 บาท","{{ book.name }} - ราคา {{ book.price }} บาท","คู่มือ Vue.js 3 - ราคา 350 บาท"],a:1,
 ex:"v-for วนทีละรายการตามลำดับใน Array รอบแรก book คือหนังสือ B01 แล้ว {{ book.name }} และ {{ book.price }} แสดงค่าจริง ส่วน isbn ใช้เป็น :key ไม่ได้แสดงบนจอ"},
{ch:5,s:"Vue.js 3",q:"เหตุใดหลักการที่ดีของ Vue.js จึงกำหนดให้ต้องระบุ :key ที่ไม่ซ้ำกันใน v-for เสมอ",
 c:["เพื่อให้ระบบจัดการ Virtual DOM ได้อย่างแม่นยำ","เพื่อให้เซิร์ฟเวอร์ตอบรหัส 200","เพื่อเรียงข้อมูลจากน้อยไปมากอัตโนมัติ","เพื่อซ่อนรายการด้วย display: none"],a:0,
 ex:"Study Guide ระบุว่าการใส่ :key ที่มีค่าไม่ซ้ำกันในแต่ละรอบ ช่วยให้ Vue จัดการ Virtual DOM ได้อย่างแม่นยำ เช่น ใช้ book.isbn"},
{ch:6,s:"Vue.js 3",q:"หลังคำสั่ง price.value = 200 ทำงาน {{ vat }} บนหน้าเว็บจะแสดงค่าเท่าใด",code:"const price = ref(100);\nconst vat = computed(() => price.value * 7 / 100);\n\n// ต่อมามีคำสั่ง\nprice.value = 200;",
 c:["7","14","200","107"],a:1,
 ex:"computed คำนวณใหม่เมื่อตัวแปรต้นทาง (price) เปลี่ยน จึงได้ 200 × 7 / 100 = 14 ถ้า price ไม่เปลี่ยน Vue จะใช้ผลที่จำไว้ (Caching) โดยไม่คำนวณซ้ำ"},
{ch:6,s:"Vue.js 3",q:"พิจารณาข้อความต่อไปนี้ ข้อใดถูกต้อง",code:"(ก) Component แม่ส่งข้อมูลลงไปยัง Component ลูกผ่าน Props\n(ข) Component ลูกส่งเหตุการณ์ย้อนกลับไปแจ้งแม่ผ่าน Emit\n(ค) onMounted ทำงานก่อนที่ Component จะแสดงผลบนหน้าเว็บ\n(ง) computed คำนวณใหม่ทุกครั้งแม้ตัวแปรต้นทางไม่เปลี่ยน",
 c:["(ก) และ (ข) เท่านั้น","(ก) (ข) และ (ค)","(ข) และ (ง)","ถูกทุกข้อ"],a:0,
 ex:"(ค) ผิด เพราะ onMounted ทำงานทันที “หลังจาก” Component ถูกสร้างและแสดงผลเรียบร้อยแล้ว (ง) ผิด เพราะ computed จดจำผลไว้และคำนวณใหม่เฉพาะเมื่อตัวแปรต้นทางเปลี่ยน"}
];

var E2W = [
{t:"JavaScript",ch:1,
 q:"ระบบลงทะเบียนต้องดึงรายวิชาบังคับจากฐานข้อมูล แล้วรวมกับรายวิชาเลือกเสรีที่มีอยู่แล้ว นักศึกษาเขียนโค้ดดังด้านล่าง จงตอบ<ul><li>(ก) โค้ดนี้ผิดหลัก async / await ตรงไหน และแก้ไขอย่างไร</li><li>(ข) เหตุใด JavaScript จึงต้องใช้ async / await กับงานเชื่อมต่อฐานข้อมูล และ await ทำหน้าที่อะไร</li><li>(ค) บรรทัด allCourses ใช้ Spread Operator ทำอะไร และ Array electives ต้นฉบับเปลี่ยนหรือไม่</li><li>(ง) ถ้าเปลี่ยนเป็น <code>const allCourses = electives;</code> แล้วแก้ข้อมูลผ่าน allCourses จะเกิดอะไรขึ้นกับ electives เพราะเหตุใด</li></ul>",
 code:"const electives = ['ภาษาอังกฤษ', 'ดนตรี'];\n\nfunction loadCourses() {\n  const required = await database.getRequiredCourses();\n  const allCourses = [...required, ...electives];\n  console.log(allCourses);\n}",
 r:[["(ก) ชี้ว่าใช้ await ในฟังก์ชันที่ไม่มี async และแก้เป็น async function loadCourses()",1],
    ["(ข) อธิบายว่า JavaScript เป็น Single-thread งานที่ต้องรอ (ฐานข้อมูล ไฟล์ API) จึงจัดการผ่าน Promise เพื่อไม่ให้โปรแกรมค้าง",1],
    ["(ข) อธิบายว่า await หยุดรอจนคำสั่งที่คืน Promise เสร็จและได้ผลจริงก่อนไปบรรทัดถัดไป (และ async ทำให้ฟังก์ชันคืนค่าเป็น Promise)",1],
    ["(ค) Spread กระจายสมาชิกของทั้งสอง Array มารวมเป็น Array ชุดใหม่ โดย electives ต้นฉบับไม่เปลี่ยน",1],
    ["(ง) Array เป็น Reference Type การใช้ = ทำให้สองตัวแปรชี้ข้อมูลก้อนเดียวกัน แก้ผ่าน allCourses แล้ว electives เปลี่ยนตาม",1]],
 m:"<b>(ก)</b> ใช้ <code>await</code> ภายในฟังก์ชันที่ไม่มี <code>async</code> ซึ่งผิดกฎ (await ต้องอยู่ในฟังก์ชัน async เท่านั้น) แก้เป็น <code>async function loadCourses() { ... }</code> <b>(ข)</b> JavaScript ทำงานแบบ Single-thread ถ้ารองานที่ใช้เวลานาน เช่น การเชื่อมต่อฐานข้อมูล แบบธรรมดา โปรแกรมจะค้าง จึงจัดการผ่านกลไก Promise โดย <code>async</code> ระบุว่าฟังก์ชันทำงานแบบ Asynchronous และคืนค่าเป็น Promise ส่วน <code>await</code> สั่งให้หยุดรอจน <code>database.getRequiredCourses()</code> เสร็จและได้ข้อมูลจริง แล้วจึงทำบรรทัดถัดไป ถ้าไม่ await ตัวแปร required จะยังไม่ใช่ข้อมูลจริง <b>(ค)</b> <code>[...required, ...electives]</code> กระจายสมาชิกของทั้งสอง Array มาสร้างเป็น Array ชุดใหม่ ไม่กระทบต้นฉบับ electives จึงยังเป็น ['ภาษาอังกฤษ', 'ดนตรี'] <b>(ง)</b> Array เป็น Reference Type ตัวแปรเก็บเพียงตำแหน่งอ้างอิงในหน่วยความจำ <code>const allCourses = electives;</code> จึงทำให้ทั้งสองชี้ข้อมูลก้อนเดียวกัน แก้ผ่าน allCourses แล้ว electives จะเปลี่ยนตามไปด้วยเสมอ ต่างจาก Primitive Type (Number, String, Boolean) ที่เก็บค่าโดยตรง"},

{t:"Node.js / Express",ch:3,
 q:"จงเขียนไฟล์ <code>server.js</code> ด้วย Express ให้ครบทั้งไฟล์ ตามข้อกำหนดต่อไปนี้ และอธิบายเหตุผลของการเลือก HTTP Method และ Status Code<ul><li>เซิร์ฟเวอร์ทำงานที่พอร์ต 3000 และอ่านข้อมูล JSON ที่ส่งมาใน Body ได้</li><li>มีเส้นทางสำหรับ <b>แก้ไขราคาสินค้า</b> โดยระบุรหัสสินค้าใน URL เช่น <code>/api/products/P001</code> และส่งราคาใหม่มาใน Body ชื่อ price</li><li>ถ้า Client ไม่ส่ง price มา ให้ตอบรหัสสถานะที่เหมาะสมพร้อมข้อความทั่วไปว่า “กรุณาระบุราคา”</li><li>ถ้าข้อมูลครบ ให้ตอบรหัสสถานะที่เหมาะสมพร้อม JSON <code>{ status: 'success', message: 'แก้ไขราคาสินค้า P001 แล้ว' }</code></li></ul>",
 r:[["มีโครงพื้นฐานครบ: require('express'), const app = express() และ app.listen(3000, callback)",1],
    ["เรียก app.use(express.json()) ก่อนประกาศ route และอธิบายว่าถ้าไม่มีจะอ่าน req.body ไม่ได้",1],
    ["ใช้ app.put('/api/products/:productId', ...) พร้อมเหตุผลว่า PUT ใช้แก้ไขข้อมูล",1],
    ["อ่านรหัสสินค้าจาก req.params ด้วยชื่อที่ตรงกับหลังโคลอน และอ่านราคาจาก req.body.price",1],
    ["ไม่มี price ตอบ res.status(400).send(...) และสำเร็จตอบ res.status(200).json(...) พร้อมเหตุผลของ 400 และ 200",1]],
 m:"<code>const express = require('express');<br>const app = express();<br>app.use(express.json());<br><br>app.put('/api/products/:productId', (req, res) =&gt; {<br>&nbsp;&nbsp;const productId = req.params.productId;<br>&nbsp;&nbsp;const price = req.body.price;<br>&nbsp;&nbsp;if (!price) {<br>&nbsp;&nbsp;&nbsp;&nbsp;return res.status(400).send('กรุณาระบุราคา');<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;res.status(200).json({<br>&nbsp;&nbsp;&nbsp;&nbsp;status: 'success',<br>&nbsp;&nbsp;&nbsp;&nbsp;message: 'แก้ไขราคาสินค้า ' + productId + ' แล้ว'<br>&nbsp;&nbsp;});<br>});<br><br>app.listen(3000, () =&gt; {<br>&nbsp;&nbsp;console.log('Server is running on http://localhost:3000');<br>});</code><br><b>เหตุผล</b> ใช้ <b>PUT</b> เพราะเป็นการแก้ไขข้อมูลที่มีอยู่แล้ว (GET ดึง · POST สร้าง · DELETE ลบ) ต้องมี <code>app.use(express.json())</code> ก่อน route เพราะโดยปกติ Express ไม่อ่าน JSON ใน Body ให้อัตโนมัติ รหัสสินค้าอ่านจาก <code>req.params.productId</code> ซึ่งชื่อต้องตรงกับที่ตั้งไว้หลัง <code>:</code> ถ้าไม่มี price ตอบ <b>400 Bad Request</b> เพราะ Client ส่งข้อมูลไม่ครบ ใช้ <code>.send()</code> เพราะเป็นข้อความทั่วไป ถ้าสำเร็จตอบ <b>200 OK</b> เพราะประมวลผลสำเร็จตามปกติ ใช้ <code>.json()</code> เพราะเป็นข้อมูลรูปแบบ JSON (ไม่ใช้ 201 เพราะไม่ได้สร้างรายการใหม่)"},

{t:"Vue.js 3",ch:5,
 q:"จงเขียน Component Vue 3 แบบ <code>&lt;script setup&gt;</code> สำหรับหน้า “สั่งซื้อหนังสือ” ตามข้อกำหนด แล้วอธิบายว่าเหตุใดบางจุดต้องใช้ <code>.value</code> และบางจุดไม่ต้องใช้<ul><li>เก็บรายการหนังสือ (isbn, name, price) อย่างน้อย 2 เล่ม จำนวนเล่มที่สั่ง (เริ่มที่ 1) และชื่อผู้ซื้อ ในตัวแปร Reactive</li><li>มีช่องกรอกชื่อผู้ซื้อที่ผูกกับตัวแปรแบบสองทาง และแสดง “ผู้ซื้อ: ชื่อ” ทันทีที่พิมพ์</li><li>แสดงรายการหนังสือทั้งหมดด้วยการวนลูปตามหลักการที่ดีของ Vue</li><li>แสดงยอดชำระ = ราคาหนังสือเล่มละ 350 บาท × จำนวนเล่ม ด้วยกลไกที่จดจำผลลัพธ์ไว้</li><li>มีปุ่ม “เพิ่ม 1 เล่ม” ที่กดแล้วจำนวนเล่มเพิ่มขึ้น 1</li></ul>",
 r:[["import { ref, computed } from 'vue' และสร้าง books, quantity, buyer ด้วย ref()",1],
    ["ใช้ v-model ผูก <input> กับ buyer และแสดง {{ buyer }} บนหน้าเว็บ",1],
    ["ใช้ v-for=\"book in books\" พร้อม :key ที่ไม่ซ้ำ เช่น :key=\"book.isbn\"",1],
    ["ใช้ computed คำนวณยอดชำระโดยอ้างอิง quantity.value และอธิบายเรื่อง Caching",1],
    ["ปุ่มใช้ @click เรียกฟังก์ชันที่แก้ quantity.value และอธิบายกฎ: script ต้องใช้ .value ส่วน template ใน {{ }} ไม่ต้อง",1]],
 m:"<code>&lt;script setup&gt;<br>import { ref, computed } from 'vue';<br><br>const books = ref([<br>&nbsp;&nbsp;{ isbn: 'B01', name: 'พื้นฐาน JavaScript', price: 290 },<br>&nbsp;&nbsp;{ isbn: 'B02', name: 'คู่มือ Vue.js 3', price: 350 }<br>]);<br>const quantity = ref(1);<br>const buyer = ref('');<br><br>const total = computed(() =&gt; 350 * quantity.value);<br><br>function addOne() {<br>&nbsp;&nbsp;quantity.value = quantity.value + 1;<br>}<br>&lt;/script&gt;<br><br>&lt;template&gt;<br>&nbsp;&nbsp;&lt;input type=\"text\" v-model=\"buyer\" /&gt;<br>&nbsp;&nbsp;&lt;p&gt;ผู้ซื้อ: {{ buyer }}&lt;/p&gt;<br>&nbsp;&nbsp;&lt;ul&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;li v-for=\"book in books\" :key=\"book.isbn\"&gt;<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{{ book.name }} - ราคา {{ book.price }} บาท<br>&nbsp;&nbsp;&nbsp;&nbsp;&lt;/li&gt;<br>&nbsp;&nbsp;&lt;/ul&gt;<br>&nbsp;&nbsp;&lt;p&gt;จำนวน {{ quantity }} เล่ม · ยอดชำระ {{ total }} บาท&lt;/p&gt;<br>&nbsp;&nbsp;&lt;button @click=\"addOne\"&gt;เพิ่ม 1 เล่ม&lt;/button&gt;<br>&lt;/template&gt;</code><br><b>คำอธิบาย</b> ตัวแปรจาก <code>ref()</code> ถูกห่อเป็น Object ที่มี Property ชื่อ <code>.value</code> ใน <code>&lt;script&gt;</code> จึงต้องอ่านและแก้ผ่าน <code>.value</code> เสมอ เช่น <code>quantity.value + 1</code> และใน computed ส่วนใน <code>&lt;template&gt;</code> ภายใน <code>{{ }}</code> Vue แกะค่าให้อัตโนมัติ จึงเขียน <code>{{ quantity }}</code> ได้เลย <code>v-model</code> ผูกข้อมูลสองทาง พิมพ์แล้ว buyer เปลี่ยนทันที <code>:key</code> ที่ไม่ซ้ำช่วยให้ Vue จัดการ Virtual DOM ได้แม่นยำ และ <code>computed</code> จดจำผล (Caching) คำนวณใหม่เฉพาะเมื่อ quantity เปลี่ยน เมื่อกดปุ่ม Reactivity ทำให้ยอดชำระบนจออัปเดตเอง"},

{t:"Vue + Express",ch:6,
 q:"หน้า “รายวิชาที่เปิดสอน” ประกอบด้วย Component แม่ชื่อ CourseList และ Component ลูกชื่อ CourseCard (แสดงวิชาละ 1 การ์ด และมีปุ่ม “สนใจ”) ข้อมูลรายวิชาได้จาก API ของ Express ที่ <code>GET /api/courses</code> จงอธิบาย<ul><li>(ก) ควรเรียก API ไว้ที่จุดใดของ Component แม่ ใช้เครื่องมือหรือคำสั่งใด และเพราะเหตุใด</li><li>(ข) Component แม่ส่งข้อมูลรายวิชาให้การ์ดแต่ละใบผ่านช่องทางใด</li><li>(ค) เมื่อผู้ใช้กดปุ่ม “สนใจ” ในการ์ด Component ลูกจะแจ้ง Component แม่ผ่านช่องทางใด</li><li>(ง) ฝั่ง Express ควรตอบรหัสสถานะใดเมื่อดึงข้อมูลสำเร็จ และควรตอบรหัสใดหากฐานข้อมูลล่มระหว่างประมวลผล</li><li>(จ) หากผู้พัฒนาเขียน <code>req</code>, <code>res</code> หรือ <code>app.get</code> ลงในไฟล์ Component ของ Vue ถือว่าผิดหลักอย่างไร</li></ul>",
 r:[["(ก) เรียกใน onMounted ด้วย async/await และ Axios เพราะทำงานทันทีหลัง Component แสดงผลแล้ว เหมาะกับการดึงข้อมูลครั้งแรกเมื่อเปิดหน้า",1],
    ["(ข) แม่ส่งข้อมูลลงไปลูกผ่าน Props (เช่นวนการ์ดด้วย v-for พร้อม :key)",1],
    ["(ค) ลูกแจ้งเหตุการณ์ย้อนกลับไปแม่ผ่าน Emit",1],
    ["(ง) สำเร็จตอบ 200 OK และฐานข้อมูลล่มตอบ 500 Internal Server Error พร้อมความหมาย",1],
    ["(จ) req / res / app.get เป็นไวยากรณ์ฝั่ง Backend (Express) ส่วน Vue เป็น Frontend ใช้ ref และ Directive ไม่ควรเขียนปะปนกัน",1]],
 m:"<b>(ก)</b> เรียกใน <code>onMounted</code> ของ CourseList เช่น <code>onMounted(async () =&gt; { const res = await axios.get('/api/courses'); courses.value = res.data; })</code> เพราะ onMounted เป็น Lifecycle Hook ที่ทำงานอัตโนมัติทันทีหลัง Component ถูกสร้างและแสดงผลบนหน้าเว็บแล้ว จึงเป็นจุดเริ่มต้นที่นิยมใช้เรียก API (เช่น Axios) เพื่อดึงข้อมูลมาแสดงครั้งแรก และใช้ <code>await</code> รอจนได้ข้อมูลจริงก่อนใส่ลง <code>courses.value</code> <b>(ข)</b> ส่งผ่าน <b>Props</b> ซึ่งเป็นช่องทางส่งข้อมูลจากแม่ลงไปลูก เช่น วน <code>&lt;CourseCard v-for=\"c in courses\" :key=\"c.code\" ...&gt;</code> แล้วส่งข้อมูลวิชาแต่ละตัวลงไป <b>(ค)</b> ลูกส่งเหตุการณ์ย้อนกลับไปแจ้งแม่ผ่าน <b>Emit</b> แม่จึงรับรู้ว่าผู้ใช้สนใจวิชาใด <b>(ง)</b> ดึงข้อมูลสำเร็จตอบ <b>200 OK</b> (ประมวลผลสำเร็จและส่งข้อมูลกลับ) เช่น <code>res.status(200).json(courses)</code> ถ้าฐานข้อมูลล่มตอบ <b>500 Internal Server Error</b> เพราะเป็นความผิดพลาดภายในฝั่งเซิร์ฟเวอร์เอง ไม่ใช่ความผิดของ Client <b>(จ)</b> <code>req</code>, <code>res</code>, <code>app.get</code> เป็นไวยากรณ์ของ Express ซึ่งทำงานฝั่ง Backend ส่วน Component ของ Vue เป็นฝั่ง Frontend ใช้ <code>ref</code>, <code>computed</code>, Directive อย่าง <code>v-for</code> และ <code>@click</code> Study Guide เน้นว่าต้องแยกไวยากรณ์สองฝั่งไม่ให้เขียนปะปนกัน ฝั่ง Vue ติดต่อ Backend ได้โดยการส่ง Request ไปยัง API เท่านั้น"}
];

(function(){
  var mc=document.getElementById('e2-mc'), wr=document.getElementById('e2-wr'); if(!mc||!wr) return;
  var KEY='webdev-exam2', KEYS=['ก','ข','ค','ง'], S=null;
  try{ S=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ S=null; }
  if(!S||typeof S!=='object') S={};
  S.mc=S.mc||{}; S.sub=!!S.sub; S.wr=S.wr||{};
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  function fmt(n){ return (Math.round(n*100)/100).toString(); }
  function $(id){ return document.getElementById(id); }
  var subBtn=$('e2-submit'), info=$('e2-mc-info'), res=$('e2-mc-res');

  E2M.forEach(function(q,i){
    var el=document.createElement('article'); el.className='exq'; el.id='e2m'+(i+1);
    var h='<div class="hd"><span class="no">ข้อ '+(i+1)+'</span><span class="tags"><span class="tag">'+esc(q.s)+'</span></span><span class="pts">1 คะแนน</span></div>'+
      '<div class="qt" id="e2m-q'+i+'">'+esc(q.q)+'</div>'+(q.code?codeBlock(q.code,'โค้ด / ข้อมูลประกอบคำถาม',/^\(ก\)/.test(q.code)?'':langOf(q.code)):'')+
      '<fieldset class="qz-opts" aria-labelledby="e2m-q'+i+'">';
    q.c.forEach(function(c,j){ h+='<label class="qz-opt" data-i="'+j+'"><input type="radio" name="e2m'+i+'" value="'+j+'"><span class="k">'+KEYS[j]+'</span><span>'+esc(c)+'</span><span class="mk"></span></label>'; });
    h+='</fieldset><div data-fb></div>';
    el.innerHTML=h; mc.appendChild(el);
    el.querySelectorAll('input').forEach(function(r){ r.checked=(S.mc[i]===+r.value);
      r.addEventListener('change',function(){ if(S.sub) return; S.mc[i]=+r.value; save(); count(); }); });
  });
  hlAll(mc);

  function answered(){ return E2M.filter(function(q,i){ return S.mc[i]!==undefined; }).length; }
  function mcScore(){ var r=0; E2M.forEach(function(q,i){ if(S.mc[i]===q.a) r++; }); return r; }
  function count(){ if(!S.sub) info.textContent='ตอบแล้ว '+answered()+' จาก '+E2M.length+' ข้อ'; }
  function paintMc(){
    E2M.forEach(function(q,i){
      var el=$('e2m'+(i+1)), fb=el.querySelector('[data-fb]'), opts=el.querySelector('.qz-opts'), pick=S.mc[i];
      el.querySelectorAll('input').forEach(function(r){ r.disabled=S.sub; r.checked=(pick===+r.value); });
      opts.classList.toggle('locked',S.sub);
      el.querySelectorAll('.qz-opt').forEach(function(l){ l.classList.remove('right','wrong'); l.querySelector('.mk').textContent=''; });
      el.classList.toggle('scored',S.sub);
      if(!S.sub){ fb.innerHTML=''; return; }
      var ok=pick===q.a;
      el.querySelectorAll('.qz-opt').forEach(function(l){ var j=+l.dataset.i;
        if(j===q.a){ l.classList.add('right'); l.querySelector('.mk').textContent='✓ คำตอบที่ถูก'; }
        else if(j===pick){ l.classList.add('wrong'); l.querySelector('.mk').textContent='✗ ที่คุณเลือก'; } });
      fb.innerHTML='<div class="qz-fb'+(ok?'':' no')+'"><div class="h">'+(ok?'✓ ถูกต้อง +1 คะแนน':(pick===undefined?'— ไม่ได้ตอบ':'✗ ยังไม่ถูก')+' · คำตอบคือ '+KEYS[q.a]+'. '+esc(q.c[q.a]))+'</div><div>'+esc(q.ex)+'</div><div class="meta">ทบทวนเนื้อหา: <a href="#ch'+q.ch+'">บทที่ '+q.ch+'</a></div></div>';
    });
    subBtn.textContent=S.sub?'ล้างคำตอบตอนที่ 1 แล้วทำใหม่':'ส่งคำตอบตอนที่ 1';
    subBtn.classList.toggle('ghost',S.sub);
    if(S.sub){
      var r=mcScore(), by={};
      E2M.forEach(function(q,i){ by[q.s]=by[q.s]||{r:0,t:0}; by[q.s].t++; if(S.mc[i]===q.a) by[q.s].r++; });
      info.textContent='ตอนที่ 1 ได้ '+r+' / '+E2M.length+' คะแนน';
      var h='<div class="qz-score"><span class="big">'+r+' / '+E2M.length+'</span><span class="pct">'+Math.round(r/E2M.length*100)+'%</span></div><div class="tbl qz-break"><table><thead><tr><th>หมวด</th><th class="num">คะแนน</th></tr></thead><tbody>';
      Object.keys(by).forEach(function(k){ var b=by[k]; h+='<tr><td>'+esc(k)+'</td><td class="num">'+b.r+' / '+b.t+'<span class="qz-mini"><i style="width:'+(b.r/b.t*100)+'%"></i></span></td></tr>'; });
      h+='</tbody></table></div><p class="cap">เลื่อนดูเฉลยและคำอธิบายใต้แต่ละข้อได้เลย</p>';
      res.innerHTML=h; res.hidden=false;
    } else { res.hidden=true; res.innerHTML=''; count(); }
    tally();
  }
  var armedSub=false;
  subBtn.addEventListener('click',function(){
    if(S.sub){
      if(!armedSub){ armedSub=true; subBtn.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'; setTimeout(function(){ if(armedSub){ armedSub=false; paintMc(); } },4000); return; }
      armedSub=false; S.mc={}; S.sub=false; save(); paintMc(); mc.scrollIntoView({block:'start'}); return;
    }
    var left=E2M.length-answered();
    if(left>0 && !armedSub){ armedSub=true; subBtn.textContent='ยังไม่ได้ตอบ '+left+' ข้อ · กดอีกครั้งเพื่อส่ง'; setTimeout(function(){ if(armedSub){ armedSub=false; paintMc(); } },4000); return; }
    armedSub=false; S.sub=true; save(); paintMc(); res.scrollIntoView({block:'nearest'});
  });

  E2W.forEach(function(e,i){
    var s=S.wr[i]||(S.wr[i]={a:'',k:[],shown:false});
    var el=document.createElement('article'); el.className='exq'; el.id='e2w'+(i+1);
    var h='<div class="hd"><span class="no">ข้อ '+(i+1)+'</span><span class="tags"><span class="tag">'+esc(e.t)+'</span><a class="tag" href="#ch'+e.ch+'">ทบทวน บทที่ '+e.ch+'</a></span><span class="pts">5 คะแนน</span></div>'+
      '<div class="qt">'+e.q+'</div>'+(e.code?codeBlock(e.code,'โค้ดประกอบโจทย์',langOf(e.code)):'')+
      '<label class="cnt" for="e2w-a'+i+'">คำตอบของคุณ</label><textarea id="e2w-a'+i+'" placeholder="ตอบให้ครบทุกข้อย่อย ข้อละ 1 คะแนน"></textarea>'+
      '<div class="row"><button class="btn" type="button" data-act="check">ตรวจคำตอบ</button><span class="cnt" data-cnt></span></div>'+
      '<div class="rub" hidden><h5>เกณฑ์ให้คะแนน · ติ๊กข้อที่คำตอบของคุณครอบคลุม</h5>';
    e.r.forEach(function(r,j){ h+='<label><input type="checkbox" data-j="'+j+'"><span>'+esc(r[0])+'</span><span class="w">'+fmt(r[1])+' คะแนน</span></label>'; });
    h+='<div class="got">ได้ <span data-got>0</span> / 5 คะแนน</div><div class="model"><b>แนวคำตอบตัวอย่าง</b><br>'+e.m+'</div></div>';
    el.innerHTML=h; wr.appendChild(el);
    var ta=el.querySelector('textarea'), rub=el.querySelector('.rub'), cnt=el.querySelector('[data-cnt]');
    ta.value=s.a||'';
    function cntf(){ var n=ta.value.trim().length; cnt.textContent=n?('พิมพ์แล้ว '+n+' ตัวอักษร'):''; }
    ta.addEventListener('input',function(){ s.a=ta.value; save(); cntf(); }); cntf();
    el.querySelectorAll('.rub input').forEach(function(cb){ cb.checked=s.k.indexOf(+cb.dataset.j)>=0;
      cb.addEventListener('change',function(){ var j=+cb.dataset.j; s.k=s.k.filter(function(x){return x!==j}); if(cb.checked) s.k.push(j); save(); tally(); }); });
    el.querySelector('[data-act="check"]').addEventListener('click',function(){ s.shown=!s.shown; save(); paint(); });
    function paint(){ rub.hidden=!s.shown; el.classList.toggle('scored',s.shown); el.querySelector('[data-act="check"]').textContent=s.shown?'ซ่อนเกณฑ์และเฉลย':'ตรวจคำตอบ'; tally(); }
    el._paint=paint; paint();
  });
  hlAll(wr);

  function tally(){
    var p1=S.sub?mcScore():0, p2=0, done=0;
    E2W.forEach(function(e,i){ var s=S.wr[i]; if(!s) return; var g=0; s.k.forEach(function(j){ if(e.r[j]) g+=e.r[j][1]; });
      var el=$('e2w'+(i+1)), o=el&&el.querySelector('[data-got]'); if(o) o.textContent=fmt(g);
      if(s.shown){ done++; p2+=g; } });
    $('e2-p1').textContent=S.sub?fmt(p1):'–';
    $('e2-p2').textContent=fmt(p2);
    $('e2-total').textContent=fmt(p1+p2);
    $('e2-done').textContent='ปรนัย '+(S.sub?'ส่งแล้ว':'ยังไม่ส่ง')+' · อัตนัยตรวจแล้ว '+done+' จาก '+E2W.length+' ข้อ';
  }
  paintMc();

  var rs=$('e2-reset'), armed=false;
  rs.addEventListener('click',function(){
    if(!armed){ armed=true; rs.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'; setTimeout(function(){ armed=false; rs.textContent='ล้างคำตอบชุดที่ 2'; },4000); return; }
    armed=false; rs.textContent='ล้างคำตอบชุดที่ 2';
    S.mc={}; S.sub=false;
    E2W.forEach(function(e,i){ var w=S.wr[i]; w.a=''; w.k=[]; w.shown=false; var el=$('e2w'+(i+1)); el.querySelector('textarea').value=''; el.querySelector('[data-cnt]').textContent=''; el.querySelectorAll('.rub input').forEach(function(c){c.checked=false;}); el._paint(); });
    save();
    paintMc();
  });
  if('IntersectionObserver' in window){ new IntersectionObserver(function(en){ document.body.classList.toggle('in-exam2', en[0].isIntersecting); },{rootMargin:'0px 0px -20% 0px'}).observe($('exam2')); }
})();
