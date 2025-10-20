function calculateFriendship() {
  let name1 = document.getElementById("name1").value.trim();
  let name2 = document.getElementById("name2").value.trim();
  let resultSection = document.getElementById("result-section");

  if(name1 === "" || name2 === "") {
    alert("Please enter both names!");
    return;
  }

  // Random friendship percentage
  let percent = Math.floor(Math.random() * 101);

  // Show result
  resultSection.innerHTML = `
    <div class="chat-bubble">💬 ${name1} & ${name2} Friendship Score: <strong>${percent}%</strong></div>
  `;

  // Fun chat messages based on score
  let message = "";
  if(percent > 80) {
    message = "🎉 Amazing! You guys are besties for life!";
  } else if(percent > 50) {
    message = "😊 Nice! Friendship is strong!";
  } else {
    message = "😅 Work a little more on your friendship!";
  }

  let msgDiv = document.createElement("div");
  msgDiv.className = "chat-bubble";
  msgDiv.textContent = message;
  resultSection.appendChild(msgDiv);
}
