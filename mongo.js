const mongoose = require('mongoose');

if(process.argv.length < 3) {
  console.log('Please provide the password as an argument: node mongo.js <password>')
  process.exit(1)
}

const password = process.argv[2]

const url = `mongodb+srv://kbhowmickonline_db_user:${password}@cluster0.g7qbkse.mongodb.net/noteApp?retryWrites=true&w=majority&appName=Cluster0`

mongoose.set('strictQuery', false)

mongoose.connect(url, {family: 4})

const noteSchema = new mongoose.Schema({
  content: String,
  important: Boolean,
})




function saveNote(note) {
  note.save().then(result => {
    console.log('Note saved!')
  })
}



const Note = mongoose.model('Note', noteSchema)

// const note = new Note({content: 'HTML is easy', important: true})
const note2 = new Note({content: 'CSS is hard', important: false})
const note3 = new Note({content: 'JavaScript is fun', important: true})


Note.find({important: true}).then(result => {
  result.forEach(note => {
    console.log(note)
  })
  mongoose.connection.close()
})