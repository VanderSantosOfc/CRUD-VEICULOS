const express = require("express");
const router = express.Router();
const pool = require("../db");

router.get("/query", async(req, res)=>{
    const {modelBrand} = req.query;

    try
    {
        const search = "SELECT * FROM vehicle WHERE (brand ILIKE $1 OR $1 = '') AND deleted_at IS NULL"
        const valueSearch = [`%${modelBrand || ""}%`];
        
        const result = await pool.query(search, valueSearch);

        if(result.rows.length === 0){
           return res.status(404).json({message: "Veículo não encontrado"});
        }

        res.json(result.rows);
    }catch(err){
        console.error(err);
        res.status(500).json({err: "Servidor offline"});
    }
});

module.exports = router;