// fetch('https://jsonplaceholder.typicode.com/posts')
//       .then(ok => ok.json())
//       .then(info => {
//         for (let i of info) {
//             document.querySelector(".res").innerHTML += i.title
//         }
//        })



// fetch('https://jsonplaceholder.typicode.com/users')
//       .then(ok => ok.json())
//       .then(info => {
//         for (let i of info) {
//         console.log(info);
        
//         }
//        })

//        .catch (() =>{
//         console.log("malumot kelmadi");
        
//        } )

   



fetch('https://jsonplaceholder.typicode.com/users')
    .then(ok => ok.json()) // obyektga otkazish
    .then(info => {
        for (let i of info) {
            console.log(i);
            document.querySelector('.ota').innerHTML = `
            
            <div class="bola">
                <p>"id": 1 </p>
                <p>"name": "Leanne Graham" </p>
                <p>"username": "Bret" </p>
                <p>"email": "Adverd@april.izi"</p>
                <p>"address": {
                 "street": "Kulas Light", <br><br>
                 "suite": "Apt. 556",     <br><br>
                 "city": "Gwenborough",   <br><br>
                 "zipcode": "92998-3874", 
                 "geo": {
                 </p>
                <p>"lat": "-37.3159"</p>
                 <p>"lng": "81.1496" </p>
               
            </div>
            <div class="bola">
                <p>"id": 2</p>
                <p>"name": "Qosimov Qodirali" </p>
                <p>"username": "Vorzak0n" </p>
                <p>"email": "Karlo@taeez.cf"</p>
                <p>"address": {
                 "street": "Asko Light", <br><br>
                 "suite": "Aot. 720",     <br><br>
                 "city": "Wisokyburgh"   <br><br>
                 "zipcode": "90566-777", 
                 "geo": {
                 </p>
                <p>"lat": "-37.3159"</p>
                 <p>"lng": "-34.4618" </p>
               
            </div>
            <div class="bola">
                <p>"id": 3</p>
                <p>"name": "Clementine Bauch" </p>
                <p>"username": "Samantha" </p>
                <p>"email": "Nathan@yesenia.net"</p>
                <p>"address": {
                 "street": "Douglas Extension", <br><br>
                 "suite": "Suite 847",     <br><br>
                 "city": "McKenziehaven"   <br><br>
                 "zipcode": "59590-4157", 
                 "geo": {
                 </p>
                <p>"lat": "-68.6102"</p>
                 <p>"lng": "-47.0653" </p>
               
            </div>
       
            <div class="bola">
                <p>"id": 4</p>
                <p>"name": "Patricia Lebsack" </p>
                <p>"username": "Karianne" </p>
                <p>"email": "Julianne.OConner@kory.org"</p>
                <p>"address": {
                 "street": "Hoeger Mall", <br><br>
                 "suite": "Apt. 692",     <br><br>
                 "city": "South Elvis"   <br><br>
                 "zipcode": "53919-4257", 
                 "geo": {
                 </p>
                <p>"lat": "29.4572"</p>
                 <p>"lng": "-164.2990" </p>
               
            </div>
            <div class="bola">
                <p>"id": 5</p>
                <p>"name": "Chelsey Dietrich" </p>
                <p>"username": "Kamren" </p>
                <p>"email": "Lucio_Hettinger@annie.ca"</p>
                <p>"address": {
                 "street": "Skiles Walks", <br><br>
                 "suite": "Suite 351",     <br><br>
                 "city": "Roscoeview"   <br><br>
                 "zipcode": "33263", 
                 "geo": {
                 </p>
                <p>"lat": "-31.8129"</p>
                 <p>"lng": "62.5342" </p>
               
            </div>
            <div class="bola">
                <p>"id": 6</p>
                <p>"name": "Mrs. Dennis Schulist" </p>
                <p>"username": "Leopoldo_Corkery" </p>
                <p>"email": "Karley_Dach@jasper.info"</p>
                <p>"address": {
                 "street": "Norberto Crossing", <br><br>
                 "suite": "Apt. 1000",     <br><br>
                 "city": "South Christy"   <br><br>
                 "zipcode": "23505-1337", 
                 "geo": {
                 </p>
                <p>"lat": "-71.4197"</p>
                 <p>"lng": "71.7478" </p>
               
            </div>
            <div class="bola">
                <p>"id": 7</p>
                <p>"name": "Leanne Graham" </p>
                <p>"username": "Bret" </p>
                <p>"email": "Sincere@april.biz"</p>
                <p>"address": {
                 "street": "Kulas ko‘chasi", <br><br>
                 "suite": "556-xonadon",     <br><br>
                 "city": "Gvenboro"   <br><br>
                 "zipcode": "92998-3874", 
                 "geo": {
                 </p>
                <p>"lat": "-37.3159"</p>
                 <p>"lng": "81.1496" </p>
               
            </div>
            <div class="bola">
                <p>"id": 8</p>
                <p>"name": "Ervin Howell" </p>
                <p>"username": "Antonette" </p>
                <p>"email": "Shanna@melissa.tv"</p>
                <p>"address": {
                 "street": "Viktor tekisligi", <br><br>
                 "suite": "879-xonadon",     <br><br>
                 "city": "Visokiburg"   <br><br>
                 "zipcode": "90566-7771", 
                 "geo": {
                 </p>
                <p>"lat": "-43.9509"</p>
                 <p>"lng": "-34.4618" </p>
               
            </div>
            <div class="bola">
                <p>"id": 9</p>
                <p>"name": "Klementina Bauch" </p>
                <p>"username": "Samantha" </p>
                <p>"email": "Nathan@yesenia.net"</p>
                <p>"address": {
                 "street": "Daglas kengaytmasi", <br><br>
                 "suite": "847-xonadon",     <br><br>
                 "city": "Makkenzihavn"   <br><br>
                 "zipcode": "59590-4157", 
                 "geo": {
                 </p>
                <p>"lat": "-68.6102"</p>
                 <p>"lng": "-47.0653" </p>
               
            </div>
            <div class="bola">
                <p>"id": 10</p>
                <p>"name": "Patritsiya Lebsak" </p>
                <p>"username": "Karianne" </p>
                <p>"email": "Julianne.OConner@kory.org"</p>
                <p>"address": {
                 "street": "Xoeger markazi", <br><br>
                 "suite": "692-xonadon",     <br><br>
                 "city": "Janubiy Elvis"   <br><br>
                 "zipcode": "53919-4257", 
                 "geo": {
                 </p>
                <p>"lat": "29.4572"</p>
                 <p>"lng": "-164.2990" </p>
               
            </div>
       
            `
        }
    }) // otkizilgan obyektni ishlatish
    .catch(() => {
        console.log('malumot kelmadi')
    })