import { getUsers, createUser, updateUser, deleteUser } from "../api/api.js"

const openModal = document.getElementById('openModal');
const modal = document.getElementById("studentModal")
const closeModal = document.getElementById("closeModal");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

let editingId = null;

openModal.addEventListener('click', () => {
  editingId = null;
  modal.style.display = 'flex';
})
closeModal.onclick = () => modal.style.display = 'none';
cancelBtn.onclick = () => modal.style.display = 'none';

export function renderUsersTable(users) {
  const tbody = document.getElementById('tableBody');
   tbody.innerHTML = '';

   users.forEach((user, index) => {
    tbody.innerHTML += `
    <tr>
    <td>${index +1}</td>
    <td>${user.ism}</td>
    <td>${user.familiya}</td>
    <td>${user.manzil}</td>
    <td>${user.tugilgan}</td>
    <td>${user.lavozim}</td>
    <td>${user.lavozimTuri}</td>
    <td>${user.maosh}</td>
    <td>${user.uylangan}</td>
    <td>
     <button class="btn btn-warning btn-sm" onclick="editUser('${user.id}')" >Edit</button>
      <button class="btn btn-danger btn-sm" onclick="removeUser('${user.id}')" >Delete</button>
    </td>
    </tr>
    `
   })
}

saveBtn.onclick = async () => {
  const user={
    ism:document.getElementById('ism').value,
    familiya:document.getElementById('familiya').value,
    manzil:document.getElementById('manzil').value,
    tugilgan:document.getElementById('tugilgan').value,
    lavozim:document.getElementById('lavozim').value,
    lavozimTuri:document.getElementById('lavozimTuri').value,
    maosh:document.getElementById('maosh').value,
    uylangan:document.getElementById('uylangan').checked ? "Ha" : "Yo'q"
  }
  if(editingId){
    await updateUser(editingId,user)
  }else{
    await createUser(user)
  }

  modal.style.display = 'none';
  window.dispatchEvent(new Event("usersUpdated"));
}

window.editUser = async (id) => {
  const users = await getUsers();
  const user = users.find(u => u.id === id);
  if(!user) return;

  editingId = id;
  document.getElementById('ism').value = user.ism;
  document.getElementById('familiya').value = user.familiya;
  document.getElementById('manzil').value = user.manzil;
  document.getElementById('tugilgan').value = user.tugilgan;
  document.getElementById('lavozim').value = user.lavozim;
  document.getElementById('lavozimTuri').value = user.lavozimTuri;
  document.getElementById('maosh').value = user.maosh;
  document.getElementById('uylangan').checked = user.uylangan === "Ha";

  modal.style.display = 'flex';
}

window.removeUser = async (id) => {
  if(confirm("Rostdan ham o'chirmoqchimisiz?")){
    await deleteUser(id);
    window.dispatchEvent(new Event("usersUpdated"));
  }
}
