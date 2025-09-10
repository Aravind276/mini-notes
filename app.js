// References
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addNote");
const clearBtn = document.getElementById("clearNotes");
const noteContainer = document.getElementById("noteContainer");
const message = document.getElementById("message");

// Function to add note
function addNote() {
  const text = noteInput.value.trim();

  if (text === "") {
    alert("Please enter a note!");
    return;
  }

  // Create a div for the note
  const noteDiv = document.createElement("div");
  noteDiv.className = "note";
  noteDiv.innerText = text;

  noteContainer.appendChild(noteDiv);

  // Clear input and focus
  noteInput.value = "";
  noteInput.focus();

  // Hide empty message
  message.style.display = "none";
}

// Function to clear notes
function clearNotes() {
  noteContainer.innerHTML = "";
  message.style.display = "block";
}

// Optional: show message if container is empty
function checkEmpty() {
  if (noteContainer.childElementCount === 0) {
    message.style.display = "block";
  } else {
    message.style.display = "none";
  }
}

// Event listeners
addBtn.addEventListener("click", addNote);
clearBtn.addEventListener("click", clearNotes);

// Optional: press Enter to add note
noteInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addNote();
  }
});
