// 1. Khai báo 2 mảng rỗng
let playerIds = [];
let playerPositions = [];

// cái này em được cậu em dạy ạ :)) em cũng chưa hiểu lắm nhưng mà em nghĩ là nó sẽ giúp em dễ quản lý hơn khi có nhiều thông tin của cầu thủ hơn,
//  chứ nếu mà chỉ có 1 mảng thì sẽ khó để phân biệt được đâu là mã cầu thủ, đâu là vị trí của cầu thủ đó :D
function getPositionName(choice) {
    switch (choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return "Không xác định";
    }
}

//  nhập số lượng cầu thủ
let number;

while (true) {
    number = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng? "));
    if (Number.isInteger(number) && number > 0) {
        break;
    }
    console.log("Vui lòng nhập số nguyên dương!");
}

//  nhập thông tin từng cầu thủ
for (let i = 0; i < number; i++) {

    console.log(`Nhập cầu thủ ${i + 1}:`);

    // Nhập mã cầu thủ (phải duy nhất)
    let id;
    while (true) {
        id = prompt("Mã cầu thủ: ");

        if (!playerIds.includes(id)) {
            break;
        }
        console.log("Mã cầu thủ đã tồn tại! Vui lòng nhập lại.");
    }

    // Nhập vị trí
    let positionChoice;
    while (true) {
        positionChoice = Number(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
        if ([1, 2, 3, 4].includes(positionChoice)) {
            break;
        }
        console.log("Vui lòng chọn từ 1 đến 4!");
    }

    // Lưu vào mảng 
    playerIds.push(id);
    playerPositions.push(getPositionName(positionChoice));
}




// in danh sách đội hình
function printTeamRoster() {
    console.log("===== DANH SÁCH ĐỘI BÓNG =====");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. Mã: ${playerIds[i]} - Vị trí: ${playerPositions[i]}`);
    }
}

//  tìm cầu thủ theo vị trí → trả về mảng index
function findPlayersByPosition(position) {
    let result = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            result.push(i);
        }
    }
    return result;
}




printTeamRoster();

// Nhập vị trí muốn đếm
let searchChoice = Number(prompt(
    "Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo): "
));

let searchPosition = getPositionName(searchChoice);

let foundIndexes = findPlayersByPosition(searchPosition);

console.log(`Có ${foundIndexes.length} cầu thủ ở vị trí ${searchPosition}.`);
console.log("Chỉ số (index) trong mảng:", foundIndexes);

function updatePlayerPosition(playerId, newPosition) {
    let index = playerIds.indexOf(playerId);
    if ( index === -1){
        return flase ; 
    }
    playerNamers[index] = newName ; 
    playerIds[index] = newId ;
    return true ; 
}

printTeamRoster();

// cập nhật cầu thủ 

let updateId = prompt("Nhập mã cầu thủ muốn cập nhật vị trí: ");

if (playerIds.includes(updateId)){
    let newName = prompt("Nhap tên mới cho cầu thủ: ");
    let numberPlayer ;
    while (true){
        numberPlayer = Number(prompt("Nhập vị trí mới (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo): "));
        if (Number.isInteger(numberPlayer) && numberPlayer > 0){
            break ;
        }
        console.log("Nhập sai cú pháp vui lòng nhập lại");
    }
    let result = updatePlayerPosition(updateId, getPositionName(numberPlayer));
    if (result){
        console.log("Cập nhật thành công");
        printTeamRosteṛ();  
    }else { 
        console.log("Khong tim thay cau thu");
    }
}
