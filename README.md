Installtion
WordPress → Node.js → MongoDB (Full Run Commands)
🔹 0. SYSTEM REQUIREMENTS (CHECK ONCE)
docker --version
node --version


If Docker Desktop is not running → start Docker Desktop first.

🔹 1. FREE PORTS (IMPORTANT)
Check if port 3000 is free
netstat -ano | findstr :3000


If output comes, note PID and kill:

taskkill /PID <PID> /F

🔹 2. CREATE DOCKER NETWORK (ONE TIME)
docker network create wp-net

🔹 3. RUN MONGODB (DOCKER)
docker run -d ^
 --name wp-mongo ^
 --network wp-net ^
 -p 27017:27017 ^
 mongo

Verify MongoDB
docker ps | findstr wp-mongo

🔹 4. RUN MYSQL (FOR WORDPRESS)
docker run -d ^
 --name wp-mysql ^
 --network wp-net ^
 -e MYSQL_ROOT_PASSWORD=root ^
 -e MYSQL_DATABASE=wordpress ^
 mysql:5.7

🔹 5. RUN WORDPRESS
docker run -d ^
 --name wp-wordpress ^
 --network wp-net ^
 -p 8081:80 ^
 -e WORDPRESS_DB_HOST=wp-mysql ^
 -e WORDPRESS_DB_USER=root ^
 -e WORDPRESS_DB_PASSWORD=root ^
 -e WORDPRESS_DB_NAME=wordpress ^
 wordpress

Open WordPress
http://localhost:8081


(Complete WordPress setup in browser)

🔹 6. GO TO NODE PROJECT FOLDER
cd C:\Users\kewin\OneDrive\Documents\DEVESH\wp-mongo-api


Check files:

dir


Must contain:

server.js
package.json

🔹 7. RUN NODE API (MONGO LOGGER)
docker run -d ^
 --name wp-node ^
 --network wp-net ^
 -p 3000:3000 ^
 -v "%cd%":/app ^
 -w /app ^
 node:20 ^
 node server.js

🔹 8. VERIFY NODE SERVER
docker ps | findstr wp-node

docker logs wp-node


Expected:

Starting server...
Server running on port 3000
MongoDB connected

🔹 9. TEST NODE API MANUALLY
curl -X POST http://localhost:3000/log ^
 -H "Content-Type: application/json" ^
 -d "{\"user\":\"admin\",\"action\":\"page_view\",\"page\":\"/test-from-cmd\"}"


Expected output:

{"status":"saved"}

🔹 10. CHECK MONGODB DATA
docker exec -it wp-mongo mongosh

use wordpress_logs
db.logs.find().pretty()


You should see:

{
  "user": "admin",
  "action": "page_view",
  "page": "/test-from-cmd"
}


Exit shell:

exit

🔹 11. WORDPRESS → NODE AUTO LOGGING (PLUGIN)
Create plugin file:
wp-content/plugins/wp-mongo-logger/wp-mongo-logger.php

Paste code:
<?php
/**
 * Plugin Name: WP Mongo Logger
 */

add_action('wp_footer', function () {

    if (is_admin()) return;

    $user = is_user_logged_in()
        ? wp_get_current_user()->user_login
        : 'guest';

    $data = [
        'user'   => $user,
        'action' => 'page_view',
        'page'   => $_SERVER['REQUEST_URI']
    ];

    wp_remote_post('http://wp-node:3000/log', [
        'headers' => ['Content-Type' => 'application/json'],
        'body'    => json_encode($data),
        'timeout' => 2
    ]);
});

Activate plugin

WordPress Admin → Plugins → Activate “WP Mongo Logger”

🔹 12. FINAL AUTO TEST

Open WordPress page:

http://localhost:8081


Refresh page

Open MongoDB shell again:

docker exec -it wp-mongo mongosh

use wordpress_logs
db.logs.find().pretty()


New records will appear automatically

