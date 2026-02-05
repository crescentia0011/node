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
