function randomizer() {
    const captains = ["Mario", "Peach", "Yoshi", "Donkey Kong", "Wario", "Bowser"]

    const players = ["Mario", "Peach", "Yoshi", "Donkey Kong", "Wario", "Luigi", "Monty Mole", "Red Noki", "Green Noki", "Blue Noki",
        "Blue Pianta", "Red Pianta", "Yellow Pianta", "Birdo", "Baby Mario", "Baby Luigi", "Red Shy Guy", "Blue Shy Guy",
        "Green Shy Guy", "Yellow Shy Guy", "Black Shy Guy", "Daisy", "Toadsworth", "Red Toad", "Yellow Toad", "Purple Toad",
        "Blue Toad", "Green Toad", "Toadette", "Diddy Kong", "Dixie Kong", "Red Koopa", "Green Koopa", "Goomba", "Paragoomba",
        "Red Paratroopa", "Green Paratroopa", "Waluigi", "Boo", "King Boo", "Petey Piranha", "Red Magikoopa", "Green Magikoopa",
        "Yellow Magikoopa", "Blue Magikoopa"]

    const bowserPlayers = ["Bowser Jr", "Fire Bro", "Hammer Bro", "Boomerang Bro", "Dry Bones", "Green Bones", "Blue Bones",
        "Dark Bones", "Monty Mole", "Blue Noki", "Blue Pianta", "Baby Mario", "Baby Luigi", "Red Shy Guy", "Toadsworth", "Red Toad",
        "Toadette", "Dixie Kong", "Green Koopa", "Goomba", "Paragoomba",
        "Red Paratroopa", "Boo", "King Boo", "Petey Piranha", "Blue Magikoopa"]

    const onlyByCaptain = {
        "Mario": ["Red Noki", "Green Noki", "Red Pianta", "Yellow Pianta"],
        "Yoshi": ["Blue Shy Guy", "Green Shy Guy", "Yellow Shy Guy", "Black Shy Guy"],
        "Peach": ["Yellow Toad", "Purple Toad", "Blue Toad", "Green Toad"],
        "Donkey Kong": ["Red Koopa", "Green Paratroopa"],
        "Wario": ["Red Magikoopa", "Green Magikoopa", "Yellow Magikoopa"]
    }

    const team = []
    const selectedCaptain = captains[Math.floor(Math.random() * captains.length)]
    team.push(selectedCaptain)

    const excludedPlayers = Object.entries(onlyByCaptain)
        .filter(([captain]) => captain !== selectedCaptain)
        .flatMap(([, names]) => names)
    const pool = selectedCaptain === "Bowser" ? bowserPlayers : players
    const selectablePlayers = pool.filter(player => !excludedPlayers.includes(player))

    while (team.length < 9) {
        let player = selectablePlayers[Math.floor(Math.random() * selectablePlayers.length)]

        if (!team.includes(player)) {
            team.push(player)
        }

    }
    console.log(team)
}

randomizer()
