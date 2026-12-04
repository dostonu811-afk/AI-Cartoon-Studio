
function createStory() {
  const story = document.getElementById("story");

  if (!story || story.value.trim() === "") {
    alert("Avval multfilm ssenariysini yozing!");
    return;
  }

  localStorage.setItem("myCartoonStory", story.value);

  alert("Ssenariy muvaffaqiyatli saqlandi!");
}

function loadStory() {
  const story = document.getElementById("story");
  const saved = localStorage.getItem("myCartoonStory");

  if (story && saved) {
    story.value = saved;
  }
}

window.onload = loadStory;
