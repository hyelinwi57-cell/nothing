document.querySelectorAll("button").forEach(btn => {
	btn.addEventListener('click', ()=>{
		
		let type = btn.id;
		let sendData = '';

		if(type === 'loginBtn'){
			sendData = 'cmd=loginPage';
		}else if(type === 'joinBtn'){
			sendData = 'cmd=joinPage';
		}else if(type === 'logoutBtn'){
			sendData = 'cmd=logout';
		}
		
		location.href = 
			`/unit_project1_ToDoList/MemberController?${sendData}`;
		
	});
});

//시계만들기
document.addEventListener("DOMContentLoaded",()=>{
      const Target = document.getElementById("clock");
      function clock(){
         const today = new Date();
         
         const year = today.getFullYear();
         const month = ('0' + (today.getMonth() + 1)).slice(-2);
         const date = ('0' + today.getDate()).slice(-2);
         const day = today.getDay();
         const week = ['일', '월', '화', '수', '목', '금', '토'];
         
         const hours = ('0' + today.getHours()).slice(-2);
         const minutes = ('0' + today.getMinutes()).slice(-2);
         const seconds = ('0' + today.getSeconds()).slice(-2);
         
         Target.innerText =
            `${year}년 ${month}월 ${date}일 ${week[day]}요일 
				${hours}시 ${minutes}분 ${seconds}초`;
      }
      clock();
      setInterval(clock, 1000);
});
//날씨 API
const API_KEY = "3d36247e344a7a8237e053851255ed2d";
const CITY = "Seoul";

function loadWeather() {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&appid=${API_KEY}&units=metric&lang=kr`)
        .then(res => {
            if (!res.ok) {
                throw new Error("날씨 API 오류");
            }
            return res.json();
        })
        .then(data => {
            const temp = Math.round(data.main.temp);
            const desc = data.weather[0].description;
            const icon = data.weather[0].icon;

            document.getElementById("temp").innerText = `${temp}°C`;
            document.getElementById("desc").innerText = desc;

            document.getElementById("weatherIcon").src =
                `https://openweathermap.org/img/wn/${icon}@2x.png`;
        })
        .catch(error => {
            console.error(error);
            document.getElementById("desc").innerText = "날씨 정보 없음";
        });
}

loadWeather();