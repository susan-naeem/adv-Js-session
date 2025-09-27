// class Student{

//     Print(){
//         document.write("Hello World")
//     }
// }


// // Create Object 

// var a = new Student()

// // Method Call

// a.Print()





class Student{
    name // Properties
    email
    password

    StoreUserInfo(std_name,std_email,std_password){ //paramter
        this.name = std_name
        this.email = std_email
        this.password = std_password
    }

    PrintUserInfo(){
        document.write("Student Name :" +this.name +"<br>")
        document.write("Student Email :" +this.email+"<br>")
        document.write("Student Password :" +this.password+"<br><br>")
    }


}

var obj = new Student();
obj.StoreUserInfo("Abc","Abc@gmail.com","Abc123"); //argument
obj.PrintUserInfo()

obj.StoreUserInfo("Ahmed","Ahmed@gmail.com","Ahmed123");
obj.PrintUserInfo()


obj.StoreUserInfo("Talha","Talha@gmail.com","Talha123");
obj.PrintUserInfo()