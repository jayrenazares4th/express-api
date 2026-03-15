const express = require('express')
const app = express()
const port = 7878

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const userApi = require('./routes/user')
app.use('/users', userApi)

app.listen(port, () => {
    console.log(`Server is running in port ${port}`)
})