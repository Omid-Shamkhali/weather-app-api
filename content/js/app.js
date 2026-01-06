
   

    let $=document
    let inputSearch=$.querySelector('.search-box')
    let apiData={
        apiKey:'1b2552aeffdff0fc263f011085fe51e5',
        apiUrl:'https://api.openweathermap.org/data/2.5/weather?q='
    }
   let cityName=$.querySelector('.city')
   let date=$.querySelector('.date')
   let temp=$.querySelector('.temp')
   let weather=$.querySelector('.weather')
   let hiLowTemp=$.querySelector('.hi-low')


   function getData(){
    let countryName=inputSearch.value
    fetch(`${apiData.apiUrl}${countryName}&appid=${apiData.apiKey}`)
    .then(res=>res.json())
    .then(data=>{
        console.log(data);
        showData(data)
    })
   }


   function showData(data){
    cityName.innerHTML=`${data.name},${data.sys.country} `
    temp.innerHTML=`${Math.floor(data.main.temp-273.15)}°c`
    hiLowTemp.innerHTML=`${Math.floor(data.main.temp_min-273.15)}°c / ${Math.floor(data.main.temp_max-273.15)}°c`
    weather.innerHTML=`${data.weather[0].main}`
    showDate()
   }

   function showDate(){
    let months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

    let now=new Date()
    console.log(now.getDate());
    console.log(now.getMonth());
    console.log(now.getDay());
    console.log(now.getFullYear());
    date.innerHTML=`${days[now.getDay()]}  ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()} `
   }



    inputSearch.addEventListener('keydown',(e)=>{
       if(e.keyCode===13){
       getData()
       }
    })


    //'https://api.openweathermap.org/data/2.5/weather?q=${countryName}&appid=1b2552aeffdff0fc263f011085fe51e5'