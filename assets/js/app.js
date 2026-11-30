const sample=[
{id:1,title:"Revisar princípios fundamentais da Constituição",type:"Leitura",date:"",done:false},
{id:2,title:"Resolver questões de Direito Civil",type:"Trabalho",date:"",done:false},
{id:3,title:"Preparar resumo de Teoria do Crime",type:"Leitura",date:"",done:true}
];
let tasks=JSON.parse(localStorage.getItem("jurisstudy_tasks")||"null")||sample,filter="all";
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("jurisstudy_tasks",JSON.stringify(tasks));render();}
function render(){
 const done=tasks.filter(t=>t.done).length,total=tasks.length,pending=total-done,pct=total?Math.round(done/total*100):0;
 $("totalCount").textContent=total;$("doneCount").textContent=done;$("pendingCount").textContent=pending;$("progressCount").textContent=pct+"%";
 $("circleText").textContent=pct+"%";$("progressCircle").style.setProperty("--progress",pct+"%");
 $("progressTitle").textContent=pct===100&&total?"Excelente trabalho!":"Você está avançando";
 $("progressDesc").textContent=total?`${done} de ${total} atividades concluídas.`:"Cadastre sua primeira tarefa.";
 const list=$("taskList");list.innerHTML="";
 const visible=tasks.filter(t=>filter==="all"||(filter==="done"?t.done:!t.done));
 if(!visible.length){list.innerHTML='<div class="empty">Nenhuma tarefa nesta lista. Cadastre uma atividade! ✨</div>';return;}
 visible.forEach(t=>{
  const row=document.createElement("div");row.className="task"+(t.done?" done":"");
  const check=document.createElement("input");check.type="checkbox";check.checked=t.done;check.setAttribute("aria-label","Marcar como concluída");check.onchange=()=>{t.done=check.checked;save();};
  const info=document.createElement("div");info.className="task-info";
  const title=document.createElement("div");title.className="task-title";title.textContent=t.title;
  const meta=document.createElement("div");meta.className="task-meta";meta.textContent=t.date?"Prazo: "+new Date(t.date+"T12:00:00").toLocaleDateString("pt-BR"):"Sem prazo definido";
  info.append(title,meta);const tag=document.createElement("span");tag.className="tag "+t.type.toLowerCase();tag.textContent=t.type;
  const del=document.createElement("button");del.className="delete";del.textContent="×";del.title="Excluir tarefa";del.onclick=()=>{tasks=tasks.filter(x=>x.id!==t.id);save();};
  row.append(check,info,tag,del);list.append(row);
 });
}
$("taskForm").addEventListener("submit",e=>{e.preventDefault();const title=$("taskInput").value.trim();if(!title)return;tasks.unshift({id:Date.now(),title,type:$("taskType").value,date:$("taskDate").value,done:false});$("taskInput").value="";$("taskDate").value="";save();});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));render();}));
const now=new Date();$("todayText").textContent="📅 "+now.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"});
const week=$("weekDays"),names=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"],start=new Date(now);start.setDate(now.getDate()-now.getDay());
for(let i=0;i<7;i++){let d=new Date(start);d.setDate(start.getDate()+i);let el=document.createElement("div");el.className="day"+(d.toDateString()===now.toDateString()?" today":"");el.innerHTML="<small>"+names[i]+"</small><b>"+d.getDate()+"</b>";week.append(el);}
render();
