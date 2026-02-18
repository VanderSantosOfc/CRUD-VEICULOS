const express = require("express");
const router  = express.Router();
const pool = require("../db");

router.get("/delet", async(req, res) =>{
    const {listExcludedVehicle} = req.query;
    
    try
    {
        const search = "SELECT * FROM vehicle WHERE plate ILIKE $1 AND deleted_at IS NULL"
        const valueSearch = [listExcludedVehicle];

        const result = await pool.query(search, valueSearch);

        if(result.rows.length === 0){
            return res.status(400).json({message: "Veículo não encontrado"});
        }

        const vehicleFound = result.rows[0];

        if(vehicleFound){
            res.status(200).json(vehicleFound);
        }else{
            res.status(401).json({message: "Veículo não encontrado"});
        }
    }catch(err){
        res.status(500).json({err: "Servidor fora!"});
    }

});

router.delete("/remove/:idVehicleDelete", async(req, res) => {
    const {idVehicleDelete} = req.params;

    try
    {
        const search = "UPDATE vehicle SET deleted_at = NOW() WHERE id = $1 AND deleted_at IS NULL RETURNING * ";
        const valueSearch = [idVehicleDelete];

        const result = await pool.query(search, valueSearch);

        if(result.rowCount === 0){
           return res.status(404).json({message: "Erro: Veículo não existe ou já foi removido."});
        }

        const idFound = result.rows[0];

        if (idFound) {
            res.status(200).json({message: "Veículo deletado"});
        }else{
            res.status(400).json({message: "Não foi possível deletar este veículo"});
        }
    }catch(err){
        res.status(500).json({err: "Servidor não encontrado"});
    }
});

module.exports = router;