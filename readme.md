## Node.js  Skillmea

# basic express server

### posielanie HTTP requestov pomocou curl


// good requests

curl -X POST http://localhost:3000/movies ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Inception\",\"genre\":\"Sci-fi\",\"rating\":10}"


curl -X DELETE http://localhost:3000/movies/15c22b07-470c-4949-8517-a32a5cd2cb9f ^
  -H "Content-Type: application/json" 


curl -X PATCH http://localhost:3000/movies/52c589ae-4983-4d2f-9238-17067e0eb1fd ^
  -H "Content-Type: application/json" ^
  -d "{\"rating\":2}"



// bad delete requests

curl -X DELETE http://localhost:3000/movies/125 ^
  -H "Content-Type: application/json" 