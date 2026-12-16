const canvas = document.querySelector("#designCanvas");
const emptyState = document.querySelector("#emptyState");
const inspector = document.querySelector("#inspectorContent");
const countLabel = document.querySelector("#elementCount");
const toast = document.querySelector("#toast");
let elements = [];
let selectedId = null;
let activeTool = "select";
let zoom = 100;
let nextId = 1;

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function updateCanvas() {
  emptyState.style.display = elements.length ? "none" : "block";
  canvas.style.display = elements.length ? "block" : "none";
  countLabel.textContent = elements.length + (elements.length === 1 ? " element" : " elements");
  canvas.innerHTML = "";
  elements.forEach(item => {
    const node = document.createElement(item.type === "button" ? "button" : "div");
    node.className = "canvas-element " + (item.type === "text" ? "text-element" : item.type === "button" ? "button-element" : "frame-element") + (item.id === selectedId ? " selected" : "");
    node.textContent = item.label;
    node.style.left = item.x + "px";
    node.style.top = item.y + "px";
    node.addEventListener("click", event => { event.stopPropagation(); selectedId = item.id; updateCanvas(); renderInspector(); });
    canvas.appendChild(node);
  });
  renderInspector();
}
function addElement(type) {
  const labels = {text:"Your headline",button:"Button",frame:"Frame"};
  const item = {id:nextId++,type,label:labels[type],x:55 + (elements.length%4)*35,y:55 + (elements.length%4)*35};
  elements.push(item);
  selectedId = item.id;
  updateCanvas();
  notify(type[0].toUpperCase()+type.slice(1)+" added to canvas");
}
function renderInspector() {
  const item = elements.find(el => el.id === selectedId);
  if (!item) {
    inspector.innerHTML = '<div class="inspector-empty"><div>◈</div><strong>Nothing selected</strong><p>Select an element on the canvas to inspect its properties.</p></div>';
    return;
  }
  inspector.innerHTML = '<strong style="font-size:12px">Element properties</strong><label class="property-label">NAME / CONTENT</label><input class="property-input" id="elementName" value=""><label class="property-label">POSITION X</label><input class="property-input" id="elementX" type="number" value="'+item.x+'"><label class="property-label">POSITION Y</label><input class="property-input" id="elementY" type="number" value="'+item.y+'"><button class="ghost-btn" id="deleteElement" style="margin-top:22px;width:100%;color:#ff929b">Delete element</button>';
  document.querySelector("#elementName").value = item.label;
  document.querySelector("#elementName").addEventListener("input", e => {item.label=e.target.value;updateCanvas();});
  ["elementX","elementY"].forEach((id,index) => document.querySelector("#"+id).addEventListener("change",e=>{item[index?"y":"x"]=Number(e.target.value)||0;updateCanvas();}));
  document.querySelector("#deleteElement").addEventListener("click",()=>{elements=elements.filter(el=>el.id!==selectedId);selectedId=null;updateCanvas();notify("Element deleted");});
}
document.querySelectorAll("[data-tool]").forEach(button=>button.addEventListener("click",()=>{
  activeTool=button.dataset.tool;
  document.querySelectorAll("[data-tool]").forEach(b=>b.classList.toggle("active",b===button));
  if(activeTool!=="select") addElement(activeTool);
}));
document.querySelector("#firstElement").addEventListener("click",()=>addElement("text"));
document.querySelector("#zoomIn").addEventListener("click",()=>{zoom=Math.min(150,zoom+10);canvas.style.transform="scale("+zoom/100+")";document.querySelector("#zoomLabel").textContent=zoom+"%";});
document.querySelector("#zoomOut").addEventListener("click",()=>{zoom=Math.max(50,zoom-10);canvas.style.transform="scale("+zoom/100+")";document.querySelector("#zoomLabel").textContent=zoom+"%";});
document.querySelector("#previewBtn").addEventListener("click",()=>notify("Preview mode is coming soon."));
document.querySelector("#exportBtn").addEventListener("click",()=>{
  const data={name:"NEXUS project",version:1,elements};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download="nexus-project.json";link.click();URL.revokeObjectURL(link.href);
  notify("Project exported as JSON");
});
canvas.addEventListener("click",()=>{selectedId=null;updateCanvas();});
document.querySelectorAll(".nav-item").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".nav-item").forEach(b=>b.classList.remove("active"));
  button.classList.add("active");
  if(button.textContent.includes("Components")) notify("Component library is on the roadmap.");
  else if(button.textContent.includes("Logic")) notify("Visual logic editor is on the roadmap.");
  else if(button.textContent.includes("settings")) notify("Project settings are coming soon.");
}));
updateCanvas();