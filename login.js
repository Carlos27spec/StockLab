/* StockLab - tela de login */
(() => {
  'use strict';
  const SESSION_KEY = 'stocklab.session';
  const USERS = [
    {user:'adminastror',pass:'admin123',name:'Administrador',initials:'AD'}
  ];
  const $ = id => document.getElementById(id);

  try { if (sessionStorage.getItem(SESSION_KEY)) { location.replace('index.html'); return; } } catch {}

  function login(event){
    event.preventDefault();
    const user=$('username').value.trim().toLowerCase(), pass=$('password').value;
    if(!user||!pass){$('login-error').textContent='Preencha o usuário e a senha.';return;}
    const found=USERS.find(u=>u.user===user&&u.pass===pass);
    if(!found){$('login-error').textContent='Usuário ou senha incorretos.';$('password').value='';$('password').focus();return;}
    try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({name:found.name,initials:found.initials}));}
    catch{$('login-error').textContent='O navegador não permitiu iniciar a sessão.';return;}
    location.href='index.html';
  }

  $('login-form').addEventListener('submit',login);
  $('toggle-pass').addEventListener('click',()=>{const show=$('password').type==='password';$('password').type=show?'text':'password';$('toggle-pass').textContent=show?'Ocultar':'Mostrar';});
  $('username').focus();
})();