🔹 13. STOP / START COMMANDS (OPTIONAL)
Stop all containers
docker stop wp-node wp-mongo wp-wordpress wp-mysql

Start all containers
docker start wp-mongo wp-mysql wp-wordpress wp-node

FINAL ARCHITECTURE
WordPress → MySQL        (core data)
WordPress → Node API → MongoDB (logs & analytics)
 
working model 
1. Go to project folder
cd C:\Users\kewin\OneDrive\Documents\DEVESH\wp-mongo-api

🔹 2. Start Docker containers (if stopped)
docker start wp-mongo
docker start wp-mysql
docker start wp-wordpress
docker start wp-phpmyadmin
docker start wp-node

🔹 3. Verify all containers are running
docker ps


You must see:

wp-mongo

wp-mysql

wp-wordpress

wp-phpmyadmin

wp-node

🔹 4. Check Node API logs
docker logs wp-node


Expected:

Starting server...
Server running on port 3000
MongoDB connected

🔹 5. Open applications in browser

WordPress

http://localhost:8081


WordPress Admin

http://localhost:8081/wp-admin


phpMyAdmin

http://localhost:8081


Node API test

http://localhost:3000

🔹 6. Test logging API (manual)
curl -X POST http://localhost:3000/log ^
 -H "Content-Type: application/json" ^
 -d "{\"user\":\"admin\",\"action\":\"page_view\",\"page\":\"/runtime-test\"}"


Expected response:

{"status":"saved"}

🔹 7. Verify data in MongoDB
docker exec -it wp-mongo mongosh

use wordpress_logs
db.logs.find().pretty()


You should see documents like:

{
  user: "admin",
  action: "page_view",
  page: "/runtime-test",
  time: ISODate(...)
}


Exit:

exit

🔹 8. Restart Node API (if needed)
docker restart wp-node

🔹 9. Stop everything (optional)
docker stop wp-node wp-wordpress wp-mysql wp-mongo wp-phpmyadmin


APP PASSWORD:keBA Bo3d XM7D jp5o Iu3a dWV3
GeCI yX6V aEXj s9z1 mFz7 swin
curl -u "dve-66:keBA Bo3d XM7D jp5o Iu3a dWV3" http://localhost:8081/wp-json/wp/v2/users/me

curl -X POST "http://localhost:8081/wp-json/wp/v2/posts" ^
 -u "dve-66:keBA Bo3d XM7D jp5o Iu3a dWV3" ^
 -H "Content-Type: application/json" ^
 -d "{\"title\":\"Headless Success\",\"content\":\"Posted from API\",\"status\":\"draft\"}"
 

$pair = "dve-66:GeCI yX6V aEXj s9z1 mFz7 swin"
$bytes = [System.Text.Encoding]::ASCII.GetBytes($pair)
$token = [Convert]::ToBase64String($bytes)
$token


ZHZlLTY2OkdlQ0kgeVg2ViBhRVhqIHM5ejEgbUZ6NyBzd2lu

Invoke-RestMethod `
  -Uri "http://localhost:8081/wp-json/wp/v2/users/me" `
  -Headers @{ Authorization = "Basic ZHZlLTY2OkdlQ0kgeVg2ViBhRVhqIHM5ejEgbUZ6NyBzd2lu" }

4ZFKJegrwbB7VmLwxpV113XY

$pair = "dve-66:4ZFK Jegr wbB7 VmLw xpV1 13XY"
$bytes = [System.Text.Encoding]::UTF8.GetBytes($pair)
[Convert]::ToBase64String($bytes)

ZHZlLTY2OjRaRktKZWdyd2JCN1ZtTHd4cFYxMTNYWQ==

Invoke-RestMethod `
  -Uri "http://localhost:8081/wp-json/wp/v2/users/me" `
  -Headers @{
    Authorization = "Basic ZHZlLTY2OjRaRksgSmVnciB3YkI3IFZtTHcgeHBWMSAxM1hZ"
  }

