const formEl = document.querySelector("#form");
const contactsEl = document.querySelector("#contacts-list");
const contactsBtn = document.querySelector(".contacts-button");

let contactsList = [];
window.addEventListener("load", () => {
  if (localStorage.getItem("contacts") === null) {
    return;
  }
  contactsList = JSON.parse(localStorage.getItem("contacts"));
});

function onSubmit(e) {
  e.preventDefault();
  let stopSaving;

  const newContact = {
    firstName: formEl.firstName.value,
    lastName: formEl.lastName.value,
    phoneNumber: formEl.number.value,
    email: formEl.email.value,
  };

  Object.values(newContact).forEach((data) => {
    if (data == false) {
      stopSaving = true;
      return;
    }
  });

  if (stopSaving) {
    return;
  }

  contactsList.push(newContact);
  saveContacts();
  formEl.reset();
}

function saveContacts() {
  localStorage.setItem("contacts", JSON.stringify(contactsList));
}

function deleteContact(e) {
  contactsList.splice(e.currentTarget.dataset.itemindex, 1);
  saveContacts();
  location.reload()
}

function renderContacts() {
  JSON.parse(localStorage.getItem("contacts")).forEach((contact, index) => {
    const item = document.createElement("li");
    item.classList.add("item");

    item.innerHTML = `<p>Name: ${contact.firstName}</p>
        <p>Last name: ${contact.lastName}</p>
        <p>Phone number: ${contact.phoneNumber}</p>
        <p>Email: ${contact.email}</p>
        <button type="button" class="delete-button" data-itemIndex="${index}">Видалити контакт</button>`;

    contactsEl.appendChild(item);
  });

  const deleteBtns = document.querySelectorAll(".delete-button");
  deleteBtns.forEach(function (btn) {
    btn.addEventListener("click", deleteContact);
  });

  contactsBtn.classList.add("hidden");
}

formEl.addEventListener("submit", onSubmit);
contactsBtn.addEventListener("click", renderContacts);
