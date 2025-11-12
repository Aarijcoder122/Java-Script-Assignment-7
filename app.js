
// Chp 21-25

// Q:1

// firstname = prompt("Enter your First name")
// lastname = prompt("Enter your Second name")
// fullname = firstname + " " + lastname
// document.write(fullname)

// Q:2

// mobilemodel = prompt("what is your mobile name and model")
// document.write("My favourite phone is : ",mobilemodel,"<br>")
// document.write("Length Of String: ",mobilemodel.length)

// Q:3

// var country = "pakistan"
// var n = 7
// for( i=1; i<country.length; i++ ){
//     if( country[i] = n){
//     }
// }

// document.write("Index Of 'n' = ",n)

// Q:4

// var word = "Hello World"
// n = 9
// for ( i=1; i<word.length; i++ ){
//     if( word[i] = n ){
//     }
// }

// document.write("Last Index Of 'l' = ",n)


// Q:5

// var word = "Pakistani"
// ind = word[3]
// document.write("Character At Index 3 = ",ind)

// Q:6

// firstname = prompt("Enter your First name")
// lastname = prompt("Enter your Second name")
// fullname = firstname.concat( " " , lastname)
// document.write(fullname)

// Q:7

// var  city = "Hyderabad"
// var newtext = city.replace("Hydera","Islama")
// document.write(newtext)

// Q:8

// var msg = "Ali and sami are best friends. They play football and cricket together"
// var newmsg = msg.replaceAll("and","&")
// document.write(newmsg)

// Q:9

// var numstring = "472"
// document.write(numstring," (String)<br>")
// var numnumber = Number(numstring)
// document.write(numnumber," (Number)")

// Q:10

// var userinp = prompt("Enter your word")
// document.write("User Input: ",userinp,"<br>")
// var userinpcapital = userinp.toUpperCase()
// document.write("Upper Case: ",userinpcapital)

// Q:11

// let para = "my name is hasan"

// let returnVal = para.split(" ")

// for(let i = 0 ; i < returnVal.length ; i++){
//     // console.log()
//     let upperCase = returnVal[i][0].toUpperCase()
//     let removeFirstChar = returnVal[i].slice(1)
//     let updatedValue = " " + upperCase  + removeFirstChar
//     // console.log(updatedValue)

//     para += updatedValue

// }

// let newPara =para.split(" ").slice(4).join(" ")
// console.log(newPara)





// Q:12

// var num = 35.36
// var numstr = String(num)
// var removedot = numstr.replace(".","")
// document.write("Number : ",num,"<br>")
// document.write("Result : ",removedot)

// Q:13

// var username = prompt("Enter Your Name")
// if(username.includes("!") || username.includes("@") || username.includes(",") || username.includes(".") ) {
// document.write("Please Enter A Valid Username")
// }else{
//     document.write(username)
// }

// Q:14

// var Bakery = ["cake","apple pie","cookie","chips","patties"]
// var srch = prompt("Welcome To ABC bakery. What do you wnat to order Sir/Mam?")
// var found = Bakery.some( Bakery => Bakery.toLowerCase() === srch.toLowerCase() )
// var bakeryind = Bakery.indexOf(srch)
// if ( found > 0 ){
// document.write(srch, " is avialable at Index ",bakeryind," in our bakery" )
// }else{
//     document.write(srch," is not available at our bakery")
// }

// Q:15

// for(;;){
//     var pass = prompt("Enter Your Password")
//     if(!pass){
//         alert("Please Enter a Password")
//     }else if ( !/\d/.test(pass) ){
//         alert("It should contain a number")
//     }else if ( !isNaN(pass.charAt(0)) ){
//         alert("It should not start with a number")
//     }else if ( pass.length < 6 ){
//         alert("It must be atleast 6 characters long")
//     }else{
//         break
//     }
// }

// document.write("Your Password is : ",pass)

// Q:16

// var university = "University of karachi"
// var unisplit = university.split("")
// document.write(unisplit,"<br>")
// for( i=0; i<university.length; i++ ){
//     document.write(university[i][0],"<br>")
// }

// Q:17

// var userinp = prompt("Enter Your Word")
// var lastword = userinp[userinp.length-1]
// document.write("The last character of ",userinp," is ",lastword)

// Q:18

// var word = "The quick brown fox jumps over the lazy dog and the"
// var wordmatch = word.match(/the/gi)
// var count = wordmatch? wordmatch.length:0
// document.write("Word 'the' appears " + count + " times.");

