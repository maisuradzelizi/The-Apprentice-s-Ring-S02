const apprenticeName = "Lizi";
const birthYear= 2007; //მუდმივი ცვლადები
let isActive = true;    
let rank = "Apprentice";
let completedQuests = 3;

const currentYear = "2026"; 
let age = currentYear-birthYear; //ასაკის გამოთვლა
console.log(`
    Name: ${apprenticeName},
    Birth Year: ${birthYear},
    Age: ${age},
    Active Status: ${isActive},
    Rank: ${rank},
    Completed Quests: ${completedQuests}
    `) //ბეჭდის სრული აღწერის გამოტანა template literal-ით

console.log(typeof apprenticeName); 
console.log(typeof birthYear);
console.log(typeof isActive);
console.log(typeof rank);
console.log(typeof completedQuests); //ხუთივე საწყისი ცვლადის ტიპის შემოწმება

rank = "Master";
completedQuests = 4;
console.log(`
    -----Updated Ring-----
    Name: ${apprenticeName},
    Birth Year: ${birthYear},
    Age: ${age},
    Active Status: ${isActive},
    Rank: ${rank},
    Completed Quests: ${completedQuests}
    `)