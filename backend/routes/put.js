const express = require("express");
const pool = require("../db");
const router = express.Router();

router.get("/alter", async(req, res) =>{
    
    const {queryForChange} = req.query;

    try
    {
        const search = "SELECT * FROM vehicle WHERE plate ILIKE $1 AND deleted_at IS NULL"
        const valueSearch = [queryForChange];

        const result = await pool.query(search, valueSearch);

        if(result.rows.length === 0){
            return res.status(404).json({message: "Veículo não encontrado."});
        }

        const vehicleFound = result.rows[0];
        res.status(200).json(vehicleFound);
    }catch(err){
        res.status(500).json({err: "Servidor não conectado"});
    }
});


router.put("/put/:idVehicle", async(req, res) =>{
    const {idVehicle} = req.params;
    const {changeBrand, 
            changeModel, 
            changeYear, 
            changeColor, 
            changePrice} = req.body;

    try
    {
        const search = "UPDATE vehicle SET brand = $1, model = $2, year =$3, color = $4, price = $5 WHERE id = $6 RETURNING * ";
        const valueSearch = [changeBrand, changeModel, changeYear, changeColor, changePrice, idVehicle];
        
        const resutl = await pool.query(search, valueSearch);

        if(resutl.rows.length > 0){
            res.status(200).json(resutl.rows[0]);
        }else{
            res.status(400).json({message: "Não foi possível alterar o Veículo informado"});
        }

    }catch(err){
        res.status(500).json({err: "Servidor não disponível."})
    }      
});


module.exports = router;