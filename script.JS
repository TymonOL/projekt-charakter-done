function createCharacter(imie, klasa) {
    return {
        name: imie,
        role: klasa,
        level: 1,
        skills: ["power to summoning lightning, silver-shield"],
        description: ["Thor is the Norse god of thunder, lightning, and storms. Known for his immense strength and bravery, he wields the magical hammer Mjölnir, which only he can lift."],
        equipment: {
            wepon: "Hammer 1",
            armor: "light armor",
            items: ["Hammer"]
        }
    }

}


function addItem(character, item) {
    character.equipment.items.push(item)

}

function leranSkill(character, skill) {
    character.skills.push(skill)
}

function levelUp(character) {
    const obecnyPoziom = character.level
    character.level = obecnyPoziom + 1

}

function characterDesciption(character) {
    
}
const myCharacter = createCharacter("Thor", "warrior", "1", "lightning-strike")

addItem(myCharacter, "Shield")


levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)
levelUp(myCharacter)


console.log(myCharacter)
