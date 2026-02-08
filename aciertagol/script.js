const PRECIO_BASE=10,PARTIDOS_DB=[{id:1,local:"PUMAS",visitante:"LEON"},{id:2,local:"CORINTHIANS",visitante:"SAO PAULO"},{id:3,local:"BRAGANTINO",visitante:"BOTAFOGO"},{id:4,local:"REAL SOCIEDAD",visitante:"BARCELONA"},{id:5,local:"JAIBA BRAVA",visitante:"TEPATITLAN"},{id:6,local:"SANTOS",visitante:"JUAREZ"},{id:7,local:"PACHUCA",visitante:"AMERICA"},{id:8,local:"CHIVAS",visitante:"CRUZ AZUL"},{id:9,local:"TOLUCA",visitante:"ATLAS"}];function initApp(){renderizarTabla(),document.getElementById("btn-reset").addEventListener("click",limpiarTodo),document.getElementById("btn-excel").addEventListener("click",descargarExcel),document.getElementById("btn-random").addEventListener("click",generarAleatorio),document.getElementById("btn-whatsapp").addEventListener("click",enviarWhatsApp),document.getElementById("participant-name").addEventListener("input",validarFormulario)}function renderizarTabla(){const n=document.getElementById("matches-grid");n.innerHTML="",PARTIDOS_DB.forEach((e,t)=>{var a=document.createElement("div");a.classList.add("match-row"),a.innerHTML=`
            <div class="check-cell">
                <input type="checkbox" name="p_${e.id}" value="L" data-type="L">
            </div>
            
            <div class="team-name">
                ${e.local}
            </div>

            <div class="check-cell col-draw">
                <input type="checkbox" name="p_${e.id}" value="E" data-type="E">
            </div>

            <div class="team-name">
                ${e.visitante}
            </div>

            <div class="check-cell">
                <input type="checkbox" name="p_${e.id}" value="V" data-type="V">
            </div>
        `,n.appendChild(a)}),document.querySelectorAll('input[type="checkbox"]').forEach(e=>e.addEventListener("change",()=>{calcularTotal(),validarFormulario()}))}function calcularTotal(){let t=0,a=0;PARTIDOS_DB.forEach(e=>{e=document.querySelectorAll(`input[name="p_${e.id}"]:checked`).length;2===e&&t++,3===e&&a++});var e=PRECIO_BASE*Math.pow(2,t)*Math.pow(3,a),e=e===PRECIO_BASE&&0===document.querySelectorAll("input:checked").length?0:e;return document.getElementById("total-price").textContent="$"+e.toFixed(2),e}function validarFormulario(){var e=document.getElementById("participant-name").value.trim();let t=0;PARTIDOS_DB.forEach(e=>{0<document.querySelectorAll(`input[name="p_${e.id}"]:checked`).length&&t++});var a=document.getElementById("btn-whatsapp");9===t&&""!==e?a.disabled=!1:a.disabled=!0}function limpiarTodo(){confirm("¿Borrar quiniela?")&&(document.getElementById("quiniela-form").reset(),document.getElementById("participant-name").value="",calcularTotal(),validarFormulario())}function generarAleatorio(){document.getElementById("quiniela-form").reset(),PARTIDOS_DB.forEach(e=>{var t=["L","E","V"],t=t[Math.floor(Math.random()*t.length)],e=document.querySelector(`input[name="p_${e.id}"][value="${t}"]`);e&&(e.checked=!0)}),calcularTotal(),validarFormulario()}function enviarWhatsApp(){var e=document.getElementById("participant-name").value,t=document.getElementById("total-price").textContent;let a=`⚽ *QUINIELA ACIERTAGOL 2026* ⚽
`;a+=`👤 *Participante:* ${e}

`,PARTIDOS_DB.forEach(e=>{var t=Array.from(document.querySelectorAll(`input[name="p_${e.id}"]:checked`)).map(e=>e.value).join("-");a+=e.local+` vs ${e.visitante} -> [ ${t} ]
`}),a=a+`
💰 *TOTAL A PAGAR:* `+t+`
👨‍💻 *Ing. Alberto De Jesus*`,window.open("https://wa.me/?text="+encodeURIComponent(a),"_blank")}function descargarExcel(){var e=document.getElementById("participant-name").value||"SinNombre";let a="data:text/csv;charset=utf-8,Partido,Pronostico\n";PARTIDOS_DB.forEach(e=>{var t=Array.from(document.querySelectorAll(`input[name="p_${e.id}"]:checked`)).map(e=>e.value).join("-");a+=e.local+` vs ${e.visitante},${t}
`}),a=(a+=`
PARTICIPANTE,`+e)+`
TOTAL,`+document.getElementById("total-price").textContent;var t=document.createElement("a");t.href=encodeURI(a),t.download=`Quiniela_${e}_2026.csv`,t.click()}document.addEventListener("DOMContentLoaded",()=>{initApp()});