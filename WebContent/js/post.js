//게시글 양식 선택(드롭다운)
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("postType");
  if (!select) return;

  const titleEL = document.getElementById("typeTitle");
  const titleInput = document.getElementById("title");
  const contentArea = document.getElementById("contentText");

  const ui = {
    NOTICE: { head:"[공지사항]", tph:"[공지사항]제목입력", cph:"공지사항작성" },
    FREE:   { head:"자유글",     tph:"제목입력",          cph:"자유롭게 작성해보세요!" },
    TODAY:  { head:"오늘일정",   tph:"[오늘날짜] 제목 입력", cph:"오늘 하루 일과와 느낀 점" },
    WEEK:   { head:"이번주일정", tph:"[이번주 날짜]제목 입력",
              cph:"이번 주 일정 요약(YYYY.MM.DD~YYYY.MM.DD)\n월:\n화:\n수:\n목:\n금:\n토:\n일:" }
  };

  function apply(type) {
    if (!ui[type]) return;
    if (!titleEL || !titleInput || !contentArea) return;

    titleEL.textContent = ui[type].head;
    titleInput.placeholder = ui[type].tph;
    contentArea.placeholder = ui[type].cph;
  }

  select.addEventListener("change", () => apply(select.value));
  apply(select.value);
});

//유효성 검사(제목과 내용 비었는지)
	
	function post(){
	const f = document.forms[0];
	// 제목 및 내용 빈 값 검증
	if(f.title.value == '' || f.contentText.value == ''){
		alert("제목 및 내용을 입력하세요");
		return false;
		}
		return true;
	};