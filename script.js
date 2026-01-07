function greet(name, callback) {
    console.log("Welcome ", name)
    callback("Sowund", visitagain);
}
function Thanks(name1, callback2) {
    console.log("Thanks for visit", name1)
    callback2();
}
function visitagain() {
    console.log("Please visit again")
}

greet("BIT", Thanks)



// let count = 1;
// let timer= setInterval(() => {
//     console.log("Welcome to Javascript")
//     count++;
//     if(count===5){
//         clearInterval(timer);
//     }
//     setTimeout(() => {
//         console.log("This process repeated five times");
//         console.log("Thank you for your patience");
// }, 500);
// }, 2000);


let arr = [1, 2, 3, "BIT", true, 'c'];
console.log(arr);
console.log(arr[3]);
arr[3] = "Bannari Amman";
console.log(arr[arr.length - 1]);
arr.push('d');
console.log(arr.pop());
console.log(arr);
arr.shift();
console.log(arr);
arr.unshift("hello");
console.log(arr);

arr.forEach((val) => {
    console.log(val);
})

let arr1 = [4, 5, 6];
console.log(arr1.sort());
 arr2 = arr.concat(arr1);
console.log(arr2);
console.log(arr1.includes(5));
console.log(arr1.indexOf(6));
console.log(arr2.slice(0, 3));


newarray = [...arr1]//spread operator-->to copy the datas
console.log(newarray);

let array = [1, 2, 3, 4, 5];
let ans= array.map((value) => {
    return value * 2;
})
console.log(ans);
let filterarray = array.filter((value) => {
    return value > 2;
})
console.log(filterarray);
let reducearray = array.reduce((accumulator, currentvalue) => {
    return accumulator + currentvalue;
},0)
console.log(reducearray);

//Objects in JSON format that is key:value pair
User={
    name:"Sowund",
    location: "Erode",
    age: 21,
    Login() {
        console.log("You are logged in",User.name);
    },
    Logout:function() {
        console.log("You are logged out",User.name);
    },
    User2: {
        name: "Arun",
        location: "Salem",
        age: 24
    }
}
console.log(User);
console.log(User.name);
User.age=22;
console.log(User);
console.log(User.User2.name);
User.Login();
User.Logout();

function changeTitle(){
    let h1 = document.getElementById('title');
    // console.log(h1);
    h1.innerHTML="Thanks for learning javascript"
}
//changeTitle();







