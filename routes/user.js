const express = require('express')
const router = express.Router()

let users = [
  { id: 1, name: "Jay", age: 22 },
  { id: 2, name: "Anne", age: 25 },
  { id: 3, name: "Mark", age: 30 }
]

router.get('/', (req, res) => {
    res.send(users)
})

router.get('/:id', (req, res) => {
    const id = Number(req.params.id)
    const find = users.find(rec => rec.id == id)
    if (!find) return res.status(404).send({ error: "User not found" })
    res.send(find)
})

router.post('/add', (req, res) => {
    const tempUser = {...req.body}
    users.push({
        id: users.length + 1, 
        name: tempUser.name ? tempUser.name : ' ',
        age: tempUser.age ? Number(tempUser.age) : 0
    })
    res.send(users)
})

router.patch('/update/:id', (req, res) => {
    const id = Number(req.params.id)
    const index = users.findIndex(rec => rec.id == id)
    if (index == -1) return res.status(404).send({ error: "User not found" })
    users[index] = {...users[index], ...req.body}
    res.send(users)
})

router.delete('/delete/:id', (req, res) => {
    const id = Number(req.params.id)
    const index = users.findIndex(rec => rec.id == id)
    if (index == -1) return res.status(404).send({ error: "User not found" })
    const deletedUser = {...users[index]}
    users.splice(index, 1)
    res.send(deletedUser)
})

module.exports = router
