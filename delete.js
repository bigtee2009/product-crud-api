

fetch('http://localhost:3000/products/1', {
    method: 'DELETE'
})
.then(response => response.text())
.then(data => console.log(data))
.catch(error => console.log(error));