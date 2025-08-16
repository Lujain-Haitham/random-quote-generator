var qouteArray = [
    {
        'qoute': '“Be yourself; everyone else is already taken.” ',
        'author': '― Oscar Wilde'
    },
    {
        'qoute': '““So many books, so little time.”” ',
        'author': '― Frank Zappa'
    },
    {
        'qoute': '“Two things are infinite: the universe and human stupidity; and Im not sure about the universe.” ',
        'author': '― Albert Einstein'
    },
    {
        'qoute': '“A room without books is like a body without a soul.” ',
        'author': '― Marcus Tullius Cicero'
    },
    {
        'qoute': '“Be who you are and say what you feel, because those who mind dont matter, and those who matter dont mind.”',
        'author': '― Bernard M. Baruch'
    },
    {
        'qoute': `“You've gotta dance like there's nobody watching,Love like you'll never be hurt,Sing like there's nobody listening,And live like it's heaven on earth.”`,
        'author': '― William W. Purkey'
    },
    {
        'qoute': `“You only live once, but if you do it right, once is enough.”`,
        'author': '― Mae West'
    }

]
var qoute = document.getElementById('qoute')
var author = document.getElementById('author')
var random = 0
function randomNum() {
  return Math.floor(Math.random() * qouteArray.length );
}

function getQoute() {
    var newRandom
    do {
        newRandom = randomNum()
    }while(newRandom === random)

    random = newRandom
    qoute.innerHTML = qouteArray[random].qoute
    author.innerHTML = qouteArray[random].author

    console.log(random);
    
}