import { supabase } from "../Database/database.js";


const convertFilters = (filters) => ({
  region: filters["Customer Region"] || "",
  gender: filters["Gender"] || "",
  ageRange: filters["Age Range"] || "",
  productCategory: filters["Product Category"] || "",
  paymentMethod: filters["Payment Method"] || "",
  tags: filters["Tags"] || "",
  date: filters["Date"] || ""
});

const sortMap = {
  "Customer-Name-Asc": { column: "Customer_Name", direction: "Asc" },
  "Customer-Name-Desc": { column: "Customer_Name", direction: "Desc" },
  "Date-New": { column: "Date", direction: "Desc" },
  "Date-Old": { column: "Date", direction: "Asc" },
  "Lower-Quantity": { column: "Quantity", direction: "Asc" },
  "Higher-Quantity": { column: "Quantity", direction: "Desc" },
};


export const searchCustomers = async ({ page = 1, search = "", filters = {}, sort = "" }) => {
  try {

    filters = convertFilters(filters);
    // console.log(filters);
console.log(search);

    const isNumber = /^[0-9]+$/.test(search);
    let column;
    if (isNumber) {
      console.log(search);

      column = "Phone_Number";
    } else {
       console.log(search);
      column = "Customer_Name";
    }

    let query = supabase.from('customers').select('*', { count: 'exact' });

    // console.log(search);
    
    if (search) {
      query = query.ilike(column, `%${search}%`);
    }

    if (filters.region) query = query.eq('Customer Region', filters.region);
    if (filters.gender) query = query.eq('Gender', filters.gender);
    if (filters.ageRange) {
      const [min, max] = filters.ageRange.split('-').map(Number);
      query = query.gte('Age', min).lte('Age', max);
    }
    if (filters.productCategory) query = query.eq('Product Category', filters.productCategory);
    if (filters.tags) query = query.ilike('Tags', `%${filters.tags}%`);
    if (filters.paymentMethod) query = query.eq('Payment Method', filters.paymentMethod);
    if (filters.date) query = query.eq('Date', filters.date);

    if (sort && sort !== "All") {
      const map = sortMap[sort];

      if (map) {
        query = query.order(map.column, {
          ascending: map.direction !== "Desc",
        });
      }
    }

    const rowsPerPage = 10;
    query = query.range((page - 1) * rowsPerPage, page * rowsPerPage - 1);

    const { data, error, count } = await query;

    if (error) throw error;

    // console.log(count);

    const totalPages = Math.ceil((count || data.length) / rowsPerPage);
    // console.log(data, totalPages);

    return { records: data, totalPages };
  } catch (err) {
    console.error(err);
    return { records: [], totalPages: 1 };
  }
};
