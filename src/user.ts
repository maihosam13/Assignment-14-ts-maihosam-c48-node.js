// 1 class user

 export class User{
    private id;
    public name;
    public email;
    private password;
    protected phone;
    private age;

    notebooks :NoteBook[]=[];

    constructor(
        id:number,
        name:string,
        email:string,
        password:string,
        phone:string,
        age:number
    ){
        this.id = id;
        this.name=name;
        this.email=email;
        this.password=password;
        this.phone=phone;

        if(age >= 18 && age <=60){
            this.age=age;
        }
        else{
        throw new Error("Age must be between 18 and 60")
    }
    }

displayInfo(): void {
    console.log("ID:", this.id),
    console.log("Name:", this.name),
    console.log("Email:", this.email),
    console.log("Age:", this.age)
}

addNoteBook(notebook:NoteBook):void{
    this.notebooks.push(notebook);
}
}

// 2 class admin

export class admin extends User{
    constructor(
        id:number,
        name:string,
        email:string,
        password:string,
        phone:string,
        age:number

    ){
        super(id,name,email,password,phone,age);
    }

    manageNotes():void{
        console.log("admin is manage notes");
        
    }
}

// 3 class note

export class Note{
    id:number;
    title:string;
    content:string;
    userId:User;
    author:User;

    constructor(
        id:number,
        title:string,
        content:string,
        userId:User,
        author:User
    ){
        this.id=id;
        this.title=title;
        this.content=content;
        this.userId=userId;
        this.author=author;
    }

    preview():string{
        return this.content
    }
}




// 4 class notebook

export class NoteBook{
    notes:Note[]=[];
    addNote(note:Note):void{
        this.notes.push(note);
    }


    removeNote(noteId:number):void{
        this.notes= this.notes.filter(note =>note.id !== noteId)
    }
}

//storage : The class should be able to store any type of data
export class Storage<T>{
    private items: T[]=[];
    addItem(item:T):void{
        this.items.push(item);
    }
    removeItem(item:T):void{
        this.items=this.items.filter(i=>i!==item);
    }
    getAllItems():T[]{
        return this.items;
    }
}

