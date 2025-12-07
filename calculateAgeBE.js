// calculateAgeBE.js
// ✅ Library คำนวณอายุจากวันเกิด รองรับปีอธิกสุรทิน + อินพุตแบบ dd/mm/yyyy พ.ศ.
// © 2025 Ledphong [2025-12-07]

// -----------------------------
//  ฟังก์ชันแปลง พ.ศ. → ค.ศ.
// -----------------------------
function thaiDateToAD(input) {
  // รูปแบบที่รับ: dd/mm/yyyy (พ.ศ.)
  const parts = input.split("/");
  if (parts.length !== 3) {
    throw new Error("รูปแบบวันที่ไม่ถูกต้อง (ต้องเป็น วว/ดด/พ.ศ.)");
  }

  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // JS ใช้เดือน 0–11
  const buddhistYear = parseInt(parts[2], 10);

  if (isNaN(day) || isNaN(month) || isNaN(buddhistYear)) {
    throw new Error("รูปแบบวันที่ไม่ถูกต้อง (ต้องเป็นตัวเลข)");
  }

  const adYear = buddhistYear - 543;

  return `${adYear}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// -----------------------------
//  คำนวณอายุ (ใช้ฟอร์แมต ค.ศ.ภายใน)
// -----------------------------
function calculateAgeBE(birthThaiString) {
  // → แปลง dd/mm/yyyy พ.ศ. → yyyy-mm-dd (ค.ศ.)
  const birthDateString = thaiDateToAD(birthThaiString);

  const today = new Date();
  const birthDate = new Date(birthDateString);

  if (isNaN(birthDate.getTime())) {
    throw new Error("Invalid date after converting. ตรวจสอบรูปแบบวันเดือนปี");
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  let thisYearBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );

  // ✅ รองรับผู้เกิด 29 ก.พ.
  if (birthDate.getMonth() === 1 && birthDate.getDate() === 29) {
    if (!isLeapYear(today.getFullYear())) {
      thisYearBirthday = new Date(today.getFullYear(), 1, 28);
    }
  }

  // ถ้าวันเกิดปีนี้ยังไม่ถึง → ลดอายุลง 1
  if (today < thisYearBirthday) {
    age--;
  }

  return age;
}

// ตรวจสอบ leap year
function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Export Global
window.calculateAgeBE = calculateAgeBE;
