let nomePersonagem = "Andromeda"
let nivelXp = 50
let nivelHeroi



if(nivelXp <= 1000){
  nivelHeroi= "Ferro"
 

}else if(nivelXp >= 10001){
  nivelHeroi = "Radiante"
  
}

switch(true){
  case nivelXp >= 1001 &&  nivelXp <= 2000 :
  nivelHeroi = "Bronze"
  
  break

  case nivelXp >= 2001 && nivelXp <= 5000:
  nivelHeroi = "Prata"
  break

  case nivelXp >= 5001 && nivelXp <= 7000:
  nivelHeroi = "Ouro"
  break

  case nivelXp >= 7001 && nivelXp <= 8000:
  nivelHeroi = "Platina"
  break

  case nivelXp >= 8001 && nivelXp <= 9000: 
  nivelHeroi = "Ascendente"
  break

  case nivelXp >= 9001 && nivelXp <= 10000:
  nivelHeroi = "Imortal" 
  break
}

console.log(`O Herói de nome ${nomePersonagem} está no nível de ${nivelHeroi}`)