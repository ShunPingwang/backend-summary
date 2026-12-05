/* ---------- ข้อสอบเสมือนจริง ชุดที่ 3 (แนวเติมคำในช่องว่างตามคลิปอาจารย์) ---------- */
var E3M = [
{ch:1,s:"JavaScript",q:"เติมคำในช่องว่างเพื่อรวม Array ทั้งสองชุดเป็น Array ใหม่โดยไม่กระทบต้นฉบับ",code:"const frontendTech = ['HTML', 'CSS'];\nconst backendTech = ['Node.js', 'Express'];\nconst fullStack = [___frontendTech, ...backendTech];",
 c:["&","...","+","*"],a:1,
 ex:"Spread Operator เขียนด้วยจุดสามจุด (...) ใช้กระจายสมาชิกของ Array ออกมา จึงรวม Array หลายชุดเป็นชุดใหม่ได้โดยไม่กระทบต้นฉบับ"},
{ch:1,s:"JavaScript",q:"ข้อใดเป็นข้อมูลประเภท Primitive Type ทั้งหมด",
 c:["Object, Array, String","Number, Object, Boolean","Array, Object","Number, String, Boolean"],a:3,
 ex:"Study Guide แบ่งเป็น Primitive Types (Number, String, Boolean) ที่เก็บค่าโดยตรง และ Reference Types (Object, Array) ที่ตัวแปรเก็บเพียงตำแหน่งอ้างอิงในหน่วยความจำ"},
{ch:1,s:"JavaScript",q:"หลังเขียน const objB = objA; แล้วแก้ objB.price ทำไมค่า objA.price จึงเปลี่ยนตามด้วย",
 c:["เพราะตัวแปร Object เก็บเพียงตำแหน่งอ้างอิงในหน่วยความจำ ทั้งสองตัวแปรจึงชี้ข้อมูลก้อนเดียวกัน","เพราะ const ทำให้ค่าทุกตัวแปรเท่ากันเสมอ","เพราะ JavaScript คัดลอกข้อมูลใหม่ทุกครั้งที่ใช้ =","เพราะ price เป็น Primitive Type"],a:0,
 ex:"Object และ Array เป็น Reference Types การใช้ = กำหนดตัวแปรใหม่จากตัวแปรเดิม ทำให้ทั้งสองชี้ไปยังข้อมูลก้อนเดียวกัน แก้ Property ผ่านตัวแปรใดก็ตาม อีกตัวจะเปลี่ยนตามเสมอ"},

{ch:2,s:"Node.js / Express",q:"เติมคำในช่องว่างเพื่อสร้าง Instance ของแอป Express",code:"const express = require('express');\nconst app = ___();",
 c:["require","app","express","listen"],a:2,
 ex:"เริ่มต้นด้วยการเรียกใช้ express() เพื่อสร้าง Instance ของแอป แล้วเก็บไว้ในตัวแปร app ส่วน require('express') เป็นแค่การนำเข้า"},
{ch:2,s:"Node.js / Express",q:"เติมคำในช่องว่างเพื่อเปิดให้เซิร์ฟเวอร์อ่านข้อมูล Body แบบ JSON ได้",code:"// เปิดให้อ่าน Body แบบ JSON ได้\napp.use(express.___());",
 c:["json","body","parse","text"],a:0,
 ex:"Built-in Middleware ชื่อ express.json() ติดตั้งผ่าน app.use() แล้วจึงอ่านค่าจาก req.body ได้ (ตรงกับบรรทัดที่ 5 ในไฟล์ที่อาจารย์เปิดในคลิป)"},
{ch:2,s:"Node.js / Express",q:"เติมคำในช่องว่างเพื่อสร้างเส้นทางสำหรับดึงรายการผลไม้ทั้งหมด",code:"const fruits = ['Apple', 'Banana', 'Orange'];\n\n// เส้นทางสำหรับดึงรายการผลไม้ทั้งหมด\napp.___('/api/fruits', (req, res) => { res.json(fruits); });",
 c:["post","put","delete","get"],a:3,
 ex:"การดึงข้อมูลใช้ HTTP Method GET จึงเขียน app.get(...) ส่วน POST สร้างใหม่ · PUT แก้ไข · DELETE ลบ"},
{ch:2,s:"Node.js / Express",q:"เติมช่องว่างทั้งสองช่องเพื่อเริ่มรัน Server ที่ Port 3000",code:"// เริ่มรัน Server ที่ Port 3000\napp.___(___, () => { console.log('Server is running'); });",
 c:["start / 3000","listen / 'Port'","listen / 3000","open / 3000"],a:2,
 ex:"ใช้เมธอด .listen(port, callback) สั่งให้เซิร์ฟเวอร์เริ่มทำงานและรอรับการเชื่อมต่อตามหมายเลขพอร์ตที่กำหนด คือ app.listen(3000, ...)"},
{ch:3,s:"Node.js / Express",q:"ต้องการอ่านชื่อผลไม้จาก URL เช่น /api/fruits/Banana ด้วย req.params.fruitName ควรเติมช่องว่างอย่างไร",code:"app.get('/api/fruits/___', (req, res) => {\n  res.send('ผลไม้ที่ค้นหาคือ ' + req.params.fruitName);\n});",
 c:[":fruitName","fruitName","{fruitName}","?fruitName"],a:0,
 ex:"Route Parameter กำหนดด้วยเครื่องหมายโคลอน (:) ตามด้วยชื่อตัวแปร แล้วอ่านค่าผ่าน req.params ตามชื่อที่ตั้งไว้หลังโคลอน"},
{ch:3,s:"Node.js / Express",q:"เติมคำในช่องว่างเพื่อกำหนดรหัสสถานะ 201 ก่อนส่ง JSON กลับ",code:"res.___(201).json({ message: 'เพิ่มผลไม้สำเร็จ' });",
 c:["code","send","params","status"],a:3,
 ex:"กำหนดรหัสสถานะผ่าน .status() แล้วต่อด้วย .send() หรือ .json() เช่น res.status(201).json(...)"},
{ch:3,s:"Node.js / Express",q:"API สำหรับเพิ่มผลไม้ชนิดใหม่ ควรเติมช่องว่างทั้งสองอย่างไร",code:"app.___('/api/fruits', (req, res) => {\n  // บันทึกผลไม้ใหม่ลงฐานข้อมูล\n  res.status(___).json({ message: 'เพิ่มผลไม้สำเร็จ' });\n});",
 c:["get / 200","post / 201","put / 201","post / 500"],a:1,
 ex:"การสร้างข้อมูลใหม่ใช้ POST และเมื่อสร้างรายการใหม่ลงระบบสำเร็จตอบ 201 Created (นิยมใช้กับ POST)"},
{ch:3,s:"Node.js / Express",q:"ถ้า Client ไม่ส่งชื่อผลไม้มาใน Body ควรเติมรหัสสถานะใด",code:"if (!req.body.name) {\n  return res.status(___).send('กรุณาระบุชื่อผลไม้');\n}",
 c:["200","201","400","500"],a:2,
 ex:"400 Bad Request ใช้เมื่อ Client ส่งคำขอหรือข้อมูลมาไม่ถูกต้อง ไม่ครบถ้วน หรือผิดรูปแบบ"},
{ch:3,s:"Node.js / Express",q:"เติมคำในช่องว่างเพื่ออ่านค่า name ที่ Client ส่งมาเป็น JSON ใน Body",code:"app.use(express.json());\n\napp.post('/api/fruits', (req, res) => {\n  const name = req.___.name;\n});",
 c:["body","params","res","json"],a:0,
 ex:"ข้อมูล JSON ที่ส่งมาใน Body อ่านได้จาก req.body (หลังติดตั้ง express.json()) ส่วน req.params ใช้กับค่าที่ฝังใน URL"},

{ch:4,s:"Vue.js 3",q:"เติมคำในช่องว่าง (ทั้งสองช่องเป็นคำเดียวกัน) เพื่อสร้างตัวแปร Reactive ค่าเริ่มต้น 10",code:"import { ___ } from 'vue';\nconst counter = ___(10);",
 c:["reactive","ref","computed","value"],a:1,
 ex:"ใน Vue 3 แบบ <script setup> นิยมใช้ฟังก์ชัน ref() สร้างตัวแปร Reactive โดยต้อง import { ref } from 'vue' ก่อน"},
{ch:4,s:"Vue.js 3",q:"เติมคำในช่องว่างในส่วน <script> เพื่อเพิ่มค่า counter ทีละ 5",code:"function increase() {\n  counter.___ = counter.___ + 5;\n}",
 c:["value","val","data","ref"],a:0,
 ex:"ตัวแปรจาก ref() ถูกห่อเป็น Object ที่มี Property ชื่อ .value ในส่วน <script> จึงต้องอ่านและแก้ไขผ่าน .value เสมอ"},
{ch:5,s:"Vue.js 3",q:"เติม Directive ในช่องว่างเพื่อผูกตัวแปร keyword กับช่องกรอกแบบสองทาง",code:"<input type=\"text\" ___=\"keyword\" />",
 c:["v-on","v-for","v-model","v-show"],a:2,
 ex:"v-model คือ Two-way Data Binding พิมพ์แล้วตัวแปรเปลี่ยนตาม และถ้าตัวแปรเปลี่ยน ข้อความในช่องก็เปลี่ยนตาม"},
{ch:5,s:"Vue.js 3",q:"เติมช่องว่างด้วยรูปแบบย่อของ v-on:click",code:"<button ___=\"increase\">เพิ่มค่าทีละ 5</button>",
 c:[":click","v-click","#click","@click"],a:3,
 ex:"v-on ใช้ดักจับเหตุการณ์ เขียนได้ทั้ง v-on:click=\"ชื่อฟังก์ชัน\" หรือรูปแบบย่อ @click=\"ชื่อฟังก์ชัน\""},
{ch:5,s:"Vue.js 3",q:"เติมแอตทริบิวต์ในช่องว่างตามหลักการที่ดีของ Vue",code:"<li v-for=\"book in books\" ___=\"book.isbn\">\n  {{ book.name }}\n</li>",
 c:[":key","@key","v-key","key-for"],a:0,
 ex:"v-for ต้องระบุแอตทริบิวต์ :key ที่มีค่าไม่ซ้ำกันในแต่ละรอบเสมอ เพื่อให้ระบบจัดการ Virtual DOM ได้อย่างแม่นยำ"},
{ch:5,s:"Vue.js 3",q:"ต้องการให้แท็กอยู่ใน DOM ตลอดเวลา แต่สลับซ่อนด้วย CSS (display: none) ควรเติม Directive ใด",code:"<div ___=\"isOpen\">เมนู</div>",
 c:["v-if","v-show","v-for","v-model"],a:1,
 ex:"v-show คงแท็กไว้ใน DOM ตลอดเวลาแต่สลับการซ่อนด้วย display: none ส่วน v-if สร้างหรือลบแท็กออกจาก DOM จริง"},
{ch:6,s:"Vue.js 3",q:"เติมช่องว่างด้วยฟังก์ชันที่จดจำผลลัพธ์ไว้ (Caching) และคำนวณใหม่เฉพาะเมื่อ price หรือ qty เปลี่ยน",code:"const price = ref(350);\nconst qty = ref(2);\nconst total = ___(() => price.value * qty.value);",
 c:["ref","onMounted","computed","function"],a:2,
 ex:"computed ใช้สร้างข้อมูลที่คำนวณจากตัวแปร Reactive Vue จะจำผลไว้และคำนวณใหม่เฉพาะเมื่อตัวแปรต้นทางเปลี่ยน"},
{ch:6,s:"Vue.js 3",q:"เติมช่องว่างด้วย Lifecycle Hook ที่ทำงานทันทีหลัง Component แสดงผลบนหน้าเว็บแล้ว",code:"___(async () => {\n  const res = await axios.get('http://localhost:3000/api/fruits');\n  fruits.value = res.data;\n});",
 c:["computed","onMounted","ref","app.listen"],a:1,
 ex:"onMounted ทำงานอัตโนมัติหลัง Component ถูกสร้างและแสดงผลเรียบร้อยแล้ว นิยมใช้เป็นจุดเริ่มเรียก API (เช่น Axios) เพื่อดึงข้อมูลมาแสดงครั้งแรก"}
];

