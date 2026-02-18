const express = require("express");
const router = express.Router();
const pool = require("../db");

router.post("/register", async (req, res) => {
    const {
        plate, 
        brand, 
        model, 
        "model-year": year, 
        "color-vehicle": color, 
        "price-vehicle": price} = req.body;


    try
    {
        const registeData = "INSERT INTO vehicle (plate, brand, model, year, color, price) VALUES ($1, $2, $3, $4, $5, $6) RETURNING * ";
        const dataValues = [plate, brand, model, year, color, price];

        await pool.query(registeData, dataValues);
        res.status(201).json({message: "Cadastrado com sucesso"});
    }catch(err){
        if(err.code === "23505"){
            res.status(409).json({err: "Este veículo já esta cadastrado"});
        }else{
            res.status(500).json({err: "Servidor offline no momento"});
        }
    }
});

module.exports = router;