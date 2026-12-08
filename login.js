/* StockLab - tela de login (demonstração). */
(() => {
  'use strict';
  const SESSION_KEY = window.ENV?.SESSION_KEY;
  if (!SESSION_KEY) { document.body.classList.remove('logged-out'); document.body.innerHTML='<p style="font-family:sans-serif;padding:40px;text-align:center">Não foi possível ler as configurações do arquivo .env.<br>Abra o site pelo servidor: rode <b>node server.js</b> e acesse <b>http://localhost:3000</b>.</p>'; return; }
  const USERS = [
    {user:'adminastror',pass:'admin123',name:'Administrador',initials:'AD',role:'admin'},
    {user:'funcionario',pass:'func123',name:'Funcionário',initials:'FU',role:'funcionario'}
  ];
  const $ = id => document.getElementById(id);

  try { if (sessionStorage.getItem(SESSION_KEY)) { location.replace('index.html'); return; } } catch {}

  function login(event){
    event.preventDefault();
    const user=$('username').value.trim().toLowerCase(), pass=$('password').value;
    if(!user||!pass){$('login-error').textContent='Preencha o usuário e a senha.';return;}
    const found=USERS.find(u=>u.user===user&&u.pass===pass);
    if(!found){$('login-error').textContent='Usuário ou senha incorretos.';$('password').value='';$('password').focus();return;}
    try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({user:found.user,name:found.name,initials:found.initials,role:found.role}));}
    catch{$('login-error').textContent='O navegador não permitiu iniciar a sessão.';return;}
    location.href='index.html';
  }

  $('login-form').addEventListener('submit',login);
  $('toggle-pass').addEventListener('click',()=>{const show=$('password').type==='password';$('password').type=show?'text':'password';$('toggle-pass').textContent=show?'Ocultar':'Mostrar';});
  $('username').focus();
})();