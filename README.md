
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Cartoon Studio</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;padding:20px;
 background:#101827;color:white;
 font-family:Arial,sans-serif;
}
.container{max-width:850px;margin:auto}
h1{text-align:center;color:#55d6ff}
.subtitle{text-align:center;color:#bbb}
.panel{
 background:#1d293b;padding:20px;
 border-radius:15px;margin:18px 0;
}
label{display:block;margin:12px 0 7px}
select,textarea,button{
 width:100%;padding:13px;border-radius:9px;
 border:0;font-size:16px;
}
textarea{min-height:170px;resize:vertical}
button{
 background:#087cf0;color:white;
 font-weight:bold;margin-top:15px;
 cursor:pointer;
}
button:hover{background:#005dc0}
.scene{
 background:#26364c;padding:16px;
 border-radius:12px;margin:14px 0;
 border-left:4px solid #55d6ff;
}
.scene h3{color:#55d6ff}
.prompt{color:#b9d4ee;font-size:14px}
.small{color:#aaa;font-size:13px}
</style>
</head>
<body>
<div class="container">

<h1>🎬 AI CARTOON STUDIO</h1>
<p class="subtitle">Multfilm yaratish studiyamizga xush kelibsiz!</p>

<div class="panel">
<label>🌍 Tilni tanlang</label>
<select id="language">
<option value="Uzbek">O‘zbekcha</option>
<option value="English">English</option>
<option value="Russian">Русский</option>
<option value="Turkish">Türkçe</option>
<option value="Arabic">العربية</option>
<option value="Chinese">中文</option>
<option value="Spanish">Español</option>
<option value="French">Français</option>
</select>

<label>📖 Multfilm hikoyangizni yozing</label>
<textarea id="story" placeholder="Bu yerga multfilm hikoyangizni yozing..."></textarea>

<button onclick="createScenes()">🎞️ SAHNALARNI YARATISH</button>
</div>

<div class="panel">
<h2>🎬 Sizning multfilm sahnalaringiz</h2>
<div id="results">
<p class="small">Hikoyangizni yozing va tugmani bosing.</p>
</div>
<button onclick="downloadStory()">⬇️ Ssenariyni yuklab olish</button>
</div>

</div>

<script>
let scenes = [];

function createScenes(){
 const story=document.getElementById("story").value.trim();
 const language=document.getElementById("language").value;
 const results=document.getElementById("results");

 if(!story){
  results.innerHTML="<p>Avval hikoya yozing!</p>";
  return;
 }

 scenes=story
 .split(/(?<=[.!?])\s+|\n+/)
 .map(s=>s.trim())
 .filter(s=>s.length>0);

 if(scenes.length===0){
  results.innerHTML="<p>Hikoya topilmadi.</p>";
  return;
 }

 results.innerHTML="";

 scenes.forEach((scene,index)=>{
  const card=document.createElement("div");
  card.className="scene";

  const heading=document.createElement("h3");
  heading.textContent="🎬 "+(index+1)+"-SAHNA";

  const text=document.createElement("p");
  text.textContent=scene;

  const prompt=document.createElement("p");
  prompt.className="prompt";
  prompt.textContent="🖼️ Rasm uchun tavsif: "+scene+
  ". 3D cartoon animation, colorful cinematic scene, consistent characters.";

  card.append(heading,text,prompt);
  results.appendChild(card);
 });
}

function downloadStory(){
 if(scenes.length===0){
  alert("Avval sahnalarni yarating!");
  return;
 }

 const content=scenes.map((s,i)=>
  (i+1)+"-SAHNA\n"+s
 ).join("\n\n");

 const blob=new Blob([content],{type:"text/plain;charset=utf-8"});
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");
 a.href=url;
 a.download="multfilm-senariy.txt";
 a.click();
 URL.revokeObjectURL(url);
}
</script>
</body>
</html>