/* code blanks: ⟦n⟧ = ช่องว่างที่ n ; ans = คำตอบที่ยอมรับ ; why = คำอธิบาย */
var E3W = [
{t:"Vue · ref + .value + {{ }} + v-on + v-show",ch:4,
 q:"เติมคำในช่องว่างทั้ง 5 ช่อง ให้ Component ตัวนับทำงานถูกต้องตามกฎของ <code>ref()</code> และใช้ Directive ตามคอมเมนต์ที่กำหนด",
 code:"<script setup>\nimport { ref } from 'vue';\n\n// สร้างตัวแปร Reactive ค่าเริ่มต้น 10\nconst counter = ⟦0⟧(10);\n\nfunction increase() {\n  // ในส่วน <script> ต้องแก้ค่าผ่าน .value เสมอ\n  counter.⟦1⟧ = counter.value + 5;\n}\n<\/script>\n\n<template>\n  <!-- แสดงค่าตัวแปรด้วยปีกกาคู่ -->\n  <p>ค่าปัจจุบัน: ⟦2⟧ counter }}</p>\n  <!-- ดักการคลิกแบบรูปแบบเต็ม -->\n  <button ⟦3⟧:click=\"increase\">เพิ่มค่าทีละ 5</button>\n  <!-- แท็กอยู่ใน DOM ตลอด สลับซ่อนด้วย display: none -->\n  <p ⟦4⟧=\"counter > 20\">เกิน 20 แล้ว</p>\n</template>",
 b:[{ans:["ref"],why:"ใช้ฟังก์ชัน ref() สร้างตัวแปร Reactive"},
    {ans:["value"],why:"ในส่วน <script> อ่าน/แก้ค่า ref ผ่าน .value เสมอ"},
    {ans:["{{"],why:"แสดงผลใน <template> ด้วยปีกกาคู่ {{ }} โดยไม่ต้องใส่ .value"},
    {ans:["v-on"],why:"รูปแบบเต็มของการดักเหตุการณ์คือ v-on:click (ย่อเป็น @click)"},
    {ans:["v-show"],why:"v-show คงแท็กไว้ใน DOM แต่สลับซ่อนด้วย CSS display: none"}]},
{t:"Vue · v-model + v-for + :key",ch:5,
 q:"เติมคำในช่องว่างทั้ง 5 ช่อง ให้หน้าค้นหาหนังสือผูกคำค้นแบบสองทาง แสดงคำที่กำลังค้นหา และแสดงรายการหนังสือทุกเล่มด้วยลูปตามหลักการที่ดีของ Vue",
 code:"<script setup>\nimport { ref } from 'vue';\n\nconst keyword = ⟦0⟧('');\nconst books = ref([\n  { isbn: 'B01', name: 'พื้นฐาน JavaScript', price: 290 },\n  { isbn: 'B02', name: 'คู่มือ Vue.js 3', price: 350 }\n]);\n<\/script>\n\n<template>\n  <!-- Two-way Data Binding -->\n  <input type=\"text\" ⟦1⟧=\"keyword\" placeholder=\"พิมพ์คำค้นหา...\" />\n  <p>กำลังค้นหา: {{ ⟦2⟧ }}</p>\n\n  <ul>\n    <!-- วนลูปแสดงรายการพร้อมระบุค่าที่ไม่ซ้ำกัน -->\n    <li ⟦3⟧=\"book in books\" ⟦4⟧=\"book.isbn\">\n      {{ book.name }} - ราคา {{ book.price }} บาท\n    </li>\n  </ul>\n</template>",
 b:[{ans:["ref"],why:"ตัวแปรที่ต้องให้หน้าเว็บอัปเดตตามต้องสร้างด้วย ref()"},
    {ans:["v-model"],why:"v-model ผูกตัวแปรกับช่องรับข้อมูลแบบสองทาง"},
    {ans:["keyword"],why:"ใน {{ }} เรียกชื่อตัวแปรได้เลย ไม่ต้องใส่ .value"},
    {ans:["v-for"],why:"v-for ใช้วนลูปแสดงรายการจาก Array"},
    {ans:[":key","v-bind:key"],why:"ต้องระบุ :key ที่ไม่ซ้ำกันเพื่อให้จัดการ Virtual DOM ได้แม่นยำ"}]},
{t:"Vue · ref + Directives",ch:5,
 q:"เติมคำในช่องว่างทั้ง 5 ช่อง ให้ช่องค้นหาผูกกับ keyword แบบสองทาง ปุ่ม “ล้าง” ล้างคำค้น และแสดงรายการผลไม้ด้วยลูปตามหลักการที่ดีของ Vue",
 code:"<script setup>\nimport { ⟦0⟧ } from 'vue';\n\nconst keyword = ref('');\nconst fruits = ref(['Apple', 'Banana', 'Orange']);\n\nfunction clearKeyword() {\n  keyword.⟦1⟧ = '';\n}\n<\/script>\n\n<template>\n  <!-- ผูกข้อมูลสองทาง -->\n  <input type=\"text\" ⟦2⟧=\"keyword\" />\n  <!-- ดักการคลิก (รูปแบบย่อ) -->\n  <button ⟦3⟧=\"clearKeyword\">ล้าง</button>\n  <ul>\n    <li v-for=\"fruit in fruits\" ⟦4⟧=\"fruit\">{{ fruit }}</li>\n  </ul>\n</template>",
 b:[{ans:["ref"],why:"ต้อง import ฟังก์ชัน ref จาก 'vue' ก่อนใช้"},
    {ans:["value"],why:"ในส่วน <script> แก้ค่าตัวแปร ref ผ่าน .value เสมอ"},
    {ans:["v-model"],why:"v-model คือ Two-way Data Binding"},
    {ans:["@click","v-on:click"],why:"ดักการคลิกด้วย @click (ย่อจาก v-on:click)"},
    {ans:[":key","v-bind:key"],why:"v-for ต้องมี :key ที่ไม่ซ้ำกันเพื่อให้จัดการ Virtual DOM ได้แม่นยำ"}]},
{t:"Vue · computed + onMounted + async/await",ch:6,
 q:"เติมคำในช่องว่างทั้ง 5 ช่อง ให้ Component ดึงรายการผลไม้จาก API ของ Express ทันทีที่หน้าเว็บแสดงผล แสดงหัวข้อที่คำนวณจากตัวแปร shop และแสดงรายการเฉพาะเมื่อโหลดเสร็จ",
 code:"<script setup>\nimport { ref, computed, ⟦0⟧ } from 'vue';\nimport axios from 'axios';\n\nconst shop = ref('Fruit Shop');\nconst fruits = ref([]);\nconst loaded = ref(false);\n\n// ค่าที่คำนวณจากตัวแปร Reactive และจำผลไว้ (Caching)\nconst title = ⟦1⟧(() => 'รายการผลไม้ของ ' + shop.value);\n\nonMounted(⟦2⟧ () => {\n  // รอจนได้ข้อมูลจริงก่อน\n  const res = ⟦3⟧ axios.get('http://localhost:3000/api/fruits');\n  fruits.value = res.data;\n  loaded.value = true;\n});\n<\/script>\n\n<template>\n  <h2>{{ title }}</h2>\n  <!-- สร้าง/ลบแท็กออกจาก DOM จริงตามเงื่อนไข -->\n  <ul ⟦4⟧=\"loaded\">\n    <li v-for=\"fruit in fruits\" :key=\"fruit\">{{ fruit }}</li>\n  </ul>\n</template>",
 b:[{ans:["onMounted"],why:"ต้อง import onMounted จาก 'vue' เพราะใช้ด้านล่าง"},
    {ans:["computed"],why:"computed สร้างค่าที่คำนวณจากตัวแปร Reactive และจำผลไว้"},
    {ans:["async"],why:"ฟังก์ชันที่ใช้ await ข้างในต้องกำกับด้วย async"},
    {ans:["await"],why:"await รอให้ axios.get ทำงานเสร็จและได้ผลจริงก่อนไปบรรทัดถัดไป"},
    {ans:["v-if"],why:"v-if สร้างหรือลบแท็กออกจาก DOM จริงตามเงื่อนไข (v-show แค่ซ่อนด้วย CSS)"}]}
];

