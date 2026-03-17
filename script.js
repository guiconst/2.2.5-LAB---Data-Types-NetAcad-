let contacts = [
    {
        name: "Maxwell Wright",
        phone: "(0191) 719 6495",
        email: "Curabitur.egestas.nunc@nonummyac.co.uk"
    },
    {
        name: "Raja Villarreal",
        phone: "0866 398 2895",
        email: "posuere.vulputate@sed.com"
    },
    {
        name: "Helen Richards",
        phone: "0800 1111",
        email: "libero@convallis.edu"
    }
];

contacts.push({
    name: "Maisie Haley",
    phone: "0913 531 3030",
    email: "risus.Quisque@urna.ca"
});

const list = document.getElementById("contactList");

contacts.forEach((c, i) => {
    const initials = c.name.split(" ").map(w => w[0]).join("").slice(0, 2);
    const isNew = i === contacts.length - 1;

    const card = document.createElement("div");
    card.className = "contact-card";
    card.innerHTML = `
      ${isNew ? `<div class="new-badge">✦ novo contato adicionado</div>` : ""}
      <div class="avatar">${initials}</div>
      <div class="info">
        <div class="name">${c.name}</div>
        <div class="details">
          <span><span class="icon">📞</span>${c.phone}</span>
          <span><span class="icon">✉</span>${c.email}</span>
        </div>
      </div>
    `;
    list.appendChild(card);
});

const first = contacts[0];
const last = contacts[contacts.length - 1]; // usando .length - 1

const output = document.getElementById("consoleOutput");

function printContact(label, c) {
    const line = document.createElement("div");
    line.className = "output-line";
    line.innerHTML = `<span class="label">${label}: </span><span class="value">${c.name} / ${c.phone} / ${c.email}</span>`;
    output.appendChild(line);
    console.log(`${label}: ${c.name} / ${c.phone} / ${c.email}`);
}

printContact("Primeiro contato", first);
printContact("Último contato ", last);