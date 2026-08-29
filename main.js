import express, { json } from "express";
import mysql2 from "mysql2/promise";
const app = express();

app.use(express.json());

const connection = await mysql2.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:'retail_store',
    multipleStatements:true
})
app.post("/api/marketSell", async(req,res)=>{
    const {ProductName,Price,StockQuantity,SupplierID} = req.body

    let[ cheacke] = await connection.query(`SELECT * from products WHERE ProductName ="${ProductName}" `)
    if(cheacke.length){
        return res.status(400).json({
            msg:"the product is exaist"
        })
    }
 
    let [addpro] =await connection.query(`INSERT INTO products (ProductName,Price,StockQuantity,SupplierID)
        VALUES("${ProductName}",${Price},${StockQuantity},${SupplierID})`)  
res.json(
    addpro
) 
})

app.get("/api/Product",async (req,res)=>{

    let [getprdauct] = await connection.query(`
         SELECT * FROM products WHERE 1        
        `)
     res.status(201).json(getprdauct) 
})

app.get("/api/product/:id",async (req,res)=>{
const {id}= req.params

const [getproduct] = await connection.query(`
      SELECT * from products WHERE id = ${id}
    `)

    res.status(200).json(getproduct)

})


app.get("/api/stocover",async (req,res)=>{
    let [stocovers] = await connection.query(`
         SELECT StockQuantity,ProductName FROM products ORDER BY StockQuantity DESC LIMIT 1
        `)
        res.status(200).json(stocovers)
})



app.patch("/api/update/:id",async (req,res)=>{
    const {id} = req.params
    const {ProductName,Price,StockQuantity,SupplierID} = req.body

   let [edite] = await connection.query(`
     UPDATE products SET ProductName = "${ProductName}",
     Price = ${Price},
     StockQuantity = ${StockQuantity},
     SupplierID = ${SupplierID}
     
     WHERE id = ${id}
    `) 
    res.status(200).json(edite)
 
})

app.delete("/api/delet/:id",async (req,res)=>{
    const {id} =req.params

    let [dele] = await connection.query(`
         DELETE FROM products WHERE id  = ${id}
        `)
   res.status(200).json(dele)
})
//____________________Suppliers_________________________________
app.post("/api/Suppliers",async(req,res)=>{
     const {SupplierName,ContactNumber} = req.body

    let[Supplier] = await connection.query(`SELECT * from Suppliers WHERE SupplierName ="${SupplierName}" `)
    if(Supplier.length){
        return res.status(400).json({
            msg:"the Supplier is exaist"
        })
    }
 
    let [addSuppler] =await connection.query(`INSERT INTO Suppliers (SupplierName,ContactNumber)
        VALUES("${SupplierName}","${ContactNumber}")`)
 
res.json(
    addSuppler
) 
})
 
app.get("/api/Suppliers",async(req,res)=>{

    const [Supplier] =await connection.query(`
       SELECT * FROM Suppliers WHERE 1  
        `)
   res.status(200).json(Supplier)
} )

app.get("/api/search",async(req,res)=>{
    let [searchs] = await connection.query(`
        SELECT FROM Suppliers WHERE 
        	SupplierName LIKE "f%"
        `)
        res.status(200).json(searchs)
})

app.patch("/api/Suppliers/:id",async(req,res)=>{
    let {id} = req.params
    const {SupplierName,ContactNumber} = req.body

    const [edite] = await connection.query(`
        UPDATE Suppliers SET SupplierName = "${SupplierName}" ,
         ContactNumber = "${ContactNumber}" WHERE id = ${id}
        `)
    res.status(201).json(edite)

})

app.delete("/api/delete/Suppliers/:id",async (req,res)=>{
    const {id} = req.params
    let [Suppdel] = await connection.query(`
        DELETE FROM Suppliers WHERE id = ${id}
        `)
        res.status(200).json(Suppdel)
})
//____________________Sales_________________________________
app.post("/api/sales/trannsction", async(req,res)=>{
    const {ProductID,QuantitySold,SaleDate} = req.body

    const [sale] = await connection.query(`
      INSERT INTO sales (ProductID,QuantitySold,SaleDate) 
      VALUES(${ProductID},${QuantitySold},"${SaleDate}")`)

      res.status(201).json(sale)
})
 app.get("/api/sales",async(req,res)=>{
    const [sale] = await connection.query(`
          SELECT * FROM sales WHERE 1
        `)
        res.status(200).json(sale)
 })

 app.get("/api/sale/:id",async(req,res)=>{
    const {id} = req.params

    let [sale] = await connection.query(`SELECT * FROM sales WHERE id = ${id}`)

    res.status(200).json(sale)
 })

 app.post("/api/Category", async(req,res)=>{
  try{

     let [catagry] = await connection.query(`
         ALTER TABLE products ADD COLUMN Category varchar(255) not null 
        `)
        res.status(201).json("Done")
  }catch(err){
    console.log({msg:err.message})
  }
   



 })


app.delete("/api/delet/Category",async(req,res)=>{
 try{
     
    let delet = await connection.query(`
       ALTER TABLE products DROP COLUMN Category
        `)
        res.status(200).json("DropDone")
 }catch(err){
    console.log({msg:err.message})
 }
})



app.get("/api/join/data",async (req,res)=>{

    let [get_data] = await connection.query(`
        SELECT
    products.ProductName,
    sales.QuantitySold,
    sales.SaleDate
FROM sales
JOIN products
ON sales.ProductID = products.id;
        `)

        res.status(200).json(get_data)
})

app.listen(2000,()=>{
    console.log("run..")
})