const records = [];

document.getElementById("studyForm").addEventListener("submit", function(event) {
    event.preventDefault(); // ページの再読み込みを防ぐ

    const subject = document.getElementById("subject").value;
    const minutes = parseInt(document.getElementById("minutes").value, 10);
    console.log("学習内容:", subject);
    console.log("時間:", minutes);
  
    if(!subject || isNaN(minutes) || minutes <= 0)
    {
        alert("学習内容と時間を正しく入力してください");
        return;
    }
    records.push({subject , minutes});
    document.getElementById("subject").value = "";
    document.getElementById("minutes").value = "";
    alert("記録しました");
});

document.getElementById("show").addEventListener("click", () => {
    const recordsDiv = document.getElementById("records");
    recordsDiv.innerHTML = "<h2>記録一覧</h2>";

    let total = 0;
    const list = document.createElement("ul");

    records.forEach((record) =>{
        const item = document.createElement("li");
        item.textContent = `${record.subject} - ${record.minutes}分`;
        list.appendChild(item);
        total += record.minutes;
    });

    recordsDiv.appendChild(list);
    document.getElementById("totalTime").textContent = `⏰合計学習時間：${total}分`;
});
