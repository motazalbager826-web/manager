// تحميل البيانات عند فتح الصفحة
window.onload = function () {
    loadUser();
    loadTasks();
    applyDarkMode();
};

// -------------------- حفظ بيانات المستخدم --------------------

function loadUser() {
    let name = localStorage.getItem("username") || "اسم المستخدم";
    let img = localStorage.getItem("userimage") || "https://i.imgur.com/6VBx3io.png";

    document.getElementById("userName").innerText = name;
    document.getElementById("userImage").src = img;
}

// -------------------- إضافة مهمة --------------------

function addTask() {
    let title = document.getElementById("taskTitle").value;
    let desc = document.getElementById("taskDesc").value;

    if (title.trim() === "") {
        alert("اكتب عنوان المهمة");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        title: title,
        desc: desc
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDesc").value = "";

    loadTasks();
}

// -------------------- عرض المهام --------------------

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let container = document.getElementById("tasksList");

    container.innerHTML = "";

    tasks.forEach((task, index) => {
        container.innerHTML += `
            <div class="task">
                <strong>${task.title}</strong>
                <p>${task.desc}</p>

                <div class="controls">
                    <button onclick="editTask(${index})">تعديل</button>
                    <button style="background:red" onclick="deleteTask(${index})">حذف</button>
                </div>
            </div>
        `;
    });
}

// -------------------- حذف مهمة --------------------

function deleteTask(i) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));
    tasks.splice(i, 1);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

// -------------------- تعديل مهمة --------------------

function editTask(i) {
    let tasks = JSON.parse(localStorage.getItem("tasks"));

    let newTitle = prompt("عنوان المهمة الجديد:", tasks[i].title);
    let newDesc = prompt("وصف المهمة الجديد:", tasks[i].desc);

    if (newTitle !== null) tasks[i].title = newTitle;
    if (newDesc !== null) tasks[i].desc = newDesc;

    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

// -------------------- البحث --------------------

function searchTasks() {
    let text = document.getElementById("search").value.toLowerCase();
    let tasks = document.querySelectorAll(".task");

    tasks.forEach(task => {
        task.style.display = task.innerText.toLowerCase().includes(text) ? "block" : "none";
    });
}

// -------------------- الوضع الليلي --------------------

function toggleDark() {
    let isDark = document.body.classList.toggle("dark");
    localStorage.setItem("darkMode", isDark ? "yes" : "no");
}

function applyDarkMode() {
    let mode = localStorage.getItem("darkMode");
    if (mode === "yes") document.body.classList.add("dark");
}
