/* ---------- แบบทดสอบปรนัย 100 ข้อ (จากไฟล์สรุป Node.js และ Vue.js ของอาจารย์) ---------- */
var Q100 = [{"ch":0,"q":"ในรายวิชานี้ Vue.js เป็นเครื่องมือของฝั่งใด และทำงานที่ไหน","c":["Back-end · ทำงานในเบราว์เซอร์","Back-end · ทำงานบนเซิร์ฟเวอร์","ฐานข้อมูล · เก็บข้อมูลถาวร","Front-end · ทำงานในเบราว์เซอร์ของผู้ใช้"],"a":3,"ex":"Vue.js คือเครื่องมือฝั่ง Front-end ทำงานในเบราว์เซอร์ แสดงผลและรับการกดปุ่ม ส่วน Node.js + Express คือฝั่ง Back-end ที่ทำงานบนเซิร์ฟเวอร์"},
{"ch":0,"q":"ในการเปรียบเทียบเว็บแอปกับร้านอาหาร “ห้องครัวที่ลูกค้าไม่เห็น” ตรงกับส่วนใด","c":["Front-end","Request","Response","Back-end"],"a":3,"ex":"หน้าร้านและพนักงานรับออเดอร์ = Front-end · ห้องครัว = Back-end · ตู้เย็นวัตถุดิบ = ฐานข้อมูล · ใบสั่งอาหาร = Request · จานอาหารที่ส่งกลับ = Response"},
{"ch":0,"q":"ในการเปรียบเทียบเดียวกัน “ใบสั่งอาหารที่ส่งเข้าครัว” และ “จานอาหารที่ส่งกลับออกมา” ตรงกับอะไรตามลำดับ","c":["ฐานข้อมูล และ Front-end","Request และ Response","Response และ Request","Front-end และ Back-end"],"a":1,"ex":"ฝั่งผู้ใช้ส่ง Request (ใบสั่ง) เข้าไป แล้ว Back-end ส่ง Response (จานอาหาร) กลับออกมา ทั้งสองฝั่งคุยกันด้วย Request/Response ผ่าน HTTP"},
{"ch":0,"q":"เหตุใดจึง “ห้ามเก็บความลับ” เช่น รหัสผ่านฐานข้อมูล ไว้ในโค้ดฝั่ง Front-end","c":["เพราะโค้ด Front-end อยู่ในเบราว์เซอร์ ผู้ใช้เปิดดูโค้ดได้","เพราะ Front-end เขียนด้วยภาษาอื่นที่เก็บข้อความไม่ได้","เพราะ Front-end ทำงานช้ากว่า Back-end","เพราะ Vue ลบตัวแปรทิ้งทุกครั้งที่หน้าจออัปเดต"],"a":0,"ex":"Front-end ทำงานในเครื่องผู้ใช้ ผู้ใช้เปิดดูโค้ดได้ จึงห้ามเก็บความลับ ส่วนโค้ด Back-end อยู่บนเซิร์ฟเวอร์ ผู้ใช้มองไม่เห็น"},
{"ch":0,"q":"ส่วนใดเป็น “ทางเดียว” ที่ควรแตะฐานข้อมูลได้","c":["Back-end","เบราว์เซอร์ของผู้ใช้","ไฟล์ <template> ของ Vue","Front-end"],"a":0,"ex":"Back-end ทำงานบนเซิร์ฟเวอร์ ตรวจ Login สิทธิ์ ประมวลผล และเป็นทางเดียวที่แตะฐานข้อมูลได้"},
{"ch":0,"q":"Front-end และ Back-end สื่อสารกันด้วยวิธีใด และข้อมูลที่ส่งกลับไปมานิยมอยู่ในรูปแบบใด","c":["ใช้ v-model ผูกตัวแปรข้ามเครื่อง","ส่ง Request และ Response ผ่าน HTTP โดยใช้ JSON เป็นภาษากลาง","คัดลอกไฟล์ .vue ไปไว้บนเซิร์ฟเวอร์","เรียกตัวแปร ref ของกันและกันได้โดยตรง"],"a":1,"ex":"ทั้งสองฝั่งคุยกันด้วย Request และ Response ผ่าน HTTP ตามเคล็ดจำ “Vue อยู่หน้า Express อยู่หลัง JSON คือภาษากลาง”"},
{"ch":0,"q":"โค้ดนี้เป็นโค้ดของฝั่งใด","code":"app.get('/api/menu', (req, res) => {\n  res.json(['ข้าวผัด', 'ต้มยำ']);\n});","c":["ฐานข้อมูล","ทำงานได้ทั้งสองฝั่งเหมือนกัน","Front-end (Vue)","Back-end (Express)"],"a":3,"ex":"เจอคำสำคัญ app.get, req, res = Express ซึ่งเป็นฝั่งหลัง (Back-end) ถ้าเจอ ref, v-, <template> จึงจะเป็น Vue (ฝั่งหน้า)"},
{"ch":0,"q":"ข้อใดเป็นหน้าที่ของ Front-end Developer มากที่สุด","c":["ออกแบบ API และตรรกะธุรกิจ","จัดวางปุ่มและเมนูให้ใช้งานง่ายบนทุกขนาดจอ","ตรวจสิทธิ์ผู้ใช้บนเซิร์ฟเวอร์","ดูแลความปลอดภัยของฐานข้อมูล"],"a":1,"ex":"Front-end Developer ดูแลหน้าเว็บ จัดวางปุ่ม เมนู ให้ใช้งานง่ายบนทุกจอ ส่วน API ตรรกะธุรกิจ ความปลอดภัย และฐานข้อมูล เป็นงานของ Back-end Developer"},
{"ch":0,"q":"เกณฑ์ที่ถูกต้องในการแยกว่าโค้ดเป็น Front-end หรือ Back-end คือข้อใด","c":["เขียนด้วยภาษา JavaScript หรือไม่","ไฟล์ยาวกี่บรรทัด","ผู้ใช้มองเห็นหรือมองไม่เห็นโค้ดนั้น","โค้ดทำงานที่ไหน (เบราว์เซอร์หรือเซิร์ฟเวอร์) และรับผิดชอบอะไร"],"a":3,"ex":"“สิ่งที่มองเห็นคือ Front-end” ไม่ถูกทั้งหมด เพราะ Front-end ก็มีส่วนที่มองไม่เห็น เกณฑ์ที่ถูกคือดูว่าโค้ดทำงานที่ไหนและรับผิดชอบอะไร (ทั้งสองฝั่งเขียนด้วย JavaScript เหมือนกัน)"},
{"ch":1,"q":"โค้ดนี้จะเกิดอะไรขึ้น","code":"const price = 290;\nprice = 300;","c":["price กลายเป็น 590","price กลายเป็น undefined","price กลายเป็น 300","เกิด error เพราะ const ห้ามกำหนดค่าใหม่ด้วย ="],"a":3,"ex":"const คือตัวแปรที่ห้ามกำหนดค่าใหม่ด้วย = ถ้าต้องการตัวแปรที่เปลี่ยนค่าได้ให้ใช้ let"},
{"ch":1,"q":"ผลลัพธ์ของ console.log คืออะไร","code":"const laptop = { title: 'Laptop', price: 25000 };\nlaptop.price = 20000;\nconsole.log(laptop.price);","c":["20000","undefined","เกิด error เพราะ laptop เป็น const","25000"],"a":0,"ex":"const ห้ามแค่การเขียน laptop = ของใหม่ แต่ยังแก้ property ข้างใน Object ได้ จึงพิมพ์ 20000"},
{"ch":1,"q":"ผลลัพธ์ของ console.log คืออะไร","code":"const tech = ['HTML', 'CSS', 'Node.js'];\nconsole.log(tech[1]);","c":["'HTML'","undefined","'CSS'","'Node.js'"],"a":2,"ex":"Array เริ่มนับตำแหน่งที่ 0 ดังนั้น tech[0] = 'HTML', tech[1] = 'CSS', tech[2] = 'Node.js'"},
{"ch":1,"q":"ข้อใดเป็นการเขียน Arrow function ที่ถูกต้อง (แบบที่ใช้บ่อยใน Express)","c":["(req, res) -> { ... }","function => (req, res) { ... }","=> (req, res) { ... }","(req, res) => { ... }"],"a":3,"ex":"Arrow function คือฟังก์ชันแบบย่อ เขียนเป็น (พารามิเตอร์) => { ... } เช่น (req, res) => { ... } ใน app.get"},
{"ch":1,"q":"ผลลัพธ์ของ console.log คืออะไร","code":"let x = 'Vue';\nlet y = x;\ny = 'Express';\nconsole.log(x, y);","c":["Vue Express","Express Vue","Express Express","Vue Vue"],"a":0,"ex":"String เป็น Primitive คัดลอก “ค่า” แยกกล่องกันจริง การเปลี่ยน y จึงไม่กระทบ x"},
{"ch":1,"q":"ผลลัพธ์ของ console.log คืออะไร","code":"const productA = { title: 'Laptop', price: 25000 };\nconst productC = { ...productA };\nproductC.price = 19000;\nconsole.log(productA.price);","c":["25000","undefined","เกิด error","19000"],"a":0,"ex":"{ ...productA } ใช้ Spread กระจายของออกมาใส่ Object ใหม่ (สำเนาแยก) แก้ productC จึงไม่กระทบ productA"},
{"ch":1,"q":"ผลลัพธ์ของ console.log คืออะไร","code":"const list1 = ['A', 'B'];\nconst list2 = list1;\nlist2.push('C');\nconsole.log(list1.length);","c":["2","1","undefined","3"],"a":3,"ex":"Array เป็น Reference Type การใช้ = ทำให้ list2 ชี้ Array ก้อนเดียวกับ list1 เพิ่ม 'C' ผ่าน list2 ก็คือเพิ่มในก้อนเดียวกัน list1 จึงมี 3 ตัว"},
{"ch":1,"q":"ผลลัพธ์ของ console.log(a) คืออะไร","code":"const a = [1, 2];\nconst b = [...a, 3];\nconsole.log(a);","c":["[3]","[1, 2, 3]","[1, 2]","[[1, 2], 3]"],"a":2,"ex":"Spread ... กระจายสมาชิกของ a ออกมาใส่ Array ใหม่ b = [1, 2, 3] โดยไม่กระทบต้นฉบับ a จึงยังเป็น [1, 2]"},
{"ch":1,"q":"การเขียน const productC = { ...productA }; เรียกว่าการคัดลอกแบบใด","c":["การแปลง Object เป็น JSON","การชี้ร่วม (productC ชี้ก้อนเดียวกับ productA)","สำเนาแยกแบบชั้นเดียว (shallow copy)","การแปลง Object เป็น Array"],"a":2,"ex":"Spread กับ Object ให้สำเนาแยก แก้ productC.price ไม่กระทบ productA แต่คัดลอกเพียงชั้นเดียว (shallow copy)"},
{"ch":1,"q":"ข้อใดอธิบายคำว่า JavaScript เป็น Single-thread ได้ถูกต้อง","c":["ทำงานได้เฉพาะในเบราว์เซอร์","ทำงานได้หลายอย่างพร้อมกันไม่จำกัด","ทำงานได้ทีละอย่าง ถ้ารองานช้าเฉย ๆ ทั้งโปรแกรมจะค้าง","ใช้ได้เฉพาะตัวแปรแบบ const"],"a":2,"ex":"JavaScript มี “คนทำงานคนเดียว” ทำได้ทีละอย่าง งานที่ต้องรอจึงใช้ Promise และ async/await เพื่อไม่ให้โปรแกรมค้าง"},
{"ch":1,"q":"ในตัวอย่าง “สั่งกาแฟ” Promise เปรียบได้กับอะไร","c":["เมนูของร้าน","บัตรคิวที่ได้กลับมาก่อน แล้วค่อยได้กาแฟจริงทีหลัง","กาแฟที่ได้ทันที","ร้านที่ปิดรับลูกค้าคนอื่นระหว่างรอ"],"a":1,"ex":"Promise คือ “สัญญาว่าจะได้ผลทีหลัง” เหมือนบัตรคิว ส่วน await คือการยืนรอจนได้กาแฟจริงก่อนทำขั้นถัดไป"},
{"ch":1,"q":"โค้ดนี้จะเกิดอะไรขึ้น","code":"function loadUser() {\n  const user = await database.getUserById(101);\n  console.log(user);\n}","c":["ทำงานปกติและพิมพ์ข้อมูลผู้ใช้","เกิด SyntaxError เพราะใช้ await ในฟังก์ชันที่ไม่มี async","พิมพ์ 101","พิมพ์ undefined"],"a":1,"ex":"await ใช้ได้ในฟังก์ชัน async เท่านั้น ถ้าใส่ await ในฟังก์ชันที่ไม่มี async จะเกิด SyntaxError"},
{"ch":1,"q":"ตัวแปร response ในโค้ดนี้จะเก็บอะไร","code":"async function fetchUserData() {\n  const response = database.getUserById(101); // ลืม await\n  console.log(response);\n}","c":["เกิด SyntaxError","Promise ที่ยังไม่เสร็จ ไม่ใช่ข้อมูลผู้ใช้","ข้อมูลผู้ใช้รหัส 101","ตัวเลข 101"],"a":1,"ex":"ถ้าลืม await หน้า database.getUserById(101) ตัวแปร response จะได้ Promise ที่ยังไม่เสร็จ (บัตรคิว) ไม่ใช่ข้อมูลจริง"},
{"ch":1,"q":"ตามเคล็ดจำในบทเรียน async และ await ควร “ติด” ไว้ที่ใดตามลำดับ","c":["async ติดหน้างานที่ต้องรอ · await ติดหน้าฟังก์ชัน","async ติดหน้าฟังก์ชัน · await ติดหน้างานที่ต้องรอ","ทั้งสองติดท้าย console.log","ทั้งสองติดหน้าตัวแปร const"],"a":1,"ex":"“async ติดหน้าฟังก์ชัน await ติดหน้างานที่ต้องรอ” ฟังก์ชัน async คืนค่าเป็น Promise เสมอ และ await ใช้หน้าคำสั่งที่คืน Promise"},
{"ch":1,"q":"งานใดควรเขียนด้วย async / await มากที่สุด","c":["อ่านข้อมูลจากฐานข้อมูลหรือเรียก API","ประกาศตัวแปร const","พิมพ์ข้อความด้วย console.log","บวกเลขสองจำนวน"],"a":0,"ex":"งานที่ต้องรอ เช่น ฐานข้อมูล API หรือไฟล์ เขียนด้วย async/await เพื่อให้โปรแกรมไม่ค้าง งานคำนวณทันทีไม่ต้องรอ"},
{"ch":2,"q":"Node.js ทำให้เกิดสิ่งใดขึ้น","c":["ทำให้ HTML รันบนฐานข้อมูลได้","ทำให้ Vue ไม่ต้องใช้เบราว์เซอร์","เป็นฐานข้อมูลสำหรับเก็บ JSON","ทำให้ JavaScript รันนอกเบราว์เซอร์ได้ จึงใช้เขียนเซิร์ฟเวอร์ได้"],"a":3,"ex":"Node.js ทำให้ JavaScript รันนอกเบราว์เซอร์ได้ จึงใช้ทำเซิร์ฟเวอร์ได้ และ Express.js ต่อยอดจากตรงนี้"},
{"ch":2,"q":"Express.js คืออะไร","c":["Framework ฝั่ง Front-end สำหรับวาดหน้าจอ","ฐานข้อมูลของ Node.js","ภาษาโปรแกรมใหม่ที่ใช้แทน JavaScript","Web Framework บน Node.js ที่ช่วยสร้าง API และจัดเส้นทางได้ง่าย"],"a":3,"ex":"Express.js คือ Web Framework บน Node.js ช่วยสร้าง API และจัดเส้นทาง (Routing) ได้ง่าย"},
{"ch":2,"q":"ถ้าเปรียบ Node.js เป็น “ตัวอาคารร้าน” Express เปรียบได้กับอะไร","c":["ตู้เย็นเก็บวัตถุดิบ","ใบสั่งอาหาร","ลูกค้าที่เข้าร้าน","ระบบจัดการร้านสำเร็จรูปที่มีโต๊ะรับออเดอร์และป้ายบอกทางเตรียมไว้"],"a":3,"ex":"Node.js คือตัวอาคารที่ทำให้เปิดร้านได้ ส่วน Express คือระบบจัดการร้านสำเร็จรูป เราไม่ต้องสร้างทุกอย่างเอง"},
{"ch":2,"q":"บรรทัด const express = require('express'); ทำหน้าที่อะไร","c":["ติดตั้ง middleware แปลง JSON","นำเข้า (หยิบ) เครื่องมือ Express มาใช้","สร้าง instance ของแอปแล้วเปิดพอร์ต","เปิดเซิร์ฟเวอร์ที่พอร์ต 3000"],"a":1,"ex":"ขั้นที่ ① require('express') คือการนำเข้า Express ส่วนการสร้างแอปคือ express() และการเปิดพอร์ตคือ app.listen()"},
{"ch":2,"q":"ตามเคล็ดจำ “หยิบเครื่องมือ สร้างร้าน ตั้งด่านแกะพัสดุ แล้วเปิดประตูที่พอร์ต” บรรทัดใดคือ “ตั้งด่านแกะพัสดุ”","c":["app.use(express.json());","const express = require('express');","const app = express();","app.listen(3000);"],"a":0,"ex":"ลำดับ 4 บรรทัดเปิดร้าน: require → express() → use(json) → listen ซึ่ง app.use(express.json()) คือด่านที่แกะกล่องพัสดุ JSON"},
{"ch":2,"q":"Request ที่ส่ง JSON มาเดินทางผ่านส่วนต่าง ๆ ตามลำดับใด","c":["Request เข้ามา → Route handler → express.json()","express.json() → app.listen() → Route handler","Route handler → express.json() → Request เข้ามา","Request เข้ามา → express.json() → Route handler"],"a":3,"ex":"Middleware คือด่านตรวจที่ทุก Request ต้องผ่านก่อนถึง Route ปลายทาง express.json() จึงแปลง Body ก่อน แล้ว Route handler จึงอ่าน req.body ได้"},
{"ch":2,"q":"ส่ง POST /api/users พร้อม JSON {\"name\":\"Ann\"} มาที่โค้ดนี้ ค่า req.body ใน route จะเป็นอะไร","code":"const app = express();\n\napp.post('/api/users', (req, res) => {\n  console.log(req.body);\n  res.send('ok');\n});\n\napp.use(express.json());\napp.listen(3000);","c":["undefined เพราะ middleware ประกาศหลัง route","{ name: 'Ann' }","'{\"name\":\"Ann\"}' แบบข้อความ","'Ann'"],"a":0,"ex":"middleware ต้องประกาศก่อน route ที่ใช้ req.body โค้ดนี้วาง app.use(express.json()) ไว้หลัง route ทำให้ตอน route ทำงาน Body ยังไม่ถูกแปลง req.body จึงเป็น undefined"},
{"ch":2,"q":"express.json() แปลงข้อมูลใน Body จากอะไรเป็นอะไร","c":["จาก Response เป็น Request","จากข้อความ JSON ดิบ เป็น Object ที่อ่านได้ที่ req.body","จาก Object เป็นข้อความ HTML","จาก URL เป็น req.params"],"a":1,"ex":"ก่อนผ่าน express.json() Body ยังเป็นข้อความดิบ เช่น {\"name\":\"Ann\"} หลังผ่านจะกลายเป็น Object วางไว้ที่ req.body"},
{"ch":2,"q":"มี app.use(express.json()) แล้ว Client ส่ง Body เป็น {\"name\":\"Ann\"} ค่า req.body.name จะเป็นอะไร","c":["'name'","undefined","'Ann'","{ name: 'Ann' }"],"a":2,"ex":"express.json() แปลง JSON เป็น Object ไว้ที่ req.body จึงอ่าน req.body.name ได้ = 'Ann'"},
{"ch":2,"q":"ข้อความใน callback ของ app.listen จะแสดงเมื่อใด","code":"app.listen(3000, () => {\n  console.log('Server is running on http://localhost:3000');\n});","c":["ไม่แสดงเลยจนกว่าจะปิดเซิร์ฟเวอร์","เมื่อเซิร์ฟเวอร์เปิดรับการเชื่อมต่อที่พอร์ต 3000 แล้ว","ทุกครั้งที่มี POST เข้ามา","ทุกครั้งที่ผู้ใช้กดปุ่มในหน้าเว็บ"],"a":1,"ex":"app.listen(port, callback) เปิดเซิร์ฟเวอร์รอรับการเชื่อมต่อที่พอร์ตนั้น แล้วเรียก callback หนึ่งครั้ง ข้อความจึงแสดงใน console ฝั่งเซิร์ฟเวอร์เมื่อเปิดสำเร็จ"},
{"ch":2,"q":"ต้องการให้เซิร์ฟเวอร์เปิดที่พอร์ต 8080 แทน ควรเขียนอย่างไร","c":["app.listen(8080, () => { ... });","app.use(8080);","app.port = 8080;","express(8080);"],"a":0,"ex":"พอร์ตคือพารามิเตอร์แรกของ app.listen(port, callback) จึงเปลี่ยนเป็น app.listen(8080, ...)"},
{"ch":2,"q":"ถ้าลบบรรทัด const app = express(); ออก แต่ยังเขียน app.use(express.json()); ต่อจะเกิดอะไรขึ้น","c":["error เพราะตัวแปร app ไม่มีอยู่ (ไม่ได้สร้างแอป)","เซิร์ฟเวอร์เปิดพอร์ต 3000 อัตโนมัติ","ทำงานได้ปกติ เพราะ require สร้างแอปให้แล้ว","req.body จะอ่านได้ทันที"],"a":0,"ex":"express() คือขั้นสร้าง instance ของแอปเก็บไว้ในตัวแปร app ถ้าไม่สร้าง ตัวแปร app ไม่มีอยู่ เรียก app.use ไม่ได้ ส่วน require แค่นำเข้าเครื่องมือ"},
{"ch":3,"q":"HTTP Method GET ตรงกับงาน CRUD ข้อใด","c":["Delete","Update","Create","Read"],"a":3,"ex":"GET = ดึงข้อมูล (Read) · POST = สร้าง (Create) · PUT = แก้ไข (Update) · DELETE = ลบ (Delete)"},
{"ch":3,"q":"งาน CRUD “Update” (แก้ไขข้อมูล) ตรงกับ HTTP Method ใด","c":["PUT","POST","DELETE","GET"],"a":0,"ex":"PUT ใช้แก้ไขข้อมูล เช่น PUT /api/courses/:code และนิยมตอบ 200 เมื่อสำเร็จ"},
{"ch":3,"q":"เส้นทางใดมี Route Parameter","c":["/api/courses/all","/api/courses/:code","/api/courses-list","/api/courses"],"a":1,"ex":"เส้นทางที่มี :ชื่อ เช่น /api/courses/:code เรียกว่า Route Parameter อ่านค่าได้จาก req.params.code"},
{"ch":3,"q":"Client เรียก GET /api/products/P99 จะได้ค่า pid เป็นอะไร","code":"app.get('/api/products/:pid', (req, res) => {\n  const pid = req.params.pid;\n  res.send(pid);\n});","c":["'pid'","undefined","'/api/products/P99'","'P99'"],"a":3,"ex":"ส่วนที่อยู่ตำแหน่ง :pid ใน URL คือ P99 จึงอ่านได้ req.params.pid = 'P99'"},
{"ch":3,"q":"Client เรียก GET /api/courses/CS101 ค่าที่ส่งกลับไปคืออะไร","code":"app.get('/api/courses/:code', (req, res) => {\n  res.send('รหัสวิชา: ' + req.params.courseId);\n});","c":["เซิร์ฟเวอร์ไม่ตอบอะไรเลย","'รหัสวิชา: undefined'","'รหัสวิชา: courseId'","'รหัสวิชา: CS101'"],"a":1,"ex":"ชื่อหลัง : กับชื่อใน req.params ต้องตรงกันทุกตัวอักษร route ใช้ :code จึงต้องอ่าน req.params.code การอ่าน req.params.courseId จะได้ undefined"},
{"ch":3,"q":"Client เรียก GET /api/items/5 ค่าที่ส่งกลับคืออะไร","code":"app.get('/api/items/:id', (req, res) => {\n  res.send(req.params.id + 1);\n});","c":["6","'51'","'6'","undefined"],"a":1,"ex":"ค่าใน req.params เป็น String เสมอ แม้ URL จะเป็นตัวเลข '5' + 1 ใน JavaScript จึงเป็นการต่อข้อความได้ '51' ไม่ใช่บวกเลข"},
{"ch":3,"q":"ใน res.status(200).json({ status: 'success' }) ส่วน .json(...) ทำหน้าที่อะไร","c":["กำหนดรหัสสถานะ","อ่าน JSON จาก Body ของ Request","ส่งข้อมูลกลับไปยัง Client ในรูปแบบ JSON","เปิดเซิร์ฟเวอร์"],"a":2,"ex":"res.status(รหัส) กำหนดรหัสสถานะ แล้วต่อด้วย .json(ข้อมูล) เพื่อส่งข้อมูล JSON กลับ ส่วนการอ่าน JSON จาก Body คือหน้าที่ของ express.json()"},
{"ch":3,"q":"รหัสสถานะ 200 OK หมายความว่าอะไร","c":["เซิร์ฟเวอร์เกิดข้อผิดพลาดภายใน","ประมวลผลสำเร็จตามปกติ และส่งข้อมูลกลับแล้ว","สร้างข้อมูลรายการใหม่สำเร็จ","Client ส่งข้อมูลมาไม่ถูกต้อง"],"a":1,"ex":"200 OK = สำเร็จตามปกติ ใช้กับ GET สำเร็จหรือแก้ไขสำเร็จ ส่วนสร้างใหม่สำเร็จใช้ 201"},
{"ch":3,"q":"โค้ดใน route เขียนผิดจนเกิด error ระหว่างประมวลผล (ไม่ใช่ความผิดของผู้ใช้) ควรตอบรหัสใด","c":["200 OK","201 Created","400 Bad Request","500 Internal Server Error"],"a":3,"ex":"500 คือข้อผิดพลาดภายในเซิร์ฟเวอร์เอง เช่น โค้ดพัง ฐานข้อมูลล่ม ไม่ใช่ความผิดของผู้ใช้"},
{"ch":3,"q":"รหัสสถานะที่ขึ้นต้นด้วยเลข 5 (5xx) บอกอะไร","c":["ทำงานสำเร็จ","สร้างข้อมูลใหม่สำเร็จ","ฝั่ง Client ส่งข้อมูลมาผิด","ฝั่ง Server ผิดหรือพังเอง"],"a":3,"ex":"ดูจากเลขตัวแรก: 2xx สำเร็จ · 4xx ฝั่ง Client ผิด · 5xx ฝั่ง Server ผิด"},
{"ch":3,"q":"เคล็ดจำ “2 ได้ 4 เธอ 5 ฉัน” คำว่า “เธอ” หมายถึงใคร","c":["Server","Client (ผู้ส่งคำขอมาผิด)","ฐานข้อมูล","ผู้พัฒนา Front-end"],"a":1,"ex":"2xx ได้ผลแล้ว · 4xx “เธอ” (Client) ส่งมาผิด · 5xx “ฉัน” (Server) พังเอง"},
{"ch":3,"q":"แก้ไขข้อมูลรายวิชาด้วย PUT /api/courses/:code สำเร็จ ตามตารางในบทเรียนนิยมตอบรหัสใด","c":["200","201","400","500"],"a":0,"ex":"PUT (แก้ไข) และ GET สำเร็จนิยมตอบ 200 ส่วน 201 ใช้กับ POST ที่สร้างข้อมูลใหม่"},
{"ch":3,"q":"ผู้ใช้กรอกอีเมลผิดรูปแบบ เช่น somchai@ แล้วกดสมัคร เซิร์ฟเวอร์ควรตอบรหัสใด","c":["400 Bad Request","201 Created","200 OK","500 Internal Server Error"],"a":0,"ex":"400 Bad Request ใช้เมื่อ Client ส่งข้อมูลมาไม่ถูกต้อง ไม่ครบ หรือผิดรูปแบบ เช่น ลืมกรอกชื่อ อีเมลผิดรูปแบบ"},
{"ch":3,"q":"ต้องการตอบว่าสร้างข้อมูลสำเร็จพร้อมส่ง JSON กลับ ข้อใดเขียนถูกต้อง","c":["req.status(201).json({ message: 'สำเร็จ' });","res.status(201).json({ message: 'สำเร็จ' });","res.json(201).status({ message: 'สำเร็จ' });","res.status = 201.json({ message: 'สำเร็จ' });"],"a":1,"ex":"รูปแบบคือ res.status(รหัส).json(ข้อมูล) ใช้ res (Response) ในการตอบกลับ ไม่ใช่ req"},
{"ch":3,"q":"ใน route handler (req, res) => { ... } ตัวแปรใดใช้ “ตอบกลับ” ไปหา Client","c":["res","req","app","express"],"a":0,"ex":"req (Request) คือข้อมูลที่ Client ส่งเข้ามา เช่น req.params, req.body ส่วน res (Response) ใช้ตอบกลับ เช่น res.status(...).json(...)"},
{"ch":3,"q":"ต้องการ API ดึงรายวิชา “ทั้งหมด” ตามหลัก RESTful ควรใช้ข้อใด","c":["GET /api/courses","POST /api/courses","PUT /api/courses/:code","DELETE /api/courses/:code"],"a":0,"ex":"ดึงข้อมูลใช้ GET และดึงทั้งหมดไม่ต้องระบุ :code จึงเป็น GET /api/courses"},
{"ch":4,"q":"“หัวใจของ Vue” ตามบทเรียนคืออะไร","c":["Reactivity เมื่อข้อมูลในตัวแปรเปลี่ยน หน้าเว็บอัปเดตตามเอง","Routing สำหรับจัดเส้นทาง API","Status Code สำหรับบอกผลลัพธ์","Middleware สำหรับแปลง JSON"],"a":0,"ex":"หัวใจของ Vue คือ Reactivity ข้อมูลเปลี่ยนแล้วหน้าเว็บ (DOM) อัปเดตตามเองโดยไม่ต้องสั่งแก้ HTML ส่วน Routing/Middleware/Status Code เป็นเรื่องของ Express"},
{"ch":4,"q":"ก่อนใช้ ref() ใน <script setup> ต้องเขียนบรรทัดใด","c":["app.use(ref());","const ref = require('express');","import { ref } from 'vue';","import ref from 'axios';"],"a":2,"ex":"ต้อง import { ref } from 'vue' ก่อน จึงเรียก ref() สร้างตัวแปร reactive ได้"},
{"ch":4,"q":"ref() เปรียบเหมือน “กล่องที่มีสัญญาณกันขโมย” ของจริงในกล่องอยู่ที่ใด","c":["ในช่อง .ref","ในช่อง .value","ในช่อง .data","ในตัวแปรโดยตรง ไม่มีช่องพิเศษ"],"a":1,"ex":"ของจริงอยู่ในช่อง .value เมื่อมีคนเปลี่ยนของในกล่อง สัญญาณจะดังให้ Vue วาดหน้าจอใหม่"},
{"ch":4,"q":"ไฟล์ .vue ในบทเรียนมี 2 ส่วนหลักคืออะไร","c":["req และ res","app.get และ app.listen","<script setup> และ <template>","<head> และ <body>"],"a":2,"ex":"<script setup> คือ “สมอง” เก็บข้อมูลและฟังก์ชัน ส่วน <template> คือ “หน้าตา” HTML ที่ผู้ใช้เห็น"},
{"ch":4,"q":"ส่วนใดของไฟล์ .vue ที่ “ไม่ต้อง” ใส่ .value เมื่อเรียกตัวแปร ref","c":["ฟังก์ชันใน <script setup>","ทั้งสองส่วนต้องใส่ .value เสมอ","<script setup>","<template> ภายใน {{ }}"],"a":3,"ex":"ใน <script> ต้องอ่านและแก้ผ่าน .value เสมอ แต่ใน <template> Vue แกะค่าให้อัตโนมัติ เรียกชื่อตัวแปรได้เลย"},
{"ch":4,"q":"หลังฟังก์ชัน rename() ทำงาน หน้าจอจะแสดงอะไร","code":"<script setup>\nimport { ref } from 'vue';\nconst name = ref('Ann');\nfunction rename() {\n  name.value = 'Ben';\n}\n</script>\n\n<template>\n  <p>สวัสดี {{ name }}</p>\n</template>","c":["สวัสดี Ben","สวัสดี [object Object]","สวัสดี name","สวัสดี Ann"],"a":0,"ex":"แก้ name.value เป็น 'Ben' แล้ว Reactivity ทำให้ {{ name }} ใน template อัปเดตเองเป็น Ben"},
{"ch":4,"q":"ทำไมการเขียน counter = counter + 5 ใน <script setup> จึงผิด (counter ประกาศด้วย const counter = ref(10))","c":["เพราะต้องเขียน +10 แทน +5","เพราะ ref ใช้ได้กับ String เท่านั้น","counter เป็นกล่อง ไม่ใช่ตัวเลข และประกาศด้วย const จึงกำหนดใหม่ไม่ได้ ต้องใช้ counter.value","เพราะต้องเขียนใน <template> เท่านั้น"],"a":2,"ex":"ref() ห่อค่าไว้ในกล่อง ต้องเขียน counter.value = counter.value + 5 การเขียน counter = ... คือพยายามแทนที่ตัวกล่องซึ่งเป็น const"},
{"ch":4,"q":"การเขียน {{ counter.value }} ใน <template> ถือว่าอย่างไรตามบทเรียน","c":["ไม่จำเป็น เพราะ Vue แกะค่าให้แล้ว เขียนแค่ {{ counter }}","จำเป็นต้องเขียนเสมอ","ใช้ได้เฉพาะกับ v-for","ทำให้ Reactivity ทำงานเร็วขึ้น"],"a":0,"ex":"จุดหลอก: ใน template เขียน {{ counter.value }} ไม่จำเป็น เพราะ Vue แกะค่าให้แล้ว เขียนแค่ {{ counter }}"},
{"ch":4,"q":"ข้อใดเขียนถูกต้องทั้งในส่วน script และ template","c":["script: count.value = count.value + 1 · template: {{ count() }}","script: count = count + 1 · template: {{ count.value }}","script: count = count + 1 · template: {{ count }}","script: count.value = count.value + 1 · template: {{ count }}"],"a":3,"ex":"เคล็ดจำ “สคริปต์ต้องแกะ เทมเพลตแกะให้” script ใส่ .value · template ไม่ใส่"},
{"ch":4,"q":"กดปุ่ม 3 ครั้ง หน้าจอจะแสดงค่าเท่าใด","code":"<script setup>\nimport { ref } from 'vue';\nconst stock = ref(100);\nfunction sell() {\n  stock.value = stock.value - 10;\n}\n</script>\n\n<template>\n  <p>คงเหลือ: {{ stock }}</p>\n  <button @click=\"sell\">ขาย 10 ชิ้น</button>\n</template>","c":["คงเหลือ: 100","คงเหลือ: 130","คงเหลือ: 70","คงเหลือ: 90"],"a":2,"ex":"เริ่ม 100 กดแต่ละครั้งลด 10 → 90, 80, 70 และ Reactivity ทำให้หน้าจออัปเดตทุกครั้ง"},
{"ch":4,"q":"ใน <template> ใช้สัญลักษณ์ใดแสดงค่าของตัวแปร","c":["{{ ชื่อตัวแปร }}","[[ ชื่อตัวแปร ]]","<% ชื่อตัวแปร %>","${ ชื่อตัวแปร }"],"a":0,"ex":"Vue ใช้ปีกกาคู่ {{ }} แสดงค่าตัวแปรใน template เช่น {{ counter }}"},
{"ch":4,"q":"เมื่อ counter.value เปลี่ยน ใครเป็นผู้ทำให้ข้อความบนหน้าจอเปลี่ยนตาม","c":["ผู้ใช้ต้องกดรีเฟรชหน้าเว็บ","Vue อัปเดตหน้าจอเองอัตโนมัติผ่านระบบ Reactivity","Express ส่ง Response มาแก้หน้าจอ","ต้องเขียนคำสั่งแก้ HTML เองทุกครั้ง"],"a":1,"ex":"ref เป็นตัวแปร reactive เมื่อค่าเปลี่ยน Vue วาดหน้าจอใหม่ให้เอง โดยไม่ต้องสั่งแก้ HTML"},
{"ch":5,"q":"Directive ใน Vue คืออะไร","c":["แอตทริบิวต์พิเศษที่ขึ้นต้นด้วย v- ใช้ผูกข้อมูลกับแท็ก HTML","รหัสสถานะของ HTTP","ตัวแปร reactive ที่สร้างด้วย ref()","ฟังก์ชันใน Express ที่ใช้จัดเส้นทาง"],"a":0,"ex":"Directive คือแอตทริบิวต์พิเศษที่ขึ้นต้นด้วย v- เช่น v-model, v-on, v-if, v-show, v-for"},
{"ch":5,"q":"สัญลักษณ์ @ ใน @click เป็นรูปย่อของ Directive ใด","c":["v-bind","v-on","v-model","v-for"],"a":1,"ex":"v-on:click=\"fn\" เขียนย่อได้เป็น @click=\"fn\" ใช้ดักเหตุการณ์จากผู้ใช้ (@ = “เมื่อ”)"},
{"ch":5,"q":"ช่องกรอกผูกด้วย v-model=\"keyword\" ถ้าในส่วน script สั่ง keyword.value = 'abc' จะเกิดอะไรขึ้นกับช่องกรอก","c":["ช่องกรอกถูกลบออกจาก DOM","ช่องกรอกไม่เปลี่ยน เพราะ v-model ทำงานทางเดียว","ข้อความในช่องกรอกเปลี่ยนเป็น abc เอง","เกิด error เพราะห้ามแก้ค่าใน script"],"a":2,"ex":"v-model เป็น Two-way binding (สะพานสองทาง) พิมพ์แล้วตัวแปรเปลี่ยน และตัวแปรเปลี่ยนแล้วช่องกรอกก็เปลี่ยนตาม"},
{"ch":5,"q":"เคล็ดจำ “ปิดม่าน” หมายถึง Directive ใด","c":["v-for","v-model","v-if","v-show"],"a":3,"ex":"“v-if รื้อบ้าน v-show ปิดม่าน” v-show ให้แท็กอยู่ใน DOM ตลอดแต่ซ่อนด้วย CSS ส่วน v-if สร้างหรือลบแท็กจริง"},
{"ch":5,"q":"v-show ซ่อนแท็กด้วยวิธีใด","c":["ลบแท็กออกจาก DOM จริง","เปลี่ยนข้อความในแท็กเป็นค่าว่าง","ใช้ CSS display: none แต่แท็กยังอยู่ใน DOM","ย้ายแท็กไปไว้ท้ายหน้า"],"a":2,"ex":"v-show แท็กอยู่ใน DOM ตลอด สลับซ่อนด้วย CSS display: none"},
{"ch":5,"q":"ข้อความต้อนรับที่แสดงเฉพาะหลังผู้ใช้ Login แล้ว และเงื่อนไขเปลี่ยนนาน ๆ ครั้ง ควรใช้ Directive ใด","c":["v-show","v-model","v-for","v-if"],"a":3,"ex":"เลือก v-if เมื่อเงื่อนไขเปลี่ยนนาน ๆ ครั้ง ถ้าไม่แสดงก็ไม่ต้องสร้างแท็กเลย ส่วน v-show เหมาะกับการสลับเปิดปิดบ่อย"},
{"ch":5,"q":"ข้อใดเขียน v-for ได้ถูกต้องตามรูปแบบในบทเรียน","c":["v-for=\"for book in books\"","v-for=\"book in books\"","v-for=\"book => books\"","v-for=\"books in book\""],"a":1,"ex":"รูปแบบคือ v-for=\"ชื่อแต่ละตัว in ชื่อ Array\" เช่น v-for=\"book in books\" และต้องมี :key ที่ไม่ซ้ำ"},
{"ch":5,"q":"เขียน <li v-for=\"book in books\" key=\"book.isbn\"> (ไม่มีโคลอนหน้า key) จะมีปัญหาอะไร","c":["v-for จะไม่วนลูปเลย","ไม่มีปัญหา ทำงานเหมือน :key ทุกประการ","book.isbn จะถูกแสดงบนหน้าจอ","key จะเป็นข้อความ \"book.isbn\" เหมือนกันทุกแถว ไม่ได้อ่านค่าจากตัวแปร"],"a":3,"ex":"key ต้องมีโคลอนนำหน้า (:key) เพื่อให้อ่านค่าจากตัวแปร ถ้าไม่มีโคลอน ค่าจะเป็นข้อความตรงตัว ซ้ำกันทุกแถว"},
{"ch":5,"q":"ถ้าใช้ค่า :key ซ้ำกันใน v-for อาจเกิดปัญหาใด","c":["Vue จัดการ Virtual DOM ได้ไม่แม่นยำ เช่น ลบรายการแล้วข้อมูลสลับแถว","เซิร์ฟเวอร์ตอบ 500","ข้อมูลใน Array ถูกลบทั้งหมด","v-model หยุดทำงาน"],"a":0,"ex":"ลืม :key หรือใช้ค่าซ้ำ Vue จะจัดการ Virtual DOM ไม่แม่นยำ ควรใช้ค่าไม่ซ้ำอย่าง book.isbn หรือ id"},
{"ch":5,"q":"จาก BookSearch.vue ในบทเรียน (books มี 2 เล่ม และใช้ v-for=\"book in books\") ถ้าพิมพ์คำว่า “vue” ในช่องค้นหา จะมี <li> แสดงกี่รายการ","c":["1 รายการ เฉพาะเล่มที่มีคำว่า Vue","2 รายการ เพราะตัวอย่างนี้ยังไม่ได้กรองตามคำค้น","0 รายการ","ขึ้นกับจำนวนตัวอักษรที่พิมพ์"],"a":1,"ex":"v-for วนจาก books ทั้งหมดจึงสร้าง <li> 2 อัน v-model แค่อัปเดต keyword ถ้าจะกรองต้องใช้ computed (บทที่ 6)"},
{"ch":5,"q":"กดปุ่ม 3 ครั้ง รายการเมนูจะแสดงหรือซ่อน","code":"<script setup>\nimport { ref } from 'vue';\nconst isOpen = ref(false);\n</script>\n\n<template>\n  <button @click=\"isOpen = !isOpen\">เมนู</button>\n  <ul v-show=\"isOpen\">\n    <li>หน้าแรก</li>\n  </ul>\n</template>","c":["แสดง (isOpen เป็น true)","เกิด error เพราะใน template ไม่ได้ใส่ .value","ถูกลบออกจาก DOM ถาวร","ซ่อน (isOpen เป็น false)"],"a":0,"ex":"เริ่ม false กด 1 ครั้ง true, 2 ครั้ง false, 3 ครั้ง true จึงแสดง (ใน template ไม่ต้องใส่ .value) และ v-show เหมาะกับการสลับบ่อยแบบนี้"},
{"ch":5,"q":"v-model เหมาะใช้กับแท็กใดมากที่สุด","c":["<h3> หัวข้อ","<ul> รายการ","<input> ช่องกรอกข้อมูล","<p> ย่อหน้าข้อความ"],"a":2,"ex":"v-model ผูกตัวแปรกับช่องกรอกแบบสองทาง เช่น <input v-model=\"keyword\">"},
{"ch":5,"q":"ข้อความใด “ไม่ถูกต้อง”","c":["v-show สร้างหรือลบแท็กออกจาก DOM จริง","v-model ผูกข้อมูลสองทาง","@click ใช้ดักการคลิก","v-for ต้องมี :key ที่ไม่ซ้ำเสมอ"],"a":0,"ex":"ที่สร้างหรือลบแท็กจริงคือ v-if ส่วน v-show แค่ซ่อนด้วย display: none ข้ออื่นตรงกับเคล็ดจำ “@ ฟัง : ผูก v-model สองทาง v-for ต้องมี key”"},
{"ch":6,"q":"computed จะคำนวณค่าใหม่เมื่อใด","c":["ทุก 1 วินาที","เฉพาะตอนเปิดเซิร์ฟเวอร์","เฉพาะเมื่อตัวแปร reactive ต้นทางเปลี่ยน","ทุกครั้งที่หน้าจอวาดใหม่"],"a":2,"ex":"computed จำผลไว้ (Caching) และคำนวณใหม่เฉพาะเมื่อตัวแปรต้นทางเปลี่ยน ส่วนฟังก์ชันธรรมดาคำนวณใหม่ทุกครั้งที่หน้าจอวาดใหม่"},
{"ch":6,"q":"มี const total = computed(() => ...) ควรแสดงใน template อย่างไร","c":["{{ total }}","{{ total.value() }}","{{ computed(total) }}","{{ total() }}"],"a":0,"ex":"computed ใช้เหมือนตัวแปร {{ total }} ส่วนฟังก์ชันธรรมดาเรียกแบบ {{ getTotal() }}"},
{"ch":6,"q":"total จะแสดงค่าเท่าใด","code":"const items = ref([\n  { name: 'ปากกา', price: 120 },\n  { name: 'สมุด', price: 80 },\n  { name: 'ยางลบ', price: 50 }\n]);\nconst total = computed(() =>\n  items.value.reduce((sum, i) => sum + i.price, 0)\n);","c":["120","250","200","0"],"a":1,"ex":"reduce บวก price ทีละรายการโดยเริ่มที่ 0: 0 + 120 + 80 + 50 = 250"},
{"ch":6,"q":"ถ้า keyword.value เป็น 'Vue' filteredBooks จะมีกี่รายการ","code":"const keyword = ref('Vue');\nconst books = ref([\n  { isbn: 'B01', name: 'พื้นฐาน JavaScript', price: 290 },\n  { isbn: 'B02', name: 'คู่มือ Vue.js 3', price: 350 }\n]);\nconst filteredBooks = computed(() => {\n  return books.value.filter(b => b.name.includes(keyword.value));\n});","c":["0 รายการ","1 รายการ (คู่มือ Vue.js 3)","2 รายการ","1 รายการ (พื้นฐาน JavaScript)"],"a":1,"ex":"filter เก็บเฉพาะเล่มที่ชื่อมีคำว่า 'Vue' มีแค่ “คู่มือ Vue.js 3” และ computed คำนวณใหม่เมื่อ keyword หรือ books เปลี่ยน"},
{"ch":6,"q":"ในบทเรียน computed ถูกเปรียบเหมือนอะไร","c":["กล่องที่มีสัญญาณกันขโมย","บัตรคิวที่ได้กลับมาก่อน","เครื่องคิดเลขที่จำคำตอบล่าสุด ถ้าตัวเลขเดิมก็หยิบคำตอบเดิมมาให้","ด่านตรวจที่ทุก Request ต้องผ่าน"],"a":2,"ex":"computed = เครื่องคิดเลขที่จำคำตอบล่าสุด (computed จำ ฟังก์ชันลืม) · ด่านตรวจ = middleware · บัตรคิว = Promise · กล่องกันขโมย = ref"},
{"ch":6,"q":"ลำดับวงจรชีวิตของ Component (แบบย่อในบทเรียน) ข้อใดถูกต้อง","c":["render → setup → อัปเดต → onMounted","onMounted → setup → render → อัปเดต","setup → onMounted → render → อัปเดต","setup → render → onMounted → อัปเดต"],"a":3,"ex":"ขั้น 1 setup สร้าง ref/computed · ขั้น 2 render วาด template · ขั้น 3 onMounted แสดงผลเสร็จแล้วเรียก API · ขั้น 4 ข้อมูลมาถึงแล้วหน้าจอวาดใหม่"},
{"ch":6,"q":"ใน CourseList.vue หลังบรรทัด courses.value = res.data; ทำงาน จะเกิดอะไรขึ้น","c":["Express จะตอบ 201","ต้องสั่งรีเฟรชหน้าเว็บเอง","ไม่มีอะไรเกิดขึ้นจนกว่าจะเรียก onMounted ซ้ำ","หน้าจออัปเดตแสดงรายวิชาเองผ่าน Reactivity"],"a":3,"ex":"ใส่ข้อมูลลง ref แล้วหน้าจออัปเดตเอง (ขั้น 4 ของวงจรชีวิต: ข้อมูลมาถึง ref เปลี่ยน หน้าจอวาดใหม่)"},
{"ch":6,"q":"ทำไม callback ใน onMounted(async () => { ... }) จึงต้องมีคำว่า async","c":["เพราะข้างในใช้ await รอผลจาก axios.get","เพื่อให้ทำงานก่อนแสดงผล","เพราะ onMounted ใช้ได้กับฟังก์ชัน async เท่านั้นเสมอ","เพื่อให้ Express อ่าน req.body ได้"],"a":0,"ex":"await ใช้ได้ในฟังก์ชัน async เท่านั้น callback นี้ใช้ await axios.get(...) จึงต้องติด async"},
{"ch":6,"q":"ใน const res = await axios.get('http://localhost:3000/api/courses'); ค่า res.data คืออะไร","c":["รหัสพอร์ตของเซิร์ฟเวอร์","ค่าใน req.params","ข้อมูลที่ Back-end ส่งกลับมา (เช่น รายการรายวิชา)","ตัวแปร ref ของ Vue"],"a":2,"ex":"axios ส่ง Request ไป Express แล้วได้ Response กลับ ข้อมูลที่ส่งกลับอยู่ใน res.data จึงนำไปใส่ courses.value"},
{"ch":6,"q":"Component แม่ “ฟัง” เหตุการณ์ enroll ที่ลูกส่งขึ้นมาด้วยวิธีใด","c":["<CourseCard :enroll=\"onEnroll\" />","<CourseCard v-for=\"enroll\" />","<CourseCard v-model=\"enroll\" />","<CourseCard @enroll=\"onEnroll\" />"],"a":3,"ex":"ลูกเรียก emit('enroll', ...) ขึ้นมา แม่ฟังด้วย @enroll=\"onEnroll\" (@ = ดักเหตุการณ์)"},
{"ch":6,"q":"ในลูก CourseCard.vue ปุ่มเขียนว่า @click=\"emit('enroll', title)\" เมื่อกดปุ่มจะเกิดอะไรขึ้น","c":["ส่ง POST ไปที่ Express ทันที","ส่ง Props ลงไปหา Component ลูกอีกตัว","แก้ค่า props title ในลูกโดยตรง","ส่งเหตุการณ์ enroll พร้อมค่า title ขึ้นไปบอก Component แม่"],"a":3,"ex":"Emit คือช่องทางที่ลูกแจ้งเหตุการณ์ขึ้นไปหาแม่ (Props ลง Emit ขึ้น) ในที่นี้ส่ง enroll พร้อม title"},
{"ch":6,"q":"เหตุใด Component ลูกจึงไม่ควรแก้ค่า props ตรง ๆ","c":["เพราะ props จะถูกลบเมื่อ onMounted ทำงาน","เพราะ props เป็นตัวเลขเท่านั้น","เพราะ props แก้ได้เฉพาะใน Express","เพราะ props เป็นของแม่ ถ้าอยากให้เปลี่ยนต้อง emit บอกให้แม่เป็นคนแก้"],"a":3,"ex":"Props ลง Emit ขึ้น: props เป็นของแม่ ลูกไม่ควรแก้ตรง ๆ ต้อง emit บอกให้แม่แก้เอง"},
{"ch":7,"q":"ในลำดับการทำงานเมื่อกด “บันทึก” ขั้นใดเกิดที่ฝั่ง Back-end","c":["v-model อัปเดต name ทันทีที่ผู้ใช้พิมพ์","axios.post ส่ง Request พร้อม JSON","<p v-if=\"msg\"> ปรากฏบนจอ","express.json() แปลง Body ให้อ่านได้ที่ req.body"],"a":3,"ex":"ขั้น 4–5 เป็น Back-end: express.json() แปลง Body แล้ว Route ตรวจข้อมูลและตอบ 400/201 ขั้นอื่นในตัวเลือกเป็น Front-end"},
{"ch":7,"q":"ในฟอร์ม AddCourse.vue ขณะผู้ใช้กำลังพิมพ์ชื่อวิชา (ยังไม่กดปุ่ม) เกิดอะไรขึ้น","c":["msg แสดง “บันทึกไม่สำเร็จ”","v-model อัปเดตตัวแปร name ทันที","Express บันทึกข้อมูลทันที","axios ส่ง POST ทุกตัวอักษร"],"a":1,"ex":"ขั้นที่ 1: ผู้ใช้พิมพ์ชื่อวิชา v-model อัปเดต name ทันที Request จะถูกส่งเมื่อกดปุ่ม @click=\"save\" เท่านั้น"},
{"ch":7,"q":"ใน save() คำสั่ง axios.post('http://localhost:3000/api/courses', { name: name.value }) ทำอะไร","c":["เปิดเซิร์ฟเวอร์ที่พอร์ต 3000","ดึงรายวิชาทั้งหมดด้วย GET","ส่ง Request แบบ POST พร้อม JSON ที่มีชื่อวิชาไปยัง Express","ลบรายวิชาออกจากฐานข้อมูล"],"a":2,"ex":"ขั้นที่ 3: axios.post ส่ง POST พร้อม JSON { name: ... } และ await รอผล ฝั่ง Express รับด้วย app.post('/api/courses', ...)"},
{"ch":7,"q":"ผู้ใช้ไม่พิมพ์อะไรแล้วกด “บันทึก” ข้อความ msg บนหน้าจอจะเป็นอะไร","code":"// server.js\nif (!name) {\n  return res.status(400).json({ message: 'กรุณาระบุชื่อวิชา' });\n}\n\n// AddCourse.vue\ntry {\n  const res = await axios.post(url, { name: name.value });\n  msg.value = res.data.message;\n} catch (err) {\n  msg.value = 'บันทึกไม่สำเร็จ';\n}","c":["ไม่แสดงอะไรเลย","กรุณาระบุชื่อวิชา","บันทึกไม่สำเร็จ","เพิ่ม สำเร็จ"],"a":2,"ex":"เซิร์ฟเวอร์ตอบ 400 ซึ่งเป็นกลุ่มไม่สำเร็จ โค้ดฝั่ง Vue จึงไปเข้า catch และตั้ง msg.value = 'บันทึกไม่สำเร็จ' (ตามคอมเมนต์ในบทเรียน: catch รับกรณี 400/500)"},
{"ch":7,"q":"ผู้ใช้พิมพ์ “Vue” แล้วกด “บันทึก” เซิร์ฟเวอร์จะตอบรหัสใดและ message ว่าอะไร","code":"app.post('/api/courses', (req, res) => {\n  const { name } = req.body;\n  if (!name) {\n    return res.status(400).json({ message: 'กรุณาระบุชื่อวิชา' });\n  }\n  courses.push({ name });\n  res.status(201).json({ message: 'เพิ่ม ' + name + ' สำเร็จ' });\n});","c":["200 · เพิ่ม Vue สำเร็จ","201 · เพิ่ม name สำเร็จ","201 · เพิ่ม Vue สำเร็จ","400 · กรุณาระบุชื่อวิชา"],"a":2,"ex":"มีชื่อวิชาจึงผ่านการตรวจ บันทึกลง courses แล้วตอบ 201 Created พร้อม message 'เพิ่ม ' + 'Vue' + ' สำเร็จ'"},
{"ch":7,"q":"เหตุใด Back-end ต้องตรวจข้อมูลซ้ำ ทั้งที่ Front-end ตรวจไว้แล้ว","c":["โค้ด Front-end อยู่ในเครื่องผู้ใช้ แก้ได้ หรือยิง Request ตรงเข้า API ได้ Back-end จึงเป็นด่านสุดท้าย","เพราะ Vue ส่งข้อมูลผิดเสมอ","เพราะ Front-end ตรวจข้อมูลไม่ได้เลย","เพื่อให้ Response ช้าลง"],"a":0,"ex":"Front-end อยู่ในเครื่องผู้ใช้ เปิดดูและแก้ได้ หรือยิง Request ตรงเข้า API โดยไม่ผ่านหน้าเว็บก็ได้ Back-end จึงเป็นด่านสุดท้ายที่เชื่อถือได้"},
{"ch":7,"q":"<p v-if=\"msg\">{{ msg }}</p> จะปรากฏบนหน้าจอเมื่อใด","c":["เมื่อ msg มีข้อความ (หลังได้ Response แล้วใส่ลง msg.value)","ไม่ปรากฏเลยเพราะ msg เป็น ref","เฉพาะเมื่อเซิร์ฟเวอร์ตอบ 400","ตั้งแต่เปิดหน้าเว็บเสมอ"],"a":0,"ex":"ขั้นที่ 6–7: ได้ Response แล้วใส่ข้อความลง msg.value Reactivity ทำให้ <p v-if=\"msg\"> ถูกสร้างขึ้นบนจอเอง (ข้อความว่างถือเป็นเท็จ)"},
{"ch":7,"q":"ถ้า Vue รันที่พอร์ต 5173 แล้วเรียก Express ที่พอร์ต 3000 จริง บทเรียนระบุว่าต้องเปิดอะไรเพิ่ม","c":["CORS","v-show","computed","express.static"],"a":0,"ex":"การเรียกข้าม origin จริง (Vue พอร์ต 5173 ไป Express พอร์ต 3000) ต้องเปิด CORS เพิ่ม ในบทเรียนตัดออกเพื่อให้อ่านง่าย"},
{"ch":7,"q":"server.js ใช้ const courses = []; แทนฐานข้อมูล ถ้ามี POST ที่สำเร็จ 2 ครั้ง และไม่สำเร็จ (ไม่มีชื่อ) 1 ครั้ง courses.length จะเป็นเท่าใด","c":["3","2","1","0"],"a":1,"ex":"courses.push({ name }) ทำงานเฉพาะเมื่อผ่านการตรวจ ครั้งที่ไม่มีชื่อถูก return res.status(400) ออกไปก่อน จึงเพิ่มเพียง 2 รายการ"},
{"ch":"traps","q":"โค้ดใน Component Vue นี้ผิดหลักข้อใด","code":"<script setup>\nimport { ref } from 'vue';\nconst list = ref([]);\nfunction load() {\n  res.status(200).json(list.value);\n}\n</script>","c":["เอา res ซึ่งเป็นของ Express มาเขียนใน Vue (ปนไวยากรณ์สองฝั่ง)","import ref ผิดที่","ใช้ .value ใน script","ลืมใส่ :key"],"a":0,"ex":"จุดหลอกข้อ 10: ห้ามเอา req/res ไปเขียนใน Vue หรือเอา ref/v- ไปเขียนใน Express ฝั่ง Vue ต้องใช้ axios ส่ง Request แทน"},
{"ch":"traps","q":"โค้ด Express นี้ผิดหลักข้อใด","code":"const express = require('express');\nconst app = express();\nconst count = ref(0);\n\napp.get('/api/count', (req, res) => {\n  res.json({ count: count.value });\n});","c":["ลืมใส่ app.listen ก่อน require","เอา ref ซึ่งเป็นของ Vue มาเขียนในเซิร์ฟเวอร์ Express","ต้องตอบ 201 เสมอ","ใช้ GET แทน DELETE"],"a":1,"ex":"ref เป็นของ Vue (Front-end) ไม่ควรอยู่ใน Express ตามเคล็ดจำ “อย่าเขียนไวยากรณ์ Backend กับ Frontend ปนกัน” ฝั่ง Express ใช้ตัวแปรธรรมดาก็พอ"}];

