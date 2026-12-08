/* StockLab - usuários de demonstração e funções de senha.
   Usado pela tela de login (login.js) e pelo painel (app.js).
   As senhas NÃO ficam em texto: guardamos só o código (hash SHA-256) de cada uma. */
window.StockLabAuth = (() => {
  'use strict';
  const USERS = [
    {user:'adminastror', name:'Administrador', initials:'AD', role:'admin',
     passHash:'410e192a6d280f8f1bde4cfd57d44a9f6042f58dd340b3e528f01fe949c5a2c0'},
    {user:'funcionario', name:'Funcionário', initials:'FU', role:'funcionario',
     passHash:'423a2da40e089820713c3bc4ada3c1f2f8307e9cc0a5d9135fea71a0d94b9535'}
  ];
  // Senhas trocadas em "Meu perfil" (só o hash), por usuário
  const PASSWORDS_KEY = 'stocklab.passwords';

  // Gera o hash SHA-256 de "stocklab:usuário:senha"
  async function hash(user, pass){
    if (!window.crypto?.subtle) throw new Error('Este navegador não permite gerar o código da senha.');
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`stocklab:${user}:${pass}`));
    return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function savedHashes(){ try { return JSON.parse(localStorage.getItem(PASSWORDS_KEY)) || {}; } catch { return {}; } }
  function currentHash(user){ return savedHashes()[user] || USERS.find(u => u.user === user)?.passHash; }

  // Devolve o usuário se a senha estiver certa; senão, null
  async function check(user, pass){
    const found = USERS.find(u => u.user === user);
    if (!found) return null;
    return (await hash(user, pass)) === currentHash(user) ? found : null;
  }
  async function changePassword(user, newPass){
    const all = savedHashes();
    all[user] = await hash(user, newPass);
    localStorage.setItem(PASSWORDS_KEY, JSON.stringify(all));
  }
  function resetPasswords(){ localStorage.removeItem(PASSWORDS_KEY); }

  return { USERS, check, changePassword, resetPasswords };
})();
