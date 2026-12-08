/* StockLab v1.5 - cenário fictício para continuidade de projeto. */
(() => {
  'use strict';
  const KEY = 'stocklab.demo.v14';
  const initialData = () => ({
    products: [
      {id:1,name:'Notebook Slim 14',sku:'INF-101',category:'Informática',price:2899.90,stock:7},
      {id:2,name:'Mouse sem fio Pro',sku:'ACE-202',category:'Acessórios',price:89.90,stock:3},
      {id:3,name:'Teclado compacto',sku:'ACE-203',category:'Acessórios',price:159.90,stock:12},
      {id:4,name:'Caderno executivo A5',sku:'ESC-104',category:'Escritório',price:27.50,stock:4},
      {id:5,name:'Monitor LED 24',sku:'INF-105',category:'Informática',price:829.00,stock:2},
      {id:6,name:'Caneta gel azul',sku:'ESC-106',category:'Escritório',price:7.90,stock:28},
      {id:7,name:'Hub USB-C',sku:'ACE-207',category:'Acessórios',price:119.00,stock:5},
      {id:8,name:'Webcam Full HD',sku:'INF-108',category:'Informática',price:249.00,stock:0}
    ],
    movements:[
      {id:1,product:'Mouse sem fio Pro',type:'saida',quantity:2,note:'Venda balcão',date:'2026-11-18T10:05:00'},
      {id:2,product:'Caneta gel azul',type:'entrada',quantity:12,note:'Reposição',date:'2026-11-18T11:20:00'},
      {id:3,product:'Monitor LED 24',type:'saida',quantity:1,note:'Pedido 387',date:'2026-11-19T14:40:00'}
    ]
  });
  const $ = id => document.getElementById(id);
  const money = n => Number(n).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const number = n => Number(n).toLocaleString('pt-BR');
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const isActive = p => p.active !== false;
  const DELETE_CODE = '1234';
  const SESSION_KEY = window.ENV?.SESSION_KEY;
  if (!SESSION_KEY) { document.body.classList.remove('logged-out'); document.body.innerHTML='<p style="font-family:sans-serif;padding:40px;text-align:center">Não foi possível ler as configurações do arquivo .env.<br>Abra o site pelo servidor: rode <b>node server.js</b> e acesse o endereço mostrado no terminal.</p>'; return; }
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch { session = null; }
  if (!session || !session.role || !session.user) { try{sessionStorage.removeItem(SESSION_KEY);}catch{} location.replace('login.html'); return; }
  const ROLES = {admin:'Administrador', funcionario:'Funcionário'};
  const PERMISSIONS = {
    admin: ['product:create','product:edit','product:toggle','product:delete','movement:create','dashboard:value','data:export','data:reset','settings:stock'],
    funcionario: ['movement:create']
  };
  const can = action => (PERMISSIONS[session.role] || []).includes(action);
  const deny = () => notify('Seu perfil não tem permissão para esta ação.');
  const SETTINGS_KEY = 'stocklab.settings';
  const defaultSettings = () => ({theme:'light',lowStock:5});
  let settings = defaultSettings();
  try { settings = {...defaultSettings(), ...JSON.parse(localStorage.getItem(SETTINGS_KEY))}; } catch { settings = defaultSettings(); }
  const PROFILES_KEY = 'stocklab.profiles';
  let profiles = {};
  try { profiles = JSON.parse(localStorage.getItem(PROFILES_KEY)) || {}; } catch { profiles = {}; }
  const myProfile = () => profiles[session.user] || {};
  const PERMISSION_LABELS = {
    'movement:create':'Registrar entradas e saídas', 'dashboard:value':'Ver o valor total do estoque',
    'product:create':'Cadastrar produtos', 'product:edit':'Editar produtos', 'product:toggle':'Desativar e reativar produtos',
    'product:delete':'Excluir produtos (com código)', 'data:export':'Exportar CSV', 'data:reset':'Restaurar dados e senhas de demonstração',
    'settings:stock':'Alterar o nível mínimo de alerta'
  };
  let data;
  try { const saved = JSON.parse(localStorage.getItem(KEY)); data = saved?.products && saved?.movements ? saved : initialData(); }
  catch { data = initialData(); }
  const persist = () => {try {localStorage.setItem(KEY,JSON.stringify(data));}catch {notify('O navegador não conseguiu salvar os dados localmente.');}};
  let currentTab='inicio';
  let notificationTimer;
  function notify(message) { const el=$('toast'); el.textContent=message; el.classList.add('visible'); clearTimeout(notificationTimer); notificationTimer=setTimeout(()=>el.classList.remove('visible'),3500); }
  function tab(name){ currentTab=name; for(const b of document.querySelectorAll('.nav-link')) b.classList.toggle('active',b.dataset.tab===name); for(const s of document.querySelectorAll('.tab-content')) s.classList.toggle('hidden',s.id!==`tab-${name}`); const titles={inicio:['Visão geral','Visão geral do estoque','Acompanhe os produtos, o saldo disponível e as últimas movimentações.'],produtos:['Produtos','Catálogo de produtos','Cadastre e mantenha as informações dos itens comercializados.'],movimentacoes:['Movimentações','Entradas e saídas','Consulte o histórico de movimentações e registre novas operações.'],perfil:['Meu perfil','Meu perfil','Veja seus dados de acesso, suas permissões e troque sua senha.'],configuracoes:['Configurações','Configurações do sistema','Ajuste as preferências de uso do StockLab neste navegador.'],sobre:['Sobre o sistema','Conheça o StockLab','Informações para a equipe responsável pela evolução desta solução.']}; const [crumb,title,desc]=titles[name]; $('crumb').textContent=crumb;$('page-title').textContent=title;$('page-description').textContent=desc;if(name==='configuracoes')fillSettings();if(name==='perfil')fillProfile();render(); }
  const status = p => !isActive(p) ? ['Inativo','zero'] : p.stock===0 ? ['Sem estoque','zero'] : p.stock<settings.lowStock ? ['Estoque baixo','low'] : ['Disponível','good'];
  function render(){
    $('metric-products').textContent=number(data.products.length);
    $('metric-units').textContent=number(data.products.reduce((sum,p)=>sum+p.stock,0));
    $('metric-value').textContent=can('dashboard:value')?money(data.products.reduce((sum,p)=>sum+p.price*p.stock,0)):'—';
    $('metric-alerts').textContent=number(data.products.filter(p=>p.stock<settings.lowStock).length);
    const low=data.products.filter(p=>isActive(p)&&p.stock<settings.lowStock).sort((a,b)=>a.stock-b.stock);
    $('low-stock-list').innerHTML=low.length?low.map(p=>`<div class="item-row"><div><div class="item-name">${escape(p.name)}</div><div class="item-sub">${escape(p.sku)} · ${escape(p.category)}</div></div><span class="qty-tag">${number(p.stock)} unidade(s)</span></div>`).join(''):'<div class="empty">Nenhum produto em atenção neste momento.</div>';
    const latest=[...data.movements].reverse().slice(0,4);
    $('recent-movements').innerHTML=latest.length?latest.map(m=>`<div class="item-row"><div class="movement-meta"><span class="movement-type ${m.type==='saida'?'saida':''}">${m.type==='saida'?'↗':'↙'}</span><div><div class="item-name">${escape(m.product)}</div><div class="item-sub">${m.type==='saida'?'Saída':'Entrada'} · ${new Date(m.date).toLocaleDateString('pt-BR')}</div></div></div><strong>${m.type==='saida'?'-':'+'}${number(m.quantity)}</strong></div>`).join(''):'<div class="empty">Ainda não há movimentações registradas.</div>';
    renderProducts();renderMovements();
  }
  function filtered(){ const query=$('search-input').value.trim(); const cat=$('category-filter').value; return data.products.filter(p=>(!cat||p.category===cat)&&(!query||p.name.includes(query)||p.sku.includes(query))); }
  function renderProducts(){let products=filtered(); $('table-summary').textContent=`Exibindo ${products.length} de ${data.products.length} produto(s)`;$('product-table').innerHTML=products.length?products.map(p=>{const[s,c]=status(p);return `<tr${isActive(p)?'':' style="opacity:.55"'}><td><strong>${escape(p.name)}</strong><small>${escape(p.sku)}${p.description?` · ${escape(p.description.length>40?p.description.slice(0,40)+'…':p.description)}`:''}</small></td><td>${escape(p.category)}</td><td>${money(p.price)}</td><td>${number(p.stock)}</td><td><span class="state-badge ${c}">${s}</span></td><td><div class="table-actions">${can('product:edit')?`<button type="button" data-edit="${p.id}">Editar</button>`:''}${!can('product:toggle')?'':isActive(p)?`<button type="button" class="danger" data-remove="${p.id}">Desativar</button>`:`<button type="button" data-remove="${p.id}">Reativar</button>`}${!can('product:edit')&&!can('product:toggle')?'<span class="readonly-tag">Somente consulta</span>':''}</div></td></tr>`}).join(''):'<tr><td colspan="6" style="text-align:center;padding:35px">Nenhum produto encontrado.</td></tr>'; }
  function renderMovements(){ $('movement-table').innerHTML=data.movements.length?[...data.movements].reverse().map(m=>`<tr><td>${new Date(m.date).toLocaleString('pt-BR')}</td><td><strong>${escape(m.product)}</strong></td><td><span class="state-badge ${m.type==='entrada'?'good':'low'}">${m.type==='entrada'?'Entrada':'Saída'}</span></td><td>${number(m.quantity)}</td><td>${escape(m.note||'—')}</td></tr>`).join(''):'<tr><td colspan="5">Nenhuma movimentação registrada.</td></tr>'; }
  function openProduct(id){if(!can(id?'product:edit':'product:create'))return deny();$('product-form').reset(); const p=data.products.find(x=>x.id===id);$('product-dialog-title').textContent=p?'Editar produto':'Novo produto';$('product-id').value=p?.id??'';$('input-name').value=p?.name??'';$('input-sku').value=p?.sku??'';$('input-category').value=p?.category??'Informática';$('input-price').value=p?.price??'';$('input-stock').value=p?.stock??'';$('input-description').value=p?.description??'';$('input-weight').value=p?.weight??'';$('input-height').value=p?.height??'';$('input-width').value=p?.width??'';$('input-depth').value=p?.depth??'';$('delete-btn').classList.toggle('hidden',!p||!can('product:delete'));$('product-dialog').showModal();}
  function deleteProduct(){if(!can('product:delete'))return deny();const id=Number($('product-id').value);const p=data.products.find(x=>x.id===id);if(!p)return;const code=prompt(`Digite o código de autorização para excluir "${p.name}":`);if(code===null)return;if(code!==DELETE_CODE){notify('Código incorreto. O produto não foi excluído.');return;}data.products=data.products.filter(x=>x.id!==id);persist();render();$('product-dialog').close();notify('Produto excluído.');}
  function saveProduct(event){event.preventDefault();const id=Number($('product-id').value);if(!can(id?'product:edit':'product:create'))return deny(); const name=$('input-name').value.trim(),sku=$('input-sku').value.trim(),category=$('input-category').value,price=Number($('input-price').value),stock=Number($('input-stock').value);const optional=v=>v.trim()===''?null:Number(v);const description=$('input-description').value.trim(),weight=optional($('input-weight').value),height=optional($('input-height').value),width=optional($('input-width').value),depth=optional($('input-depth').value);if([weight,height,width,depth].some(v=>v!==null&&(!Number.isFinite(v)||v<0))){notify('Peso e medidas devem ser números maiores ou iguais a zero.');return;}if(!name||!sku||!Number.isFinite(price)||!Number.isInteger(stock)||stock<0){notify('Revise os campos do produto.');return;}const existing=data.products.find(x=>x.id!==id&&x.sku.trim().toLowerCase()===sku.toLowerCase());if(existing){notify(isActive(existing)?`Já existe um produto com este código (SKU): ${existing.name}.`:`O código ${existing.sku} já pertence a um produto inativo (${existing.name}). Reative-o em vez de cadastrar de novo.`);$('input-sku').focus();return;}if(id){const p=data.products.find(x=>x.id===id);if(p){Object.assign(p,{name,sku,category,price,stock,description,weight,height,width,depth});}}else{data.products.push({id:Math.max(0,...data.products.map(p=>p.id))+1,name,sku,category,price,stock,description,weight,height,width,depth});}persist();render();$('product-dialog').close();notify(id?'Produto atualizado.':'Produto cadastrado.');}
  function removeProduct(id){if(!can('product:toggle'))return deny();const p=data.products.find(x=>x.id===id);if(!p)return;p.active=!isActive(p);persist();render();notify(isActive(p)?'Produto reativado.':'Produto desativado.');}
  function openMovement(){if(!can('movement:create'))return deny();const actives=data.products.filter(isActive);if(!actives.length){notify('Cadastre um produto antes de movimentar.');return;}$('movement-form').reset();$('move-product').innerHTML=actives.map(p=>`<option value="${p.id}">${escape(p.name)} · ${escape(p.sku)}</option>`).join('');$('movement-dialog').showModal();}
  function saveMovement(event){event.preventDefault();const id=Number($('move-product').value),type=$('move-type').value,quantity=Number($('move-quantity').value),note=$('move-note').value.trim(),p=data.products.find(x=>x.id===id);if(!p||!isActive(p)||!Number.isInteger(quantity)||quantity<1){notify('Verifique os dados da movimentação.');return;}if(type==='saida'&&quantity>p.stock){notify('A quantidade solicitada supera o estoque disponível.');return;}if(type==='entrada')p.stock+=quantity;else p.stock-=quantity;data.movements.push({id:Math.max(0,...data.movements.map(m=>m.id))+1,product:p.name,type,quantity,note,date:new Date().toISOString()});persist();render();$('movement-dialog').close();notify('Movimentação registrada com sucesso.');}
  function exportCsv(){if(!can('data:export'))return deny();const header=['Código','Nome','Categoria','Preço','Estoque','Descrição','Peso (kg)','Altura (cm)','Largura (cm)','Profundidade (cm)'];const lines=filtered().map(p=>[p.sku,p.name,p.category,p.price,p.stock,p.description??'',p.weight??'',p.height??'',p.width??'',p.depth??'']); const csv=[header,...lines].map(a=>a.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(';')).join('\r\n');const blob=new Blob(['﻿'+csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='stocklab-produtos.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);notify('Exportação concluída.');}
  document.querySelectorAll('.nav-link').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.tab)));
  document.querySelectorAll('[data-open-tab]').forEach(b=>b.addEventListener('click',()=>tab(b.dataset.openTab)));
  document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.close).close()));
  $('add-btn').addEventListener('click',()=>openProduct());$('product-form').addEventListener('submit',saveProduct);$('delete-btn').addEventListener('click',deleteProduct);
  $('product-table').addEventListener('click',e=>{const edit=e.target.closest('[data-edit]'),remove=e.target.closest('[data-remove]');if(edit)openProduct(Number(edit.dataset.edit));if(remove)removeProduct(Number(remove.dataset.remove));});
  $('search-input').addEventListener('input',renderProducts);$('category-filter').addEventListener('change',renderProducts);
  $('move-btn').addEventListener('click',openMovement);$('movement-form').addEventListener('submit',saveMovement);
  $('export-btn').addEventListener('click',exportCsv);
  $('reset-btn').addEventListener('click',()=>{if(!can('data:reset'))return deny();if(confirm('Restaurar os dados iniciais da demonstração? As alterações feitas neste navegador serão perdidas.')){data=initialData();persist();$('search-input').value='';$('category-filter').value='';render();notify('Dados da demonstração restaurados.');}});
  function applyPermissions(){$('add-btn').classList.toggle('hidden',!can('product:create'));$('settings-data-group').classList.toggle('hidden',!can('data:reset'));$('export-btn').classList.toggle('hidden',!can('data:export'));const card=$('metric-value').closest('.stat-card');card.querySelector('.stat-caption').textContent=can('dashboard:value')?'Avaliação do estoque atual':'Visível apenas para o administrador';$('set-low-stock').disabled=!can('settings:stock');$('user-role').textContent=ROLES[session.role]||session.role;}
  function showApp(){document.body.classList.remove('logged-out');$('avatar').textContent=session.initials;$('avatar').title=session.name;$('user-name').textContent=myProfile().displayName||session.name;}
  function logout(){try{sessionStorage.removeItem(SESSION_KEY);}catch{}location.href='login.html';}
  $('logout-btn').addEventListener('click',logout);
  function applySettings(){document.body.classList.toggle('dark',settings.theme==='dark');}
  function fillSettings(){for(const r of document.querySelectorAll('input[name=theme]'))r.checked=r.value===settings.theme;$('set-low-stock').value=settings.lowStock;}
  function saveSettings(event){event.preventDefault();const theme=document.querySelector('input[name=theme]:checked')?.value||'light',lowStock=can('settings:stock')?Number($('set-low-stock').value):settings.lowStock;if(!Number.isInteger(lowStock)||lowStock<1||lowStock>999){notify('Informe um nível mínimo entre 1 e 999.');return;}settings={theme,lowStock};try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));}catch{notify('O navegador não conseguiu salvar as configurações.');return;}applySettings();showApp();render();notify('Configurações salvas com sucesso.');}
  function resetSettings(){const keep=settings.lowStock;settings=defaultSettings();if(!can('settings:stock'))settings.lowStock=keep;try{localStorage.removeItem(SETTINGS_KEY);}catch{}fillSettings();applySettings();showApp();render();notify('Configurações restauradas para o padrão.');}
  function fillProfile(){$('profile-user').value=session.user||'—';$('profile-role').value=ROLES[session.role]||session.role;$('profile-role-tag').textContent=ROLES[session.role]||session.role;$('profile-display-name').value=myProfile().displayName||'';$('permission-list').innerHTML=Object.entries(PERMISSION_LABELS).map(([k,label])=>`<li class="${can(k)?'yes':'no'}"><span>${can(k)?'✓':'✕'}</span>${label}</li>`).join('');$('password-form').reset();$('password-error').textContent='';}
  function saveProfile(event){event.preventDefault();if(!session.user){notify('Entre novamente para alterar seu perfil.');return;}const displayName=$('profile-display-name').value.trim();profiles[session.user]={...myProfile(),displayName};try{localStorage.setItem(PROFILES_KEY,JSON.stringify(profiles));}catch{notify('O navegador não conseguiu salvar o perfil.');return;}showApp();notify('Nome de exibição salvo.');}
  async function savePassword(event){event.preventDefault();const err=$('password-error');err.textContent='';const current=$('pass-current').value,next=$('pass-new').value,confirm=$('pass-confirm').value;
    if(!session.user){err.textContent='Entre novamente para trocar a senha.';return;}
    if(!current||!next||!confirm){err.textContent='Preencha os três campos.';return;}
    if(next.length<6){err.textContent='A nova senha deve ter pelo menos 6 caracteres.';$('pass-new').focus();return;}
    if(next!==confirm){err.textContent='A confirmação não é igual à nova senha.';$('pass-confirm').focus();return;}
    if(next===current){err.textContent='A nova senha deve ser diferente da atual.';return;}
    try{if(!(await window.StockLabAuth.check(session.user,current))){err.textContent='A senha atual está incorreta.';$('pass-current').value='';$('pass-current').focus();return;}
      await window.StockLabAuth.changePassword(session.user,next);}
    catch(e){err.textContent=e.message||'Não foi possível alterar a senha.';return;}
    $('password-form').reset();notify('Senha alterada com sucesso. Use a nova senha no próximo login.');}
  function resetPasswords(){if(!can('data:reset'))return deny();if(confirm('Voltar todos os usuários para as senhas de demonstração?')){window.StockLabAuth.resetPasswords();notify('Senhas de demonstração restauradas.');}}
  $('profile-form').addEventListener('submit',saveProfile);
  $('password-form').addEventListener('submit',savePassword);
  $('reset-passwords-btn').addEventListener('click',resetPasswords);
  $('avatar').addEventListener('click',()=>tab('perfil'));
  $('settings-form').addEventListener('submit',saveSettings);
  $('settings-reset').addEventListener('click',resetSettings);
  applySettings();
  applyPermissions();
  render();
  showApp();
})();