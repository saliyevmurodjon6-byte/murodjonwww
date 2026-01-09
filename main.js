function New() {
  const userid = document.getElementById("new_userId").value;
  const new_title = document.getElementById("new_title").value;
  const new_body = document.getElementById("new_body").value;

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      userId: userid,
      title: new_title,
      body: new_body,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      document.getElementById("result").innerHTML =
        "<b>Server javobi:</b><br><pre>" +
        JSON.stringify(data, null, 2) +
        "</pre>";
    })
    .catch((err) => {
      document.getElementById("result").innerHTML =
        "<b>Xatolik yuz berdi:</b> " + err;
    });
}
