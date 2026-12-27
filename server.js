const express = require('express');
const app = express();
app. use(express.json());
// In-memory product storage 
let products = [];
let nextId = 1;
// 1. Create a product 
app.post('/products', (req, res)=> 
    {
    const { name, price, description} = req.body;
    const newProduct = {
        id: nextId++, name, price, description  
      };
        products.push(newProduct);
        res.status(201).json({message: 'Product created successfully', product: newProduct

        });
    });
    // 2. Get all products 
    app.get('/products',(req, res)=> {
        
        res.json(products);
    });
    
    // 3. Get a product by ID
    app.get('/products/:id', (req, res) => {
        const product = products.find(p => p.id === Number(req.params.id));
        if (!product) {
            res.status(404).json({message:
                'product not found'
            });
        }
        res.json(product);
    })

    // 4. Upgate a product
    app.put('/products/:id', (req, res)=>{
        const product = products.find(p=> p.id === Number(req.params.id));
        if(!product) {
            returnres.status(404).json({message: 'product not found'});
        }
        const { name, price, description}= req.body;

        if(name !== undefined)product.name = name;
        if (price !== undefined)product.price = price;
        if (description !== undefined)product.description = description;
    res.json({
        message: 'product updated successfully',
        product
    });
    });
    // 5. Delete a product
    app.delete('/products/:id', (req, res)=> {
        const index=
        products.findIndex(p => p.id ===Number(req.params.id));
        if (index === -1) {
            return
            res.status(404).json({message:
             'product not found' });
        }
        products.splice(index, 1);
        res.json({message: 'product deleted successfully'});
    });
    // Start server
    const PORT = 3000;
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
        });
    