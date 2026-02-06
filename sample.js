const removeBoard = (e) => {
  const tr = e.target.parentElement.parentElement; //이벤트의 타겟의 부모의 부모까지 담음
  const bno = tr.children[0].innerText; //글번호

  fetch("http://localhost:3000/board_delete/" + bno)
    .then((resp) => resp.json())
    .then((data) => {
      console.log(data);
      if (data.retCode == "OK") {
        tr.remove();
      } else {
        alert("처리중 예외 발생.");
      }
    })
    .catch((err) => {
      console.log(err);
    });
  // 화면에서 row삭제.
  console.log(e.target);
};

//수정 기능 구현
// const editBoard = (e) => {
//   const tr = e.target.parentElement.parentElement; //이벤트의 타겟의 부모의 부모까지 담음
//   const bno = tr.children[0].innerText; //글번호

//   fetch("http://localhost:3000/update/" + bno +title + content)
//     .then((resp) => resp.json())
//     .then((data) => {
//       console.log(data);
//       if (data.retCode == "OK") {

//       } else {
//         alert("처리중 예외 발생.");
//       }
//     })
//     .catch((err) => {
//       console.log(err);
//     });
//   // 화면에서 row삭제.
//   console.log(e.target);
// };
function makeRow(ele = {}) {
  const tr = document.createElement("tr");
  //보여줄 항목들
  for (let prop of ["BOARD_NO", "TITLE", "WRITER", "CONTENT"]) {
    const td = document.createElement("td");
    tr.appendChild(td);
    td.innerHTML = ele[prop];
  }
  //tr에 버튼 추가
  const td = document.createElement("td");
  const btn = document.createElement("button");
  btn.textContent = "삭제";
  td.appendChild(btn);
  tr.appendChild(td);
  const td1 = document.createElement("td");
  const editbtn = document.createElement("button");
  editbtn.textContent = "수정";
  td1.appendChild(editbtn);
  tr.appendChild(td1);

  //버튼에 이벤트 등록
  btn.addEventListener("click", removeBoard);

  return tr;
  //td,button
}

//페이징 a 클릭.
document.querySelectorAll(".paging a").forEach((aTag) => {
  aTag.addEventListener("click", (e) => {
    e.preventDefault();
    if (aTag.classList.contains("num") === false) {
      return;
    }
    const activeTag = document.querySelector(".paging a.active");
    if (activeTag) {
      activeTag.classList.remove("active");
    }
    aTag.classList.add("active");
    document.querySelector("#list").innerHTML = "";

    const page = Number(aTag.innerText);
    fetch("http://localhost:3000/board/" + page) //
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data);
        data.forEach((ele) => {
          console.log(ele); //꼭 확인하기. 2026.02.05.
          const tr = makeRow(ele);
          document.querySelector("#list").appendChild(tr);
        });
      });
  });
});
