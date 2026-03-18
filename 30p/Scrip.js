const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");
const btnSubmit = document.querySelector(".btn-add");

let contacts = [];
let editIndex = -1;

function loadInitialData() {
  const rows = tbody.querySelectorAll("tr");

  rows.forEach(row => {
    const tds = row.querySelectorAll("td");
    contacts.push({
      name: tds[1].innerText,
      phone: tds[2].innerText,
      email: tds[3].innerText
    });
  });

  render();
}

function render() {
  tbody.innerHTML = "";

  contacts.forEach((c, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.email}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
            <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  });
}

function validate(name, phone, email) {
  if (!name) {
    alert("Tên không được để trống!");
    return false;
  }

  if (name.length < 3) {
    alert("Tên phải ít nhất 3 ký tự!");
    return false;
  }

  if (!phone) {
    alert("Số điện thoại không được để trống!");
    return false;
  }

  if (!/^(0\d{9})$/.test(phone)) {
    alert("Số điện thoại không hợp lệ!");
    return false;
  }

  if (!email) {
    alert("Email không được để trống!");
    return false;
  }

  if (!/^\S+@\S+\.(com|vn)$/.test(email)) {
    alert("Email không hợp lệ!");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!validate(name, phone, email)) return;

  if (editIndex === -1) {

    contacts.push({ name, phone, email });
    alert("Thêm liên hệ thành công!");
  } else {

    contacts[editIndex] = { name, phone, email };
    alert("Cập nhật liên hệ thành công!");
    editIndex = -1;
    btnSubmit.innerText = "Thêm";
  }

  resetForm();
  render();
});

function editContact(index) {
  const c = contacts[index];

  nameInput.value = c.name;
  phoneInput.value = c.phone;
  emailInput.value = c.email;

  editIndex = index;
  btnSubmit.innerText = "Cập nhật";
}

function deleteContact(index) {
  const confirmDelete = confirm("Bạn có chắc chắn muốn xóa?");
  if (confirmDelete) {
    contacts.splice(index, 1);
    alert("Xóa thành công!");
    render();
  }
}

function resetForm() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
}

loadInitialData();