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
    "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
    13232,
    "Eliza Pradhan",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#F2C6B4",
    "https://linkedin.com"
);

const shahnaz = new User(
    20,
    "https://cdn-icons-png.flaticon.com/512/6997/6997668.png",
    11232,
    "Shahnaz Hamid",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#E8A2A8",
    "https://linkedin.com"
);

const annie = new User(
    24,
    "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
    13832,
    "Simin He",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#98B8D3",
    "https://linkedin.com"
);

const zakia = new User(
    26,
    "https://cdn-icons-png.flaticon.com/512/6997/6997551.png",
    18232,
    "Zakia Arif",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
    "#9BC1A8",
    "https://linkedin.com"
);
const allUsers = [eliza, zakia, annie, shahnaz];

function addUserCardToDom(user) {
    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML += `
        <div class="card">
            <div class="left-info" style="background-color: ${user.color};">
                <p class="user-level">Level ${user.level}</p>
                <img src="${user.imageURL}" alt="${user.name} image">
                <p class="user-point" data-name="${user.name}">${user.points} points</p>
                <div class="flex-wrap">
                    <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>
                    <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
                </div>
            </div>
            <div class="right-info">
                <header>
                    <h1>${user.name}</h1>
                </header>
                <p class="user-description">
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

// 清空容器并重新渲染所有用户卡片
function renderUsersToDom(userList) {
    document.getElementById("card-container").innerHTML = "";
    for (const user of userList) {
        addUserCardToDom(user);
    }
}

renderUsersToDom(allUsers);

// 加分与减分功能（采用老师的 data-name + jQuery 写法）
function incrementPoints(name) {
    const user = allUsers.find((user) => user.name === name);
    user.points += 1;
    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
}

function decrementPoints(name) {
    const user = allUsers.find((user) => user.name === name);
    user.points -= 1;
    $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`);
}

// 排序功能
function sortUsers() {
    const property = document.getElementById("sortBy").value;
    allUsers.sort((a, b) => {
        if (a[property] > b[property]) return 1;
        if (a[property] < b[property]) return -1;
        return 0;
    });
    renderUsersToDom(allUsers);
}