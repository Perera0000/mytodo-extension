// Extension එක ඕපන් කරද්දි කලින් Save කරපු දේවල් පෙන්නන්න
document.addEventListener("DOMContentLoaded", function () {
    chrome.storage.local.get(["tasks"], function (result) {
        let tasks = result.tasks || [];
        for (let i = 0; i < tasks.length; i++) {
            addTaskToDOM(tasks[i]);
        }
    });
});

// බට්න් එක එබුවම අලුත් වැඩක් එකතු කිරීම සහ Save කිරීම
document.getElementById("addBtn").addEventListener("click", function () {
    let taskText = document.getElementById("taskInput").value;

    if (taskText !== "") {
        // 1. තිරයේ ලැයිස්තුවට එකතු කිරීම
        addTaskToDOM(taskText);

        // 2. අලුත් වැඩේ Storage එකට Save කිරීම
        chrome.storage.local.get(["tasks"], function (result) {
            let tasks = result.tasks || [];
            tasks.push(taskText);
            chrome.storage.local.set({ "tasks": tasks });
        });

        // 3. කොටුව ආයෙත් හිස් කිරීම
        document.getElementById("taskInput").value = "";
    }
});

// ලැයිස්තුවට අලුත් පේළියක් (li) එකතු කරන function එක
function addTaskToDOM(text) {
    let li = document.createElement("li");
    li.textContent = text;
    document.getElementById("taskList").appendChild(li);
}