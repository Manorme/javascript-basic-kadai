
// 体重(kg)と身長(m)
const weight = 68;    // kg
const height = 1.7;   // m

// BMI計算式：[体重(kg)] ÷ [身長(m) × 身長(m)]
const bmi = weight / (height * height);

// 数値のみをコンソールに出力（小数点以下15桁）
console.log(bmi.toFixed(15));
