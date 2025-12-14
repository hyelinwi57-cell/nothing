<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
</head>
<body>
<form id="writeForm" action="${pageContext.request.contextPath}/board/write.do"
method="post" enctype="multipart/form-data">
	
	
		<!-- 화면 타이틀 -->
	<h2 id="typeTitle">[공지사항]</h2>
	<!-- 게시글 유형 -->
	<label>게시글 유형</label>
	<select id="postType" name="p_type">
        <option value="NOTICE">공지사항</option>
        <option value="FREE"selected>자유글</option>
        <option value="TODAY">오늘일정</option>
        <option value="WEEK">이번주일정</option>
	</select>
	<!-- 버튼 -->
	<button type="submit" name="status" value="DRAFT">저장</button>
	<button type="submit" name="status" value="PUBLISHED">발행</button>
	<hr>
	<table>
		<tr>
			<!-- 제목 -->
			<td><label for = "title"> 제목 </label></td>
			<td><input type="text" id="title" name="title" placeholder="[공지사항]제목입력"></td>
		</tr>
		<tr>
			<!-- 내용 -->
			<td><label for = "content"> 내용 </label></td>
			<td><textarea id="contentText" name="content" 
			rows="10" cols="100" placeholder="공지사항 작성" style="resize: none;"></textarea></td>
		</tr>
		<tr>
			<!-- 첨부파일 -->
			<td><label for = "file"> 첨부파일 </label></td>
			<td><input type = "file" name ="uploadFile"></td>
		</tr>
	</table>
</form>
</body>
<script type="text/javascript" src="${pageContext.request.contextPath}/js/post.js"></script>
</html>