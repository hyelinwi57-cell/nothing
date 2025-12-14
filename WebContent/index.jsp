<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Insert title here</title>
<link rel="stylesheet" href="css/index.css">
</head>
<body>
	<c:choose>
		<c:when test="${not empty sessionScope.member}">
			<button id="logoutBtn">로그아웃</button>
		</c:when>
		<c:otherwise>
			<button id="loginBtn">로그인</button>
		</c:otherwise>
	</c:choose>
	<button id="joinBtn">회원가입</button>
	<br><br>
		<h1 id="clock"></h1>
	<br><br>
	<div class="weather">
		<div class="city">논현동</div>
		<div class="temp" id="temp">--℃</div>
		<div class="desc" id="desc">날씨</div>
		<img id="weatherIcon" alt="날씨 아이콘">
	</div>
	
		
</body>
<script type="text/javascript" src="./js/main.js"></script>
</html>