// const http = require ("http");

// const PORT = 3000;
// const server = http.createServer((request , response) => {
//     console.log("Кто-то зашел к нам на сервер");
//     console.log (request.method, request.url);


//     response.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });

//     // charset=utf - 8  для русского 


//     response.write ("Hello");

//     response.end(); 
    
// });

// server.listen(PORT);

// console.log("Сервер запущен");
// const http = require ('http');
// const PORT = 3000;

// const server = http.createServer (async(request , response) => {
//     response.setHeader("Content-Type", "text/plain; charset=utf-8");

    

//     if (request.url === "/"){

//         response.statusCode = 200;
//         response.write('Главна страница');
//         response.end();

//     } else if (request.url === "/about"){

//         responce.statusCode = 200;
//         responce.write("Это стартовая страница нашего файлообменника");
//         responce.end();
    
    

//     } else if (request.url === "/stats"){

//         const data = await  fetch("https://gusic.xyz/stats");

//         const jsonData = await data.json();

//         response.setHeader("Content-Type", "application/json; charset=utf-8");


//         // console.log(jsonData.servers);

//         response.statusCode = 200;

//         // response.write(`Запрос был успешно выполнин и мы получили количесвтво серверов: ${jsonData.servers} `);
//         response.write(JSON.stringify(jsonData));
//         response.end();


//     }else {
//         response.statusCode = 404;
//         response.write("Такой страницы не существует");
//         response.end();
//     }
// });

// server.listen (PORT);

// console.log("Сервер был запущен"); 









const http = require ('http');
const PORT = 3001;



const server = http.createServer ((request ,  response)=>{
    if (request.url === '/api/info'){
        response.statusCode = 200;
        response.setHeader ('content-type', 'application/json; charset=utf-8');
        
        const zalypa = { serverName: "MyPC", version: "1.0.0", status: "working" };
        response.end(JSON.stringify(zalypa));

            

        return;

    }


    response.setHeader('content-type', 'text/html; charset=utf-8');


    if (request.url ==="/"){
        response.statusCode = 200;
        
        response.end('<center><h1>Игорь</h1><a href="/contact">Контакты</a></center>');
        


    }else if (request.url === "/contact"){
        response.statusCode = 200;
        response.end('<center><h1>sekretigor6@gmail.com</h1><a href ="/">Домой</a></center>');


    }else {
        response.statusCode= 404;
        response.end('<center><img src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt8veSSzFqvRisee1qBQTZq8b6tZPXU2puMA&s"></center><center><a href ='/'>Вернуться на главную</a></center>');
    }
})

server.listen(PORT);

console.log('Сервер был запущен');