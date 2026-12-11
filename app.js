const input = document.querySelector("#fileInput");
const fileList = document.querySelector("#fileList");
const inspectBtn = document.querySelector("#inspectBtn");
const clearBtn = document.querySelector("#clearBtn");
const statusBox = document.querySelector("#status");
const dropzone = document.querySelector("#dropzone");
let selectedFiles = [];

function setStatus(message, kind="") {
  statusBox.textContent = message;
  statusBox.className = `status ${kind}`;
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes/1024).toFixed(1)} KB`;
  return `${(bytes/1048576).toFixed(1)} MB`;
}
function renderFiles() {
  fileList.replaceChildren();
  if (!selectedFiles.length) {
    const p=document.createElement("p"); p.className="empty"; p.textContent="No files selected yet."; fileList.append(p);
  } else {
    selectedFiles.forEach(file=>{
      const row=document.createElement("div"); row.className="file";
      const name=document.createElement("span"); name.className="file-name"; name.textContent=file.name;
      const meta=document.createElement("span"); meta.className="file-meta"; meta.textContent=formatBytes(file.size);
      row.append(name,meta); fileList.append(row);
    });
  }
  inspectBtn.disabled = selectedFiles.length===0;
  clearBtn.disabled = selectedFiles.length===0;
}
function addFiles(files) {
  const incoming=[...files];
  const valid=incoming.filter(f=>/\.(mcworld|zip|mcstructure)$/i.test(f.name));
  const rejected=incoming.length-valid.length;
  selectedFiles=[...selectedFiles,...valid];
  renderFiles();
  if (rejected) setStatus(`${rejected} unsupported file(s) skipped. Choose .mcworld, .zip, or .mcstructure files.`, "error");
  else setStatus(`${valid.length} file(s) added. Select “Read selected files” to identify their types.`);
}
input.addEventListener("change",e=>addFiles(e.target.files));
clearBtn.addEventListener("click",()=>{selectedFiles=[];input.value="";renderFiles();setStatus("Selection cleared.");});
inspectBtn.addEventListener("click",async()=>{
  if(!selectedFiles.length)return;
  const structures=selectedFiles.filter(f=>f.name.toLowerCase().endsWith(".mcstructure"));
  const worlds=selectedFiles.filter(f=>/\.(mcworld|zip)$/i.test(f.name));
  const lines=[];
  if(structures.length) lines.push(`${structures.length} standalone .mcstructure file(s) selected.`);
  if(worlds.length) lines.push(`${worlds.length} world/ZIP archive(s) selected.`);
  setStatus(lines.join(" ")+" File recognition is ready, but actual archive parsing and Bedrock LevelDB structure extraction are not included in this starter build.", "good");
  // Do not claim extraction until a tested Bedrock LevelDB decoder is integrated.
});
dropzone.addEventListener("dragover",e=>{e.preventDefault();dropzone.classList.add("drag");});
dropzone.addEventListener("dragleave",()=>dropzone.classList.remove("drag"));
dropzone.addEventListener("drop",e=>{e.preventDefault();dropzone.classList.remove("drag");addFiles(e.dataTransfer.files);});

let deferredPrompt;
const installBtn=document.querySelector("#installBtn");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.classList.remove("hidden");});
installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.classList.add("hidden");});
if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
renderFiles();
