// MÁSCARA WHATSAPP
document.getElementById('inTelefone').addEventListener('input', (e) => {
    let x = e.target.value.replace(/\D/g, '').match(/(\d{0,2})(\d{0,1})(\d{0,4})(\d{0,4})/);
    e.target.value = !x[2] ? x[1] : '(' + x[1] + ') ' + x[2] + (x[3] ? ' ' + x[3] + (x[4] ? '-' + x[4] : '') : '');
    atualizarGeral();
});

const inputs = ['inNome', 'inCargo', 'inSobre', 'inEmail', 'inCEP', 'inRua', 'inNumero', 'inLinkedin'];
inputs.forEach(id => document.getElementById(id).addEventListener('input', atualizarGeral));

function atualizarGeral() {
    document.getElementById('outNome').innerText = document.getElementById('inNome').value || "Seu Nome";
    document.getElementById('outCargo').innerText = document.getElementById('inCargo').value || "Cargo Pretendido";
    document.getElementById('outSobre').innerText = document.getElementById('inSobre').value;
    
    const tel = document.getElementById('inTelefone').value;
    const email = document.getElementById('inEmail').value;
    const rua = document.getElementById('inRua').value;
    const num = document.getElementById('inNumero').value;
    const cep = document.getElementById('inCEP').value;
    const link = document.getElementById('inLinkedin').value;

    document.getElementById('outContato').innerHTML = `
        ${tel ? tel + ' | ' : ''} ${email}<br>
        ${rua}${num ? ', ' + num : ''} ${cep ? ' - CEP: ' + cep : ''}<br>
        ${link ? link : ''}
    `;
}

// FOTO
document.getElementById('inFoto').addEventListener('change', function(e) {
    const reader = new FileReader();
    reader.onload = function() {
        const out = document.getElementById('outFoto');
        out.src = reader.result;
        out.style.display = "block";
    }
    if(e.target.files[0]) reader.readAsDataURL(e.target.files[0]);
});

document.getElementById('formatoFoto').addEventListener('change', (e) => {
    document.getElementById('outFoto').className = "cv-foto " + e.target.value;
});

// TROCA DE MODELO
document.getElementById('selectModelo').addEventListener('change', (e) => {
    document.getElementById('cv-folha').className = "cv-page " + e.target.value;
});

// EXPERIÊNCIA
document.getElementById('btnAddExp').addEventListener('click', () => {
    const container = document.getElementById('containerExp');
    const div = document.createElement('div');
    div.className = "input-group step";
    div.innerHTML = `
        <input type="text" placeholder="Empresa" class="exp-emp">
        <input type="text" placeholder="Cargo" class="exp-car">
        <label style="font-size:11px; margin-left:5px;"><input type="checkbox" class="exp-atual"> Emprego Atual</label>
        <textarea placeholder="Atividades (Dê Enter para cada nova bolinha)" class="exp-desc" rows="3"></textarea>
        <button class="remove-btn" style="color:#ef4444; border:none; background:none; cursor:pointer; font-size:11px; margin-top:8px">Remover Experiência</button>
    `;
    container.appendChild(div);

    const update = () => {
        const out = document.getElementById('outExp');
        out.innerHTML = "";
        container.querySelectorAll('.input-group').forEach(item => {
            const emp = item.querySelector('.exp-emp').value;
            const car = item.querySelector('.exp-car').value;
            const atual = item.querySelector('.exp-atual').checked;
            const desc = item.querySelector('.exp-desc').value;
            if(emp || car) {
                const list = desc.split('\n').map(l => l.trim() ? `<li>${l}</li>` : '').join('');
                out.innerHTML += `<div class="item-cv">
                    <b>${car} ${atual ? '(Atual)' : ''}</b>
                    <span>${emp}</span>
                    <ul class="cv-list" style="font-size:12px; margin-top:5px; padding-left:15px;">${list}</ul>
                </div>`;
            }
        });
    };
    div.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', update));
    div.querySelector('.remove-btn').addEventListener('click', () => { div.remove(); update(); });
});

// EDUCAÇÃO
document.getElementById('btnAddEdu').addEventListener('click', () => {
    const container = document.getElementById('containerEdu');
    const div = document.createElement('div');
    div.className = "input-group step";
    div.innerHTML = `
        <input type="text" placeholder="Instituição" class="edu-inst">
        <input type="text" placeholder="Curso" class="edu-curso">
        <select class="edu-status">
            <option>Concluído</option><option>Cursando</option><option>Trancado</option>
        </select>
        <input type="text" placeholder="Ano de Conclusão" class="edu-ano">
        <button class="remove-btn" style="color:#ef4444; border:none; background:none; cursor:pointer; font-size:11px; margin-top:8px">Remover Educação</button>
    `;
    container.appendChild(div);

    const update = () => {
        const out = document.getElementById('outEdu');
        out.innerHTML = "";
        container.querySelectorAll('.input-group').forEach(item => {
            const inst = item.querySelector('.edu-inst').value;
            const curso = item.querySelector('.edu-curso').value;
            const status = item.querySelector('.edu-status').value;
            const ano = item.querySelector('.edu-ano').value;
            if(inst) {
                out.innerHTML += `
                    <div class="item-cv">
                        <b>${curso}</b>
                        <span class="inst-meta">${inst} &nbsp; • &nbsp; ${status} (${ano})</span>
                    </div>`;
            }
        });
    };
    div.querySelectorAll('input, select').forEach(el => el.addEventListener('input', update));
    div.querySelector('.remove-btn').addEventListener('click', () => { div.remove(); update(); });
});

// IDIOMAS (Com mais opções)
const listaIdiomas = ["Português", "Inglês", "Espanhol", "Francês", "Alemão", "Italiano", "Japonês", "Chinês", "Russo", "Coreano"];
document.getElementById('btnAddIdioma').addEventListener('click', () => {
    const container = document.getElementById('containerIdiomas');
    const div = document.createElement('div');
    div.className = "input-group step";
    div.innerHTML = `
        <select class="id-n">${listaIdiomas.map(i => `<option>${i}</option>`).join('')}</select>
        <select class="id-v">
            <option>Iniciante</option><option>Intermediário</option><option>Avançado</option><option>Fluente / Nativo</option>
        </select>
        <button class="remove-btn" style="color:#ef4444; border:none; background:none; cursor:pointer; font-size:11px; margin-top:8px">Remover Idioma</button>
    `;
    container.appendChild(div);
    const update = () => {
        const out = document.getElementById('outIdiomas');
        out.innerHTML = "";
        container.querySelectorAll('.input-group').forEach(item => {
            out.innerHTML += `<div style="font-size:12px; margin-bottom:4px;"><b>${item.querySelector('.id-n').value}:</b> ${item.querySelector('.id-v').value}</div>`;
        });
    };
    div.querySelectorAll('select').forEach(s => s.addEventListener('change', update));
    div.querySelector('.remove-btn').addEventListener('click', () => { div.remove(); update(); });
});

// PDF
document.getElementById('btnDownload').addEventListener('click', () => {
    const element = document.getElementById('cv-folha');
    html2pdf().set({
        margin: 0,
        filename: 'chave_curriculo.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    }).from(element).save();
});