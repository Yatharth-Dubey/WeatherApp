let valueSearch = document.getElementById('valueSearch');
let city = document.getElementById('city');
let temperature = document.getElementById('temperature');
let description = document.querySelector('.description');
let clouds = document.getElementById('clouds');
let humidity = document.getElementById('humidity');
let pressure = document.getElementById('pressure');
let form = document.querySelector('form');
let main = document.querySelector('main');
let body = document.querySelector('body')
let canvas = document.getElementById('dotsCanvas');
canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;
let ctx = canvas.getContext('2d');
let dots = [];
let arrayColors = ['#543424', '#545454', '#596d91', '#bb5a68', '#696969', '#f78a55']
for(let index = 0; index < 50; index++){
    dots.push({
        x: Math.floor(Math.random() * canvas.width),
        y: Math.floor(Math.random() * canvas.height),
        size: Math.random() * 3 + 5,
        color: arrayColors[Math.floor(Math.random() * 6)]
    })
}
const drawDots = () =>{
    dots.forEach(dot => {
        ctx.fillStyle = dot.color;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        ctx.fill();
    })
}
drawDots();
body.addEventListener('mousemove', (event) =>{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawDots();
    const rect = canvas.getBoundingClientRect();
    let mouse = {
        x:  event.clientX - rect.left,
        y:  event.clientY - rect.top,
    }
    dots.forEach(dot => {
        let distance = Math.sqrt((mouse.x - dot.x)**2 + (mouse.y - dot.y)**2);
        if(distance <= 300){
            ctx.strokeStyle = dot.color;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(dot.x, dot.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
        }
    })
})
main.addEventListener('mouseout', (event) =>{
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawDots();
})
form.addEventListener('submit', (event) =>{
    event.preventDefault();
    if(valueSearch.value != ''){
        searchWeather();
    }
})
window.addEventListener('resize', () => {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawDots();
});

let id = '97739535eb4b68782729cf7915665bc3'
let url = 'https://api.openweathermap.org/data/2.5/weather?units=metric&appid='+id;
const searchWeather = ()  =>{
    fetch(url + '&q=' + valueSearch.value)
    .then(responsive => responsive.json())
    .then(data => {
        console.log(data);
        if(data.cod == 200){
            city.querySelector('figcaption').innerText = data.name;
            city.querySelector('img').src = 'https://flagsapi.com/'+data.sys.country+'/shiny/32.png';

            temperature.querySelector('img').src = 'http://openweathermap.org/img/wn/'+data.weather[0].icon+'@4x.png'
            temperature.querySelector('figcaption span').innerText = data.main.temp;
            description.innerText = data.weather[0].description;
            clouds.innerText = data.clouds.all;
            humidity.innerText = data.main.humidity;
            pressure.innerText = data.main.pressure;
        }else{
            main.classList.add('error');
            setTimeout(() => {
                main.classList.remove('error');
            }, 1000);
        }

        valueSearch.value = '';
    })
}
const initApp = () =>{
    valueSearch.value = 'uttar pradesh';
    searchWeather();
}
initApp();