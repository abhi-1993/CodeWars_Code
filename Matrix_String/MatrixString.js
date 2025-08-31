const a = [ [ 'T', 'M', 'i', 't', 'p', 'o', 't', 'c' ],
[ 'h', 'i', 's', 'h', 'o', 'f', 'h', 'e' ],
[ 'e', 't', '', 'e', 'w', '', 'e', 'l' ],
[ '', 'o', '', '', 'e', '', '', 'l' ],
[ '', 'c', '', '', 'r', '', '', '' ],
[ '', 'h', '', '', 'h', '', '', '' ],
[ '', 'o', '', '', 'o', '', '', '' ],
[ '', 'n', '', '', 'u', '', '', '' ],
[ '', 'd', '', '', 's', '', '', '' ],
[ '', 'r', '', '', 'e', '', '', '' ],
[ '', 'i', '', '', '', '', '', '' ],
 [ '', 'a', '', '', '', '', '', '' ]]

function createString(a){
 let words = []
 for(let i = 0; i < a[0].length; i++){
    let word = ''
    for(let j = 0; j < a.length; j++){
        const ch = (a[j] && a[j][i]) || ''
        if(ch)
        word += ch
    }
    if(word) words.push(word)
 }
 
 console.log(words.join(' '))
}
createString(a)