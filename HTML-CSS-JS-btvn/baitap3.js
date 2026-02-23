
let players = [];

// Hàm chuyển số sang vị trí
function getPositionName(choice) {
    switch (choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return "Không xác định";
    }
}


function printTeamRoster() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-"); 
        let id = parts[0];
        let name = parts[1];
        let position = parts[2];

        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${position}`);
    }
}


function pushPlayer(name, position) {

    
    let newId = String(players.length + 1).padStart(3, "0");

    let newPlayer = `${newId}-${name}-${position}`;
    players.push(newPlayer);

    console.log("Đã thêm cầu thủ mới thành công!");
}





let number;

while (true) {
    number = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? "));
    if (Number.isInteger(number) && number > 0) {
        break;
    }
    console.log("Vui lòng nhập số nguyên dương!");
}

for (let i = 0; i < number; i++) {

    console.log(`Nhập cầu thủ ${i + 1}:`);

    
    let id;
    while (true) {
        id = prompt("Nhập mã cầu thủ: ");

        let isDuplicate = false;

        for (let j = 0; j < players.length; j++) {
            let existingId = players[j].split("-")[0];
            if (existingId === id) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate) break;

        console.log("Mã cầu thủ đã tồn tại! Nhập lại.");
    }

    
    let name;
    while (true) {
        name = prompt("Nhập tên cầu thủ: ");
        if (name.trim() !== "") break;
        console.log("Tên không được để trống!");
    }

    
    let positionChoice;
    while (true) {
        positionChoice = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
        if ([1,2,3,4].includes(positionChoice)) break;
        console.log("Chọn từ 1 đến 4!");
    }

    let positionName = getPositionName(positionChoice);

    let playerString = `${id}-${name}-${positionName}`;
    players.push(playerString);
}


printTeamRoster();


let addMore = confirm("Bạn có muốn thêm cầu thủ mới không?");
if (addMore) {

    let newName = prompt("Nhập tên cầu thủ mới: ");

    let newPositionChoice = Number(prompt("Chọn vị trí (1-4): "));
    let newPosition = getPositionName(newPositionChoice);

    pushPlayer(newName, newPosition);

    printTeamRoster();
}