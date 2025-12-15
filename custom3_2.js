// 🔅html 요소 가져오기 : user, add, taskBoard, tabs li
let user = document.querySelector("#user");
let add = document.querySelector("#add");
let taskBoard = document.querySelector("#taskBoard");
let tabs = document.querySelectorAll(".tabs li");

// 🔅변수 선언
let taskList = []; // 입력한 내용을 담을 수 있는 배열
let mode = "all"; // '모두' 탭, 전체를 전부 보여줌 / 탭의 상태를 보여주는듯? all 외의 다른 상태도 있을 수 있음
let filterList = []; // '진행중' 탭으로 갈지 '끝남' 탭으로 갈지를 정하는 변수 -> '진행중' 이나 '끝남' 에도 할일이 여러개 들어가니까 배열로 만들어 준 것
let list = [];

// 🔅플러스 버튼 클릭시 함수
add.addEventListener("click", addTask);

function addTask() {
  let task = {
    id: randomId(), // delete, complete 눌렀을 때 순번에 맞는 것만 작동시키기 위해 필요. randomId 함수를 호출
    taskContent: user.value,
    isComplete: false,
  };

  // 🔅입력한 내용을 배열에 담기
  taskList.push(task); // 입력한 내용마다 저 객체 정보 세트가 필요하기 때문에 객체를 통채로 넣어주는 것 -> [ 입력1의 객체 정보, 입력2의 객체 정보, ... ] 가 taskList 배열 안에 들어가게 됨

  user.value = "";
  render();
}

function randomId() {
  return Date.now(); // 해당 값을 호출한 곳으로 보냄
}

// 🔅입력한 내용을 화면에 보이게 하는 함수
function render() {
  let result = ""; // 이걸 안써주면 result를 못찾고 오류가 남. 왜지?
  // 이걸 아예 밖으로 빼서 맨 위에 변수 선언 파트에 쓰게 된다면, 플러스 버튼을 누를 때마다 그 전 입력값 + 누적되어 있는 입력값이 전부 계속 나타나게 돼서 이상해짐

  if (mode == "all") {
    list = taskList; // 모두가 all이면 taskList에 있는 것을 list에 넣음
  } else {
    list = filterList; // 모두가 all이 아니라면 filterList에 있는 걸 list에 넣음
  }
  // >> 기존의 taskList를 taskList와 filterList로 나누는 느낌, 이제부터 전체 할일은 list가 가지고 있고 taskList는

  list.forEach((task) => {
    //   taskList.forEach((task) => {

    //     if (task.isComplete == true) {
    //       result += ` <div class="task">
    //     <div class="task-done">${task.taskContent}</div>
    //     <div>
    //       <button onclick="complete(${task.id})">check</button>
    //       <button onclick="deleteTask(${task.id})">delete</button>
    //     </div>
    //   </div>`; // js에는 태그를 바로 쓸 수 없음, 변수에 담아서 가져와야함
    //       // '+=' 는 누적을 뜻함 -> += 말고 그냥 =을 쓰게 되면, (배열에는 제대로 누적으로 담기지만) 맨 마지막에 입력한 값만 화면에 나오게 됨. 누적을 쓰게 되면 그 전에 입력한 값들도 화면에 나오게 됨
    //       // ${task.id} 없이 그냥 complete() 로 함수를 호출하게 되면, 컴퓨터가 할일1의 check를 누르는지 할일2의 check를 누르는지 구별을 못함, 모든 할일의 check버튼이 활성화 되게 됨 >> 만들어둔 고유 순번을 통해 해당하는 할일의 check만 반응하게 함}
    //     } else {
    //       result += ` <div class="task">
    //     <div>${task.taskContent}</div>
    //     <div>
    //       <button onclick="complete(${task.id})">check</button>
    //       <button onclick="deleteTask(${task.id})">delete</button>
    //     </div>
    //   </div>`;
    //     }

    // >> 삼항연산자로 쓰면 if문을 좀 축약해서 쓸 수가 있음

    result += ` <div class="task">
        <div class="${task.isComplete ? "task-done" : ""}">${
      task.taskContent
    }</div>
        <div>
          <button onclick="complete(${task.id})">check</button>
          <button onclick="deleteTask(${task.id})">delete</button>
        </div>
      </div>`;
  });

  // taskList는 배열이므로 반복문 없이 result 부분만 넣으면 안됨. 반복문을 넣어줘야 배열에 있는 모든 값이 나올 수 있음
  // forEach에서 하나씩 받는 애를 task가 아니라 list로 썼다면, result에도 ${task.taskContent}가 아니라 ${list.taskContent}로 써줘야 함 >> 왜???

  taskBoard.innerHTML = result;
  console.log(taskList);
  //   console.log(result);
}

// 🔅check 버튼 클릭시 취소선 함수
function complete(id) {
  taskList.forEach((task) => {
    if (task.id == id) {
      task.isComplete = !task.isComplete;
    } // taskList의 개별 요소(=task)의 아이디가 check 버튼 눌렀을 때 전달받은 id와 같다면
    // check 버튼 한번 누르면 취소선 나오고 다시 누르면 취소선 사라지게 하고 싶음 -> isComplete가 false와 true를 왔다갔다 해야함 -> 누를 때마다 반대로(=!task.isComplete) 들어가게 해줌
  });

  //   render();
  filter();
}

// 🔅delete 버튼 클릭시 삭제 함수
// function deleteTask(id) {
//   taskList.filter((task) => {
//     return task.id != id;
//   }); // taskList의 개별 요소(=task)의 아이디가 check 버튼 눌렀을 때 전달받은 id와 같지 않은 애들만 필터링 -> 이러면 id가 같은 애(=내가 누른애)만 없어지고 나머지만 보이게 됨. id가 같지 않은 애들만 화면에 남아있는 것
//   // return은 왜?

//   //   render();
//   filter();
// } >> 왜 안먹음??

function deleteTask(id) {
  console.log(id);
  taskList = taskList.filter((task) => task.id != id); // id가 같지 않은 애들을 걸러서 다시 taskList에 넣음
  render();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    filter(e);

    tabs.forEach((tab) => {
      tab.classList.remove("on");
    });
    tab.classList.add("on");
  });
});

// 🔅filter 함수
function filter(e) {
  //   console.log(e); // 내가 누른 li에 대해서 target에는 [ li#done ], target을 눌러보면 그 안에 [ id : "done" ] 이 나와있음
  //   console.log(e.target.id); // 내가 누른 li의 id만 콘솔창에 뜸

  if (e) {
    mode = e.target.id;
  } // 만약 이벤트가 발생하면 e.target.id를 mode에 넣음

  filterList = []; // 초기화 시켜야 중복돼서 화면에 출력되지 않음

  if (mode == "all") {
    render();
  } else if (mode == "going") {
    // console.log("진행중");

    taskList.forEach((task) => {
      if (task.isComplete == false) {
        filterList.push(task);
      }
      render();
    });
  } else {
    // console.log("끝남");

    taskList.forEach((task) => {
      if (task.isComplete == true) {
        filterList.push(task);
      }
    });
    render();
  }
}
