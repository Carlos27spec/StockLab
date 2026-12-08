/* StockLab - tela de login (demonstração). */
(() => {
  'use strict';
  const SESSION_KEY = window.ENV?.SESSION_KEY;
  if (!SESSION_KEY) { document.body.classList.remove('logged-out'); document.body.innerHTML='<p style="font-family:sans-serif;padding:40px;text-align:center">Não foi possível ler as configurações do arquivo .env.<br>Abra o site pelo servidor: rode <b>node server.js</b> e acesse o endereço mostrado no terminal.</p>'; return; }
  const $ = id => document.getElementById(id);

  try { if (sessionStorage.getItem(SESSION_KEY)) { location.replace('index.html'); return; } } catch {}

  async function login(event){
    event.preventDefault();
    const user=$('username').value.trim().toLowerCase(), pass=$('password').value;
    if(!user||!pass){$('login-error').textContent='Preencha o usuário e a senha.';return;}
    let found=null;
    try{found=await window.StockLabAuth.check(user,pass);}
    catch(e){$('login-error').textContent=e.message;return;}
    if(!found){$('login-error').textContent='Usuário ou senha incorretos.';$('password').value='';$('password').focus();return;}
    try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({user:found.user,name:found.name,initials:found.initials,role:found.role}));}
    catch{$('login-error').textContent='O navegador não permitiu iniciar a sessão.';return;}
    location.href='index.html';
  }

  $('login-form').addEventListener('submit',login);
  $('toggle-pass').addEventListener('click',()=>{const show=$('password').type==='password';$('password').type=show?'text':'password';$('toggle-pass').textContent=show?'Ocultar':'Mostrar';});
  $('username').focus();
})();