class User {
    constructor(level, imageURL, points, name, description, color, linkedInURL) {
        this.level = level;
        this.imageURL = imageURL;
        this.points = points;
        this.name = name;
        this.description = description;
        this.color = color;
        this.linkedInURL = linkedInURL;
    }
}

const eliza = new User(
    22,
    "https://flaticon.com",
    13232,
    "Eliza Pradhan",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#F2C6B4",
    "https://linkedin.com"
);

const shahnaz = new User(
    20,
    "https://flaticon.com",
    11232,
    "Shahnaz Hamid",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#A8D5BA",
    "https://linkedin.com"
);

const annie = new User(
    18,
    "https://flaticon.com",
    9540,
    "Annie",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#F7D794",
    "https://linkedin.com"
);

const zakia = new User(
    26,
    "https://flaticon.com",
    18232,
    "Zakia Arif",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#9BC1A8",
    "https://linkedin.com"
);

const allUsers = [];
allUsers.push(eliza);
allUsers.push(zakia);
allUsers.push(annie);
allUsers.push(shahnaz);

console.log(allUsers);

// append one user card to the dom (level, imageURL, points, name, description, color, linkedInURL)

function addUserCardToDom(user) {
    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML += `
        <div class="card">
            <div class="left-info" style="background-color: ${user.color};">
                <p id="user-level">Level ${user.level}</p>
                <img src="${user.imageURL}" alt="${user.name} image">
                <p id="user-point">${user.points} points</p>
            </div>
            <div class="right-info">
                <header>
                    <h1>${user.name}</h1>
                </header>
                <p id="user-description">
                    ${user.description}
                </p>
                <div class="linkedin-link">
                    <a href="${user.linkedInURL}" target="_blank">
                        <i class="fa fa-linkedin-square"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}
