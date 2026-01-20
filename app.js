// Import the built-in HTTP module
const http = require('http');

// Define the server's hostname and port
const hostname = '127.0.0.1';
const port = 3000;

// Create the HTTP server
const server = http.createServer((req, res) => {
    // Set the response HTTP header
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    var num = Math.floor(Math.random() * 100) + 1;
    res.end(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <h1>Sample Web Application</h1>
        <h3 style="color: rgb(255, 255, 255)">This application is for demo only</h2>
    </header>
    <main>
        <div>
            <h1 class="theme-font-title">Lucky Draw</h1>
            <hr/>
            <div class="centered theme-font-content-lg" id="luckynum">?</div>
            <hr/>
            <div class="centered btn-container">
                <button class="btn" onclick="play()">Play</button>
            </div>       
        </div>
    </main>
    <footer>

    </footer>

    <script>
        function play() {
            // console.log("Play button is triggered.")
            var num = Math.floor(Math.random() * 100) + 1;
            // console.log(num)
            let luckynum = document.getElementById("luckynum")
            luckynum.innerHTML = num;
        }
    </script>
</body>
</html>`);
});

// Start the server
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});
