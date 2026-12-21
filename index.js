// let promis = new Promis(function(resolve, reject){

//     setTimeout(()=> resolve("done!"), 1000);
// });

// // resolve запустить первую функцию преданную в .then 
// Promise.then(
//     result => alert(result),  // выведет "done!"  через одну секунду 
//     error => alert(error) // не будет запушен
// );


// class User{
//     constructor(name,age){

//         this.name = name 
//         this.age = age
//     }
// checkName(){
//     return this.name

// }
// calcAge(){
//     return this.age
//   }

// }

// let user_1 = new User('Alex', 30)

// console.log(user_1);






// let promise = new Promise(function(resolve, reject) {
// 	// эта функция выполнится автоматически, при вызове new Promise
// 	// через 1 секунду сигнализировать, что задача выполнена с результатом "done"
// 	setTimeout(() => resolve("done"), 1000);
// });








// let promis = new Promise (function(resolve, reject)) {
    
    
// }




//Потребители: then, catch 




// resolve  запустит функцию первую функцию, переданную в . then 

// promise.then(
//     result => alert =(result), // выведет "done!" через одну секунду 
//     error => alert(error) // не будет запущена 
// );

// console.log(promise);



// promise.catch(
//     result => alert =(result), // выведет "done!" через одну секунду 
//     error => alert(error) // не будет запущена 
// );





new Promise((resolve, reject) => {
    setTimeout(() => resolve("value"), 2000);
  })
    .finally(() => alert("Промис завершён")) // срабатывает первым
    .then(result => alert(result)); // <-- .then показывает "value"




    

