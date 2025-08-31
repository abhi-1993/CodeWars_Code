function sepStr(str) {
    const words = str.split(" ").map(word => word.split(''))
    const max_length_word = Math.max(...words.map(x => x.length))
    let res = []
    for(let i = 0; i < max_length_word; i++){
        res.push([])
        for(let j = 0; j < words.length; j++){
            res[i].push(words[j][i] ? words[j][i] : '')
        }
    }
    return res;
}