// import fetch from "node-fetch";
// import csv from "fast-csv";

// let customers = [];
// let phoneIndex = new Map();
// let nameIndex = new Map();

// export const loadCSV = async () => {
//   const url = "https://drive.google.com/uc?export=download&confirm=t&id=1tzbyuxBmrBwMSXbL22r33FUMtO0V_lxb";
  
//   const response = await fetch(url);
//   const stream = response.body;

//   return new Promise((resolve, reject) => {
//     stream
//       .pipe(csv.parse({ headers: true }))
//       .on("data", (row) => {
//         const formatted = {
//           customerName: row["Customer Name"] || "",
//           phoneNumber: row["Phone Number"] || "",
//           ...row,
//         };

//         customers.push(formatted);
//         // console.log(customers.length);
        

//         if (formatted.phoneNumber) {
//           phoneIndex.set(formatted.phoneNumber, formatted);
//         }

//         const key = formatted.customerName.toLowerCase();
//         if (!nameIndex.has(key)) nameIndex.set(key, []);
//         nameIndex.get(key).push(formatted);
//       })
//       .on("end", () => {
//         console.log(customers.length);
        
//         console.log("CSV Loaded Successfully from Google Drive.");
//         resolve();
//       })
//       .on("error", reject);
//   });
// };

// export { customers, phoneIndex, nameIndex };
