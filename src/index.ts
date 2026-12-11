import { admin, Note, NoteBook, User } from "./user.js";



const user1 = new User(
    1,
    "Mai",
    "maihosam88@gmail.com",
    "1234",
    "01069224140",
    21
);
const admin1 = new admin(
      2,
      "sohila",
      "sohila@gmail.com",
      "12344",
      "18888888",
      24
);

const notebook1 = new NoteBook();
const notebook2 = new NoteBook();

user1.addNoteBook(notebook1);
user1.addNoteBook(notebook2);
const note1 = new Note(
    1,
    "the new note ",
    "learn ts is very important foe backend developers",
    user1,
    user1
);
notebook1.addNote(note1);
console.log(user1.notebooks.length);
console.log(note1.author.name);




const note2 = new Note(
    2,
    "push note",
    "js is programming language",
    user1,
    user1
);

const notebook= new NoteBook();

notebook.addNote(note1);
notebook.addNote(note2);
console.log(notebook.notes);

notebook.removeNote(1)
console.log(notebook.notes);


admin1.manageNotes();
user1.displayInfo();

console.log(note1.preview());
console.log(note1.author.name);