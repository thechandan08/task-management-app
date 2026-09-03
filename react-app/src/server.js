import express from 'express'
import { connect } from 'mongoose'
import cors from 'cors' // Cross-Origin Resource Sharing
import { PassManager } from './models/Schema.js'
import bodyParser from 'body-parser'
import { v4 as uuidv4 } from 'uuid'
const app = express()
const port = 3000
app.use(cors())
app.use(bodyParser.json())
await connect('mongodb://localhost:27017/passManager')

app.get('/', async (req, res) => {
    const datas = await PassManager.find({}).exec()
    res.json(datas)
})
app.post('/', async (req, res) => {
    await PassManager.create({
        id: uuidv4(),
        siteURL: req.body.siteURL,
        username: req.body.username,
        password: req.body.password,
    })
    res.send("Password created successfully")
})
app.put('/', async (req, res) => {
    await PassManager.findOneAndUpdate({
        id: req.body.id
    }, {
        siteURL: req.body.siteURL,
        username: req.body.username,
        password: req.body.password,
    }
    )
    res.send("Data Updated successfully")
})
app.delete('/', async (req, res) => {
    await PassManager.deleteOne({
        id: req.body.id
    })
    res.send("Data deleted Succesfully")
})
app.listen(port, console.log(`Server running on port ${port}`)
)
