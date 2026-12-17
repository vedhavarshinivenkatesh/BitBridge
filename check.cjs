const fs=require('fs'),assert=require('assert')
const elements={},document={getElementById:id=>elements[id]??={setAttribute(){},parentNode:{}},querySelectorAll:()=>[]}
const code=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
eval(code+`
for(let i=0;i<4096;i++){
 change(i)
 assert.equal(parseInt($('bin').innerText.replace('.',''),2),i)
 assert.equal($('dec').innerText,i/16)
 assert.equal(($('strip').innerHTML.match(/filled/g)||[]).length,i%16)
}
$('start').onclick()
for(let i of [400,408,412]){assert.equal(n,i);$('forward').onclick()}
$('b8').onclick();$('b10').onclick();assert.equal(n,410);assert.ok($('guide').innerText.includes('Correct'))
$('forward').onclick();$('quiz').onclick()
for(let t of tasks){weights.forEach((w,i)=>{if((t*16)&(w*16))$('b'+i).onclick()});$('check').onclick();assert(done);if(q!==4)$('check').onclick()}
assert.equal(score,5)
console.log('4096 values, lesson, five questions passed')
`)
