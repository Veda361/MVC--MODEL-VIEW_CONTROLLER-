const { readFileSync } = require('fs');
const data = JSON.parse(readFileSync('dummy.json', 'utf-8'));
const users = data.users;


exports.createuser = (req, res)=>{
    console.log(req.body)
    users.push(req.body)
    res.status(201).json(req.body)
}

exports.getAlluser = (req, res)=>{
    res.json(users)
}

exports.getSpecificuser = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const users = users.find(p => p.id === id)
    res.json(users)
}
 
exports.replaceSpecificuser = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const usersIdx = users.findIndex(p => p.id === id)
    users.splice(usersIdx,1, {...req.body,  id:id} )            
    res.status(201).json()
}

exports.updateSpecificuser = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const usersIdx = users.sfindIndex(p => p.id === id)
    users.splice(usersIdx,1, {...users ,...req.body} )            
    res.status(201).json()
}

exports.deleteSpecificuser = (req, res) => {
    const id = +req.params.id  // + sign is for to convert it into numeric
    const usersIdx = users.findIndex(p => p.id === id)
    const users =users[usersIdx]

    users.splice(usersIdx, 1 )            
    res.status(201).json(users)
}