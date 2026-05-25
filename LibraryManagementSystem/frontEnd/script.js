const form = document.getElementById("bookForm");
const bookTable = document.getElementById("bookTable");
const submitBtn = document.getElementById("submitBtn");
const token = localStorage.getItem("token");
const userRole = localStorage.getItem("role");
const formBox = document.getElementById("formBox");
const userSection = document.getElementById("userSection");
const userTable = document.getElementById("userTable");

if (userRole !== "admin") {
    formBox.style.display = "none";
    userSection.style.display = "none";
}

if (userRole === "admin") {
    getUsers();
}

const url = "http://localhost:3000/books";
let editBookId = null;

function successToast(message) {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: "green"
        }
    }).showToast();
}

function errorToast(message) {
    Toastify({
        text: message,
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
            background: "red"
        }
    }).showToast();
}

async function getBooks() {
    try {
        const response = await fetch(url, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        const result = await response.json();
        const books = result.data || [];
        bookTable.innerHTML = "";

        books.forEach((book) => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${book.bookName}</td>
                <td>${book.author}</td>
                <td>${book.price}</td>
                <td>
                    ${userRole === "admin" ? `
                        <button class="edit-btn">Edit</button>
                        <button class="delete-btn">Delete</button>
                        ` : "view only"
                }
                </td>
            `;
            const editBtn = row.querySelector(".edit-btn");
            const deleteBtn = row.querySelector(".delete-btn");

            if (editBtn) {
                editBtn.addEventListener("click", () => {
                    editBook(book._id, book.bookName, book.author, book.price);
                });
            }
            if (deleteBtn) {
                deleteBtn.addEventListener("click", () => {
                    deleteBook(book._id);
                });
            }
            bookTable.appendChild(row);
        });
    }
    catch (err) {
        console.log(err);
    }
}
getBooks();

async function getUsers() {
    try {
        const response = await fetch("http://localhost:3000/users", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const result = await response.json();
        const users = result.data || [];
        userTable.innerHTML = "";
        users.forEach(user => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${user.username}</td>
                <td>${user.role}</td>
                <td>
                    <button class="edit-btn">
                        ${user.role === "admin" ? "Remove Admin" : "Make Admin"}
                    </button>
                </td>
            `;
            const button = row.querySelector("button");
            button.addEventListener("click", () => {
                changeRole(user._id);
            });
            userTable.appendChild(row);
        });
    }
    catch (err) {
        console.log(err);
    }
}

async function changeRole(id) {
    try {
        await fetch(`http://localhost:3000/users/${id}`, {
            method: "PATCH",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        getUsers();
    }
    catch (err) {
        console.log(err);
    }
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const bookName = document.getElementById("bookName").value;
    const author = document.getElementById("author").value;
    const price = document.getElementById("price").value;

    if (editBookId !== null) {
        await fetch(`${url}/${editBookId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ bookName, author, price })
        });
        submitBtn.innerText = "Add Book";
        editBookId = null;
    } else {
        await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ bookName, author, price })
        });
    }
    form.reset();
    getBooks();
});

async function deleteBook(id) {
    Toastify({
        text: "Click to confirm deletion",
        duration: 5000,
        gravity: "top",
        position: "right",
        close: true,
        style: {
            background: "red",
            cursor: "pointer"
        },

        onClick: async function () {
            try {
                await fetch(`${url}/${id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
                getBooks();
                successToast("Book deleted successfully");
            }
            catch (err) {
                console.log(err);
                errorToast("Delete failed");
            }
        }
    }).showToast();
}

function editBook(id, bookName, author, price) {
        document.getElementById("bookName").value = bookName;
        document.getElementById("author").value = author;
        document.getElementById("price").value = price;
        editBookId = id;
        submitBtn.innerText = "Update Book";
    }