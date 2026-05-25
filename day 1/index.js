const http = require("http");
const server = http.createServer((request, response) => {
/*     response.end("server running");
});
server.listen(3000, () => {
    console.log("server started");
}); */

    if (request.url === "/") {
        response.end("home page");
    }
    else if (request.url === "/about") {
        response.end("about page");
    }
    else{
        response.end("404 not found");
    }
});
server.listen(5000);