(function(){
  var mc=document.getElementById('e3-mc'), wr=document.getElementById('e3-wr'); if(!mc||!wr) return;
  var KEY='webdev-exam3', KEYS=['ก','ข','ค','ง'], S=null;
  try{ S=JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ S=null; }
  if(!S||typeof S!=='object') S={};
  S.mc=S.mc||{}; S.sub=!!S.sub; S.wr=S.wr||{};
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
  function $(id){ return document.getElementById(id); }
  var H=(typeof hl==='function')?hl:esc;
  var subBtn=$('e3-submit'), info=$('e3-mc-info'), res=$('e3-mc-res');

  /* ---- ตอนที่ 1 ---- */
  E3M.forEach(function(q,i){
    var el=document.createElement('article'); el.className='exq'; el.id='e3m'+(i+1);
    var h='<div class="hd"><span class="no">ข้อ '+(i+1)+'</span><span class="tags"><span class="tag">'+esc(q.s)+'</span></span><span class="pts">1 คะแนน</span></div>'+
      '<div class="qt" id="e3m-q'+i+'">'+esc(q.q)+'</div>'+(q.code?codeBlock(q.code,'โค้ดประกอบคำถาม · ___ คือช่องว่าง',langOf(q.code)):'')+
      '<fieldset class="qz-opts" aria-labelledby="e3m-q'+i+'">';
    q.c.forEach(function(c,j){ h+='<label class="qz-opt" data-i="'+j+'"><input type="radio" name="e3m'+i+'" value="'+j+'"><span class="k">'+KEYS[j]+'</span><span><code>'+esc(c)+'</code></span><span class="mk"></span></label>'; });
    h+='</fieldset><div data-fb></div>';
    el.innerHTML=h; mc.appendChild(el);
    el.querySelectorAll('input').forEach(function(r){ r.addEventListener('change',function(){ if(S.sub) return; S.mc[i]=+r.value; save(); count(); }); });
  });
  hlAll(mc);
  function answered(){ return E3M.filter(function(q,i){ return S.mc[i]!==undefined; }).length; }
  function mcScore(){ var r=0; E3M.forEach(function(q,i){ if(S.mc[i]===q.a) r++; }); return r; }
  function count(){ if(!S.sub) info.textContent='ตอบแล้ว '+answered()+' จาก '+E3M.length+' ข้อ'; }
  function paintMc(){
    E3M.forEach(function(q,i){
      var el=$('e3m'+(i+1)), fb=el.querySelector('[data-fb]'), pick=S.mc[i];
      el.querySelectorAll('input').forEach(function(r){ r.disabled=S.sub; r.checked=(pick===+r.value); });
      el.querySelector('.qz-opts').classList.toggle('locked',S.sub);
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
      E3M.forEach(function(q,i){ by[q.s]=by[q.s]||{r:0,t:0}; by[q.s].t++; if(S.mc[i]===q.a) by[q.s].r++; });
      info.textContent='ตอนที่ 1 ได้ '+r+' / '+E3M.length+' คะแนน';
      var h='<div class="qz-score"><span class="big">'+r+' / '+E3M.length+'</span><span class="pct">'+Math.round(r/E3M.length*100)+'%</span></div><div class="tbl qz-break"><table><thead><tr><th>หมวด</th><th class="num">คะแนน</th></tr></thead><tbody>';
      Object.keys(by).forEach(function(k){ var b=by[k]; h+='<tr><td>'+esc(k)+'</td><td class="num">'+b.r+' / '+b.t+'<span class="qz-mini"><i style="width:'+(b.r/b.t*100)+'%"></i></span></td></tr>'; });
      res.innerHTML=h+'</tbody></table></div><p class="cap">เลื่อนดูเฉลยและคำอธิบายใต้แต่ละข้อได้เลย</p>'; res.hidden=false;
    } else { res.hidden=true; res.innerHTML=''; count(); }
    tally();
  }
  var armedSub=false;
  subBtn.addEventListener('click',function(){
    if(S.sub){
      if(!armedSub){ armedSub=true; subBtn.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'; setTimeout(function(){ if(armedSub){ armedSub=false; paintMc(); } },4000); return; }
      armedSub=false; S.mc={}; S.sub=false; save(); paintMc(); mc.scrollIntoView({block:'start'}); return;
    }
    var left=E3M.length-answered();
    if(left>0 && !armedSub){ armedSub=true; subBtn.textContent='ยังไม่ได้ตอบ '+left+' ข้อ · กดอีกครั้งเพื่อส่ง'; setTimeout(function(){ if(armedSub){ armedSub=false; paintMc(); } },4000); return; }
    armedSub=false; S.sub=true; save(); paintMc(); res.scrollIntoView({block:'nearest'});
  });

  /* ---- ตอนที่ 2: เติมโค้ด ---- */
  function norm(s){ return String(s||'').replace(/\s+/g,'').replace(/^\.+/,'').replace(/\(\)$/,''); }
  function okBlank(b,v){ var n=norm(v); return b.ans.some(function(a){ return norm(a)===n; }); }
  E3W.forEach(function(e,i){
    var s=S.wr[i]||(S.wr[i]={v:[],shown:false});
    var el=document.createElement('article'); el.className='exq'; el.id='e3w'+(i+1);
    var parts=e.code.split(/⟦(\d+)⟧/), pre='';
    for(var k=0;k<parts.length;k++){
      if(k%2===0) pre+=H(parts[k]);
      else { var n=+parts[k], w=Math.max(6,Math.max.apply(null,e.b[n].ans.map(function(a){return a.length;}))+2);
        pre+='<span class="bl-wrap"><span class="bl-no">'+(n+1)+'</span><input class="bl" data-n="'+n+'" size="'+w+'" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="ช่องว่างที่ '+(n+1)+'"></span>'; }
    }
    var h='<div class="hd"><span class="no">ข้อ '+(i+1)+'</span><span class="tags"><span class="tag">'+esc(e.t)+'</span><a class="tag" href="#ch'+e.ch+'">ทบทวน บทที่ '+e.ch+'</a></span><span class="pts">5 คะแนน · ช่องละ 1</span></div>'+
      '<div class="qt">'+e.q+'</div>'+
      '<div class="code"><div class="fh"><span>เติมคำในช่องว่าง 1–5</span><span class="lang">'+esc(langOf(e.code))+'</span></div><pre><code data-hl="1">'+pre+'</code></pre></div>'+
      '<div class="row"><button class="btn" type="button" data-act="check">ตรวจคำตอบ</button><span class="cnt" data-cnt></span></div>'+
      '<div class="rub" hidden><h5>เฉลยทีละช่อง</h5><div data-key></div><div class="got">ได้ <span data-got>0</span> / 5 คะแนน</div></div>';
    el.innerHTML=h; wr.appendChild(el);
    var ins=el.querySelectorAll('input.bl');
    ins.forEach(function(inp){ var n=+inp.dataset.n; inp.value=s.v[n]||'';
      inp.addEventListener('input',function(){ s.v[n]=inp.value; save(); cnt(); }); });
    function cnt(){ var f=0; ins.forEach(function(x){ if(x.value.trim()) f++; }); el.querySelector('[data-cnt]').textContent=s.shown?'':'เติมแล้ว '+f+' จาก 5 ช่อง'; }
    el.querySelector('[data-act="check"]').addEventListener('click',function(){ s.shown=!s.shown; save(); paint(); });
    function paint(){
      var g=0, kh='';
      ins.forEach(function(inp){ var n=+inp.dataset.n, b=e.b[n], ok=okBlank(b,inp.value);
        inp.readOnly=s.shown; inp.classList.toggle('ok',s.shown&&ok); inp.classList.toggle('no',s.shown&&!ok);
        if(ok) g++;
        kh+='<div class="bl-key'+(ok?'':' no')+'"><b>'+(ok?'✓':'✗')+' ช่อง '+(n+1)+'</b> <code>'+esc(b.ans.join(' หรือ '))+'</code>'+(ok?'':' <span class="your">คุณตอบ: '+(inp.value.trim()?esc(inp.value.trim()):'(ว่าง)')+'</span>')+'<br><span>'+esc(b.why)+'</span></div>'; });
      el.querySelector('[data-key]').innerHTML=kh;
      el.querySelector('[data-got]').textContent=g; s.g=g;
      el.querySelector('.rub').hidden=!s.shown; el.classList.toggle('scored',s.shown);
      el.querySelector('[data-act="check"]').textContent=s.shown?'แก้คำตอบ':'ตรวจคำตอบ';
      cnt(); save(); tally();
    }
    el._paint=paint; paint();
  });

  function tally(){
    var p1=S.sub?mcScore():0, p2=0, done=0;
    E3W.forEach(function(e,i){ var s=S.wr[i]; if(s&&s.shown){ done++; p2+=(s.g||0); } });
    $('e3-p1').textContent=S.sub?p1:'–'; $('e3-p2').textContent=p2; $('e3-total').textContent=p1+p2;
    $('e3-done').textContent='ปรนัย '+(S.sub?'ส่งแล้ว':'ยังไม่ส่ง')+' · เติมโค้ดตรวจแล้ว '+done+' จาก '+E3W.length+' ข้อ';
  }
  paintMc();

  /* ตัวอย่างจากคลิป: ปุ่มเปิดเฉลย */
  var dm=$('e3-demo-btn'); if(dm) dm.addEventListener('click',function(){ var on=document.getElementById('e3-demo').classList.toggle('show'); dm.textContent=on?'ซ่อนเฉลย':'ดูเฉลยช่องว่าง'; });

  var rs=$('e3-reset'), armed=false;
  rs.addEventListener('click',function(){
    if(!armed){ armed=true; rs.textContent='กดอีกครั้งเพื่อยืนยันการล้าง'; setTimeout(function(){ armed=false; rs.textContent='ล้างคำตอบชุดที่ 3'; },4000); return; }
    armed=false; rs.textContent='ล้างคำตอบชุดที่ 3';
    S.mc={}; S.sub=false;
    E3W.forEach(function(e,i){ var w=S.wr[i]; w.v=[]; w.shown=false; w.g=0; var el=$('e3w'+(i+1)); el.querySelectorAll('input.bl').forEach(function(x){ x.value=''; }); el._paint(); });
    save(); paintMc();
  });
  if('IntersectionObserver' in window){ new IntersectionObserver(function(en){ document.body.classList.toggle('in-exam3', en[0].isIntersecting); },{rootMargin:'0px 0px -20% 0px'}).observe($('exam3')); }
})();
