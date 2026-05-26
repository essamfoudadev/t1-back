
const fs = require("fs")

// ─── Load data from JSON file ────────────────────────────────────────────────
const loadData = () => {
    try {
        const dataJson = fs.readFileSync("people.json").toString()
        return JSON.parse(dataJson)
    } catch {
        return []
    }
}

// ─── Save data to JSON file ──────────────────────────────────────────────────
const saveData = (allData) => {
    const allDataJson = JSON.stringify(allData)
    fs.writeFileSync("people.json", allDataJson)
}

// ─── 1. Add person ───────────────────────────────────────────────────────────
const addPerson = (id, fname, lname, age, city) => {
    const allData = loadData()

    // check for duplicate id
    const duplicated = allData.filter((obj) => {
        return obj.id === id
    })

    if (duplicated.length == 0) {
        allData.push({
            id: id,
            fname: fname,
            lname: lname,
            age: age,
            city: city
        })
        saveData(allData)
        console.log("Person added successfully!")
    } else {
        console.log("ERROR : ID already exists!")
    }
}

// ─── 2. View all people ──────────────────────────────────────────────────────
const listAllPeople = () => {
    const allData = loadData()

    if (allData.length == 0) {
        console.log("No people found!")
        return
    }

    console.log("-------- All People --------")
    allData.forEach((obj) => {
        console.log("ID        :", obj.id)
        console.log("First Name:", obj.fname)
        console.log("Last Name :", obj.lname)
        console.log("Age       :", obj.age)
        console.log("City      :", obj.city)
        console.log("----------------------------")
    })
}

// ─── 3. View specific person by id ──────────────────────────────────────────
const readPerson = (id) => {
    const allData = loadData()

    const person = allData.find((obj) => {
        return obj.id === id
    })

    if (person) {
        console.log("-------- Person Found --------")
        console.log("ID        :", person.id)
        console.log("First Name:", person.fname)
        console.log("Last Name :", person.lname)
        console.log("Age       :", person.age)
        console.log("City      :", person.city)
        console.log("------------------------------")
    } else {
        console.log("ERROR : Person not found!")
    }
}

// ─── 4. Delete all people ────────────────────────────────────────────────────
const deleteAll = () => {
    saveData([])
    console.log("All people deleted successfully!")
}

// ─── 5. Delete specific person by id ────────────────────────────────────────
const deletePerson = (id) => {
    const allData = loadData()

    const dataToKeep = allData.filter((obj) => {
        return obj.id !== id
    })

    if (dataToKeep.length === allData.length) {
        console.log("ERROR : Person not found!")
    } else {
        saveData(dataToKeep)
        console.log("Person deleted successfully!")
    }
}

// ─── 6. View full name + city ────────────────────────────────────────────────
const listFullNameCity = () => {
    const allData = loadData()

    if (allData.length == 0) {
        console.log("No people found!")
        return
    }

    console.log("-------- Full Name & City --------")
    allData.forEach((obj) => {
        console.log("Full Name :", obj.fname + " " + obj.lname)
        console.log("City      :", obj.city)
        console.log("----------------------------------")
    })
}

module.exports = {
    addPerson,
    listAllPeople,
    readPerson,
    deleteAll,
    deletePerson,
    listFullNameCity
}
