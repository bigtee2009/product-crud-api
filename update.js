const { response } = require("express");

fetch('http://localhost:3000/products/1', {
    method: 'PUT',
    headers: {
        'Content-TYpe':
        'application/json'
    },
    body: JSON.stringify({
        price: 800
    })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.log(error));