let data = JSON.parse(localStorage.getItem("data")) || [];

function getData() {
  const tableBody = document.getElementById("tableBody");
  console.log(tableBody);
  tableBody.innerHTML = "";

  data.forEach((element) => {
    const newRow = document.createElement("tr");
    newRow.innerHTML = `
        <td class="py-2 px-4 border-b">${element.name}</td>
        <td class="py-2 px-4 border-b">${element.email}</td>
        <td class="py-2 px-4 border-b">${element.password}</td>
        <td class="py-2 px-4 border-b">${element.gender}</td>
      `;
    tableBody.appendChild(newRow);
  });
}

function deleteData() {
  data = [];
  localStorage.setItem("data", JSON.stringify(data));
  getData();
}

getData();

  



