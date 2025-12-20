let values = [1, 2, 3, 4, 5]

const squares = values.map(item => item * item);

console.log(squares);

let names = ["rajesh", "chintu", "jio", "jaya", "ricky"]

let capitalized = names.map((name) => {
    return name[0].toUpperCase() + name.slice(1)
})

// console.log(capitalized);

let wrapped_names = names.map(name =>`<p>${name}</p>`)

console.log(wrapped_names);