(function(){
  var list=document.getElementById('q100-list'); if(!list||typeof Q100==='undefined') return;
  var KEY='webdev-quiz100', KEYS=['ก','ข','ค','ง'], S=null;
  try{ S=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ S=null; }
  if(!S||typeof S!=='object') S={};
  S.p=S.p||{}; delete S.sub;
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  function $(id){ return document.getElementById(id); }
  var CH={0:'บทที่ 0 · เว็บทำงานอย่างไร',1:'บทที่ 1 · JavaScript ES6+',2:'บทที่ 2 · Node.js และ Express',3:'บทที่ 3 · Routing และ Status Code',4:'บทที่ 4 · Vue: Reactivity และ ref',5:'บทที่ 5 · Vue Directives',6:'บทที่ 6 · computed, onMounted, Props/Emit',7:'บทที่ 7 · ต่อ Vue เข้ากับ Express',traps:'เช็กลิสต์จุดหลอก'};
  var TIP={0:'เคล็ดจำ: “Vue อยู่หน้า Express อยู่หลัง JSON คือภาษากลาง” เจอ ref, v-, <template> = Vue (หน้า) · เจอ express(), req, res, app.get = Express (หลัง) และอย่าแยกฝั่งจาก “มองเห็นหรือไม่” ให้ดูว่าโค้ดทำงานที่ไหน',
    1:'เคล็ดจำ: “async ติดหน้าฟังก์ชัน await ติดหน้างานที่ต้องรอ” · “= กับ Object คือชี้ร่วม ส่วน ... คือกระจายของออกมาใส่กล่องใหม่” · const ห้ามเขียน ตัวแปร = ของใหม่ แต่แก้ property ข้างในได้',
    2:'เคล็ดจำ 4 บรรทัดเปิดร้าน: “require → express() → use(json) → listen” หยิบเครื่องมือ สร้างร้าน ตั้งด่านแกะพัสดุ เปิดประตูที่พอร์ต · ลืม app.use(express.json()) หรือวางไว้หลัง route แล้ว req.body จะเป็น undefined',
    3:'เคล็ดจำ: “2 ได้ 4 เธอ 5 ฉัน” 2xx สำเร็จ · 4xx Client ส่งมาผิด · 5xx Server พังเอง และ 201 คู่กับ POST · GET ดึง POST สร้าง PUT แก้ DELETE ลบ · ชื่อหลัง : ต้องตรงกับ req.params.ชื่อ และค่าเป็น String เสมอ',
    4:'เคล็ดจำ: “สคริปต์ต้องแกะ เทมเพลตแกะให้” ใน <script> ใส่ .value เสมอ · ใน <template> {{ ตัวแปร }} ไม่ต้องใส่ .value · ref() คือกล่องกันขโมย ค่าเปลี่ยนเมื่อไร Vue วาดจอใหม่เอง',
    5:'เคล็ดจำ: “v-if รื้อบ้าน v-show ปิดม่าน” · “@ ฟัง : ผูก v-model สองทาง v-for ต้องมี key” · v-if เหมาะกับเงื่อนไขที่เปลี่ยนนาน ๆ ครั้ง v-show เหมาะกับการสลับบ่อย · :key ต้องมีโคลอนและไม่ซ้ำ',
    6:'เคล็ดจำ: “computed จำ ฟังก์ชันลืม” · “Mounted แล้วค่อยโหลด” · “Props ลง Emit ขึ้น” ลูกไม่แก้ props เอง ต้อง emit บอกแม่ · ลำดับ setup → render → onMounted → อัปเดต',
    7:'ลำดับ 7 ขั้นเมื่อกดบันทึก: พิมพ์ (v-model) → กด (@click) → axios.post + await → express.json() แปลง Body → Route ตรวจ ตอบ 400 หรือ 201 → ใส่ผลลง msg.value → Reactivity ทำให้ v-if แสดงข้อความ · Back-end ต้องตรวจซ้ำเสมอ',
    traps:'จุดหลอกข้อ 10: อย่าเขียนไวยากรณ์ Backend กับ Frontend ปนกัน req/res/app อยู่ใน Express เท่านั้น ส่วน ref/v-/{{ }} อยู่ใน Vue เท่านั้น ฝั่ง Vue คุยกับ Express ผ่าน axios'};
  function chHref(c){ return c==='traps'?'#traps':'#ch'+c; }
  var filt='all', onlyWrong=false;

  /* ---- render ---- */
  var last=null;
  Q100.forEach(function(q,i){
    if(q.ch!==last){ last=q.ch; var g=document.createElement('div'); g.className='q100-grp'; g.dataset.ch=String(q.ch);
      g.innerHTML='<span>'+esc(CH[q.ch])+'</span><a href="'+chHref(q.ch)+'">ทบทวนบทนี้</a>'; list.appendChild(g); }
    var el=document.createElement('article'); el.className='exq'; el.id='q100-'+(i+1); el.dataset.ch=String(q.ch);
    var h='<div class="hd"><span class="no">ข้อ '+(i+1)+'</span><span class="tags"><span class="tag">'+esc(CH[q.ch].split(' · ')[0])+'</span></span><span class="pts">1 คะแนน</span></div>'+
      '<div class="qt" id="q100-q'+i+'">'+esc(q.q)+'</div>'+(q.code?codeBlock(q.code,'โค้ดประกอบคำถาม',langOf(q.code)):'')+
      '<fieldset class="qz-opts" aria-labelledby="q100-q'+i+'">';
    q.c.forEach(function(c,j){ h+='<label class="qz-opt" data-i="'+j+'"><input type="radio" name="q100-'+i+'" value="'+j+'"><span class="k">'+KEYS[j]+'</span><span>'+esc(c)+'</span><span class="mk"></span></label>'; });
    h+='</fieldset><div data-fb></div>';
    el.innerHTML=h; list.appendChild(el);
    el.querySelectorAll('input').forEach(function(r){ r.addEventListener('change',function(){ if(S.p[i]!==undefined) return; S.p[i]=+r.value; save(); paintQ(i); paintRes(); applyFilter(); paintBar(); }); });
  });
  hlAll(list);

  /* ---- chips ---- */
  var chips=$('q100-chips'), chs=[];
  Q100.forEach(function(q){ if(chs.indexOf(q.ch)<0) chs.push(q.ch); });
  function cnt(c){ return Q100.filter(function(q){ return c==='all'||q.ch===c; }).length; }
  var ch_html='<button class="chip" type="button" data-f="all" aria-pressed="true">ทั้งหมด <span>'+Q100.length+'</span></button>';
  chs.forEach(function(c){ ch_html+='<button class="chip" type="button" data-f="'+c+'" aria-pressed="false">'+(c==='traps'?'จุดหลอก':'บท '+c)+' <span>'+cnt(c)+'</span></button>'; });
  chips.innerHTML=ch_html;
  chips.querySelectorAll('.chip').forEach(function(b){ b.addEventListener('click',function(){
    var f=b.dataset.f; filt=(f==='all'||f==='traps')?f:+f;
    chips.querySelectorAll('.chip').forEach(function(x){ x.setAttribute('aria-pressed',String(x===b)); });
    applyFilter(); }); });
  var ow=$('q100-wrong');
  ow.addEventListener('click',function(){ onlyWrong=!onlyWrong; ow.setAttribute('aria-pressed',String(onlyWrong)); applyFilter(); });

  function isWrong(i){ return S.p[i]!==undefined&&S.p[i]!==Q100[i].a; }
  function anyAns(){ return answered()>0; }
  function applyFilter(){
    var shownCh={};
    Q100.forEach(function(q,i){
      var show=(filt==='all'||q.ch===filt)&&(!onlyWrong||isWrong(i));
      $('q100-'+(i+1)).hidden=!show; if(show) shownCh[q.ch]=1;
    });
    list.querySelectorAll('.q100-grp').forEach(function(g){ var c=g.dataset.ch; c=(c==='traps')?c:+c; g.hidden=!shownCh[c]; });
    $('q100-empty').hidden=Object.keys(shownCh).length>0;
  }

  /* ---- paint ---- */
  function answered(){ return Q100.filter(function(q,i){ return S.p[i]!==undefined; }).length; }
  function score(){ var r=0; Q100.forEach(function(q,i){ if(S.p[i]===q.a) r++; }); return r; }
  var sub=$('q100-submit'), armed=false, armT=null;
  function paintBar(){
    var n=answered(), r=score();
    $('q100-ans').textContent=n;
    $('q100-bar').style.width=(n/Q100.length*100)+'%';
    $('q100-sc').textContent=r; $('q100-scwrap').hidden=(n===0);
    if(!armed){ sub.textContent='ทำใหม่ทั้งหมด'; }
    sub.disabled=(n===0);
    $('q100-next').hidden=(n===Q100.length);
    ow.hidden=(n===0);
  }
  function paintQ(i){
    var q=Q100[i], el=$('q100-'+(i+1)), fb=el.querySelector('[data-fb]'), pick=S.p[i], dn=(pick!==undefined);
    el.querySelectorAll('input').forEach(function(r){ r.disabled=dn; r.checked=(pick===+r.value); });
    el.querySelector('.qz-opts').classList.toggle('locked',dn);
    el.querySelectorAll('.qz-opt').forEach(function(l){ l.classList.remove('right','wrong'); l.querySelector('.mk').textContent=''; });
    el.classList.toggle('scored',dn);
    if(!dn){ fb.innerHTML=''; return; }
    var ok=pick===q.a;
    el.querySelectorAll('.qz-opt').forEach(function(l){ var j=+l.dataset.i;
      if(j===q.a){ l.classList.add('right'); l.querySelector('.mk').textContent='✓ คำตอบที่ถูก'; }
      else if(j===pick){ l.classList.add('wrong'); l.querySelector('.mk').textContent='✗ ที่คุณเลือก'; } });
    fb.innerHTML='<div class="qz-fb'+(ok?'':' no')+'"><div class="h">'+(ok?'✓ ถูกต้อง +1 คะแนน':'✗ ยังไม่ถูก · คำตอบที่ถูกคือ '+KEYS[q.a]+'. '+esc(q.c[q.a]))+'</div>'+
      (ok?'':'<div>คุณเลือก '+KEYS[pick]+'. '+esc(q.c[pick])+'</div>')+
      '<div><b>คำอธิบาย:</b> '+esc(q.ex)+'</div>'+
      '<div class="nt"><b>อธิบายเพิ่มเติม · '+esc(CH[q.ch].split(' · ')[0])+'</b> '+esc(TIP[q.ch])+'</div>'+
      '<div class="meta">ทบทวนเนื้อหา: <a href="'+chHref(q.ch)+'">'+esc(CH[q.ch])+'</a></div></div>';
  }
  function paintRes(){
    var res=$('q100-res'), n=answered();
    if(n!==Q100.length){ res.hidden=true; res.innerHTML=''; return; }
    var r=score(), by={};
    Q100.forEach(function(q,i){ var k=q.ch; by[k]=by[k]||{r:0,t:0}; by[k].t++; if(S.p[i]===q.a) by[k].r++; });
    var pct=Math.round(r/Q100.length*100);
    var msg=pct>=80?'ดีมาก พร้อมสอบแล้ว ทบทวนเฉพาะข้อที่ผิดอีกรอบก็พอ':pct>=60?'ผ่านเกณฑ์ กด “เฉพาะข้อที่ผิด” แล้วกลับไปอ่านบทที่คะแนนต่ำ':'ยังต้องทบทวนเพิ่ม เริ่มจากบทที่ได้คะแนนน้อยที่สุดในตารางด้านล่าง';
    var h='<div class="lbl" style="color:var(--muted)">ทำครบ 100 ข้อแล้ว · สรุปผล</div><div class="qz-score"><span class="big">'+r+' / '+Q100.length+'</span><span class="pct">'+pct+'%</span></div><p style="margin:8px 0 0">'+msg+'</p><div class="tbl qz-break"><table><thead><tr><th>หมวด</th><th class="num">คะแนน</th></tr></thead><tbody>';
    chs.forEach(function(k){ var b=by[k]; h+='<tr><td><a href="'+chHref(k)+'">'+esc(CH[k])+'</a></td><td class="num">'+b.r+' / '+b.t+'<span class="qz-mini"><i style="width:'+(b.r/b.t*100)+'%"></i></span></td></tr>'; });
    res.innerHTML=h+'</tbody></table></div>'; res.hidden=false;
  }
  function paintAll(){ Q100.forEach(function(q,i){ paintQ(i); }); paintRes(); applyFilter(); paintBar(); }

  function disarm(){ armed=false; clearTimeout(armT); paintBar(); }
  sub.addEventListener('click',function(){
    if(!armed){ armed=true; sub.textContent='กดอีกครั้งเพื่อล้างคำตอบและทำใหม่'; armT=setTimeout(disarm,4000); return; }
    armed=false; clearTimeout(armT); S={p:{}}; onlyWrong=false; ow.setAttribute('aria-pressed','false'); save(); paintAll(); $('quiz100').scrollIntoView({block:'start'});
  });
  $('q100-next').addEventListener('click',function(){
    for(var i=0;i<Q100.length;i++){ if(S.p[i]===undefined){ var el=$('q100-'+(i+1));
      if(el.hidden){ filt='all'; chips.querySelectorAll('.chip').forEach(function(x){ x.setAttribute('aria-pressed',String(x.dataset.f==='all')); }); applyFilter(); }
      el.scrollIntoView({block:'center',behavior:'smooth'}); var r=el.querySelector('input'); if(r) r.focus({preventScroll:true}); return; } }
  });

  paintAll();
  if('IntersectionObserver' in window){ new IntersectionObserver(function(en){ document.body.classList.toggle('in-q100', en[0].isIntersecting); },{rootMargin:'0px 0px -20% 0px'}).observe($('quiz100')); }
})